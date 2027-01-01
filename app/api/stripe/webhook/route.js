import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { savePaidCheckout } from '@/lib/savePaidCheckout';
import { sendPaymentSuccessEmail } from '@/lib/sendPaymentSuccessEmail';

export const runtime = 'nodejs';

export async function POST(request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!process.env.STRIPE_SECRET_KEY || !webhookSecret) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const payload = await request.text();
  const stripe = getStripe();

  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error('Stripe webhook signature error:', error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    if (session.payment_status === 'paid' || session.status === 'complete') {
      const saved = await savePaidCheckout(session);
      const email =
        session.customer_details?.email || session.customer_email || session.metadata?.email || '';
      const name = session.metadata?.name || session.customer_details?.name || '';
      if (saved.created && email) {
        await sendPaymentSuccessEmail({ name, email });
      }
    }
  }

  return NextResponse.json({ received: true });
}
