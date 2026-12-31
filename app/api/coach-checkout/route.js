import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { START } from '@/data/pricing';

const TOF_EMAIL = process.env.ORDER_NOTIFICATION_EMAIL || 'info@tofsports.nl';
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPhone = (value) => value.replace(/[^\d+]/g, '').length >= 8;

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const phone = String(body?.phone || '').trim();
    const consent = body?.consent === true;

    if (!name || !isValidEmail(email) || !isValidPhone(phone) || !consent) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const checkoutRow = {
      name,
      email,
      phone,
      consent: true,
      product: START.name,
      price_label: START.priceLabel,
    };

    const { error: checkoutError } = await supabase.from('coach_checkout_requests').insert(checkoutRow);

    if (checkoutError) {
      const { error: fallbackError } = await supabase.from('interest_registrations').insert({
        name,
        email,
        country: 'Not specified',
        role: 'Individual coach / trainer',
        interest: 'TOF Coach — individual coach license',
        message: `TOF Coach early registration. Phone: ${phone}. Send activation details when registration opens.`,
        consent: true,
      });

      if (fallbackError) {
        console.error('Coach checkout insert error:', checkoutError, fallbackError);
        return NextResponse.json({ ok: false }, { status: 500 });
      }
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ ok: true, email: false });
    }

    const { Resend } = await import('resend');
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'TOF Sports <onboarding@resend.dev>';
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: TOF_EMAIL,
      replyTo: email,
      subject: `TOF Coach early registration: ${name}`,
      text: [
        'New TOF Coach early registration request',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Product: ${START.name} — ${START.priceLabel}`,
        'Accepted terms and conditions: yes',
        '',
        'Send everything needed to activate this TOF Coach license as soon as registration opens.',
      ].join('\n'),
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ ok: true, email: false });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Coach checkout error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
