import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { savePaidCheckout } from '@/lib/savePaidCheckout';
import { sendPaymentSuccessEmail } from '@/lib/sendPaymentSuccessEmail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const sessionId = new URL(request.url).searchParams.get('session_id');
    if (!sessionId || !sessionId.startsWith('cs_')) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === 'paid' || session.status === 'complete';

    if (!paid) {
      return NextResponse.json({ ok: false, paid: false }, { status: 402 });
    }

    const saved = await savePaidCheckout(session);
    const email =
      session.customer_details?.email || session.customer_email || session.metadata?.email || '';
    const name = session.metadata?.name || session.customer_details?.name || '';

    if (saved.created && email) {
      await sendPaymentSuccessEmail({ name, email });
    }

    return NextResponse.json({
      ok: true,
      paid: true,
      email,
    });
  } catch (error) {
    console.error('Stripe confirm checkout error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
