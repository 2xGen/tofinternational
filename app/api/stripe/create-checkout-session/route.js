import { NextResponse } from 'next/server';
import { START } from '@/data/pricing';
import { getSiteUrl, getStripe } from '@/lib/stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPhone = (value) => value.replace(/[^\d+]/g, '').length >= 8;

export async function POST(request) {
  try {
    const priceId = String(process.env.STRIPE_PRICE_ID_TOF_COACH || '')
      .trim()
      .replace(/^["']|["']$/g, '');
    if (!process.env.STRIPE_SECRET_KEY || !priceId) {
      return NextResponse.json({ ok: false, error: 'Stripe is not configured' }, { status: 500 });
    }

    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const phone = String(body?.phone || '').trim();
    const consent = body?.consent === true;

    if (!name || !isValidEmail(email) || !isValidPhone(phone) || !consent) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const stripe = getStripe();
    const siteUrl = getSiteUrl(request);

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer_email: email,
      phone_number_collection: { enabled: true },
      adaptive_pricing: { enabled: false },
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout?canceled=1`,
      metadata: {
        name,
        email,
        phone,
        product: START.name,
        price_label: START.priceLabel,
      },
      subscription_data: {
        metadata: {
          name,
          email,
          phone,
          product: START.name,
        },
      },
    });

    if (!session.url) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true, url: session.url });
  } catch (error) {
    console.error('Stripe checkout session error:', error);
    const message =
      typeof error?.message === 'string' && error.message
        ? error.message
        : 'checkout_failed';
    return NextResponse.json(
      {
        ok: false,
        error: message,
        type: typeof error?.type === 'string' ? error.type : undefined,
      },
      { status: 500 },
    );
  }
}
