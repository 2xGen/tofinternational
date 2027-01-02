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

function cleanSiteUrl(value) {
  const cleaned = String(value || '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\/$/, '');
  if (!cleaned) return '';

  const withProtocol = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.origin;
  } catch {
    return '';
  }
}

export function getSiteUrl(request) {
  const fromEnv = cleanSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (fromEnv) return fromEnv;

  const origin = cleanSiteUrl(request.headers.get('origin'));
  if (origin) return origin;

  const host = String(request.headers.get('x-forwarded-host') || request.headers.get('host') || '')
    .split(',')[0]
    .trim();
  const proto = String(request.headers.get('x-forwarded-proto') || 'https')
    .split(',')[0]
    .trim();
  const fromHost = cleanSiteUrl(host ? `${proto}://${host}` : '');
  if (fromHost) return fromHost;

  return process.env.VERCEL_ENV === 'production' ? 'https://tofsports.com' : 'http://localhost:3001';
}
