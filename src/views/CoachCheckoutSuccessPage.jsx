'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const APP_REGISTER_URL = 'https://tofsports.app/register';

export default function CoachCheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('checking');
  const [email, setEmail] = useState('');

  useEffect(() => {
    let cancelled = false;

    const confirm = async () => {
      if (!sessionId) {
        setStatus('missing');
        return;
      }

      try {
        const response = await fetch(
          `/api/stripe/confirm-checkout?session_id=${encodeURIComponent(sessionId)}`
        );
        const payload = await response.json().catch(() => ({}));
        if (cancelled) return;
        if (response.ok && payload?.paid) {
          setEmail(String(payload.email || '').trim());
          setStatus('paid');
          return;
        }
        setStatus('unpaid');
      } catch {
        if (!cancelled) setStatus('unpaid');
      }
    };

    confirm();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const heading =
    status === 'paid'
      ? 'Payment received.'
      : status === 'checking'
        ? 'Confirming your payment.'
        : 'Payment not confirmed.';

  const copy =
    status === 'paid'
      ? 'Thank you. Your TOF Coach subscription is confirmed. Create your TOF app account with the same email address you paid with. We use that email to match your payment and activate your license.'
      : status === 'checking'
        ? 'Please wait while we confirm your Stripe checkout.'
        : 'We could not confirm this payment. If you were charged, email info@tofsports.nl.';

  const registerHref = email
    ? `${APP_REGISTER_URL}?email=${encodeURIComponent(email)}`
    : APP_REGISTER_URL;

  return (
    <div className="bg-white text-tof-indigo">
      <section className="bg-tof-indigo px-4 pb-16 pt-28 text-white sm:px-6 md:pb-20 md:pt-32">
        <div className="container mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow sm:text-sm">
            TOF COACH
          </p>
          <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-white md:text-5xl">
            {heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            {copy}
          </p>
          {status === 'paid' && email ? (
            <p className="mt-4 text-base font-semibold text-tof-yellow md:text-lg">{email}</p>
          ) : null}
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto flex max-w-3xl flex-col gap-3 px-4 sm:flex-row sm:px-6">
          {status === 'paid' ? (
            <a
              href={registerHref}
              className="inline-flex items-center justify-center rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo"
            >
              Create your TOF app account
            </a>
          ) : null}
          <Link
            href={status === 'paid' ? '/coaches' : '/checkout'}
            className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${
              status === 'paid'
                ? 'border border-tof-indigo/15 text-tof-indigo'
                : 'bg-tof-yellow text-tof-indigo'
            }`}
          >
            {status === 'paid' ? 'Back to TOF Coach' : 'Back to checkout'}
          </Link>
        </div>
      </section>
    </div>
  );
}
