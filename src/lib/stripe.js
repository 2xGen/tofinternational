import Stripe from 'stripe';

export function getStripe() {
  const secret = String(process.env.STRIPE_SECRET_KEY || '')
    .trim()
    .replace(/^["']|["']$/g, '');
  if (!secret) {
    throw new Error('STRIPE_SECRET_KEY is missing');
  }
  return new Stripe(secret, {
    httpClient: Stripe.createFetchHttpClient(),
    timeout: 20000,
    maxNetworkRetries: 2,
  });
}

export function getSiteUrl(request) {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  const origin = request.headers.get('origin');
  if (origin) return origin.replace(/\/$/, '');
  return 'http://localhost:3001';
}
