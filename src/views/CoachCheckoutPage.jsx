'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { START, START_INCLUDES } from '@/data/pricing';

const fieldClass =
  'h-12 w-full rounded-xl border border-tof-indigo/15 bg-[#F7F7F8] px-4 text-sm text-tof-indigo placeholder:text-tof-indigo/40 focus:border-tof-indigo focus:bg-white focus:outline-none focus:ring-2 focus:ring-tof-yellow';

export default function CoachCheckoutPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const form = event.currentTarget;
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      consent: form.consent.checked,
    };

    setSending(true);
    try {
      const response = await fetch('/api/coach-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Request failed');
      setSubmitted(true);
      if (typeof window !== 'undefined' && window.dataLayer) {
        window.dataLayer.push({ event: 'coach_early_registration_submitted' });
      }
    } catch {
      setError('Something went wrong. Please email info@tofsports.nl.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white text-tof-indigo">
      <section className="bg-tof-indigo px-4 pb-16 pt-28 text-white sm:px-6 md:pb-20 md:pt-32">
        <div className="container mx-auto max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow sm:text-sm">
            TOF COACH — EARLY REGISTRATION
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Get ready to transform your coaching.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            The international TOF platform is launching soon! Register your interest today and be
            among the first coaches to get started with TOF.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Leave your contact details below and we&apos;ll send you everything you need to activate
            your TOF Coach license as soon as registration opens.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rounded-3xl border border-tof-indigo/10 bg-[#F7F7F8] p-6 md:p-8">
            {submitted ? (
              <div role="status">
                <h2 className="font-heading text-2xl font-semibold text-tof-indigo">Thank you.</h2>
                <p className="mt-3 text-base leading-relaxed text-tof-indigo/80">
                  We have received your details and will send you everything you need to activate
                  your TOF Coach license as soon as registration opens.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-tof-indigo">Full name *</span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-tof-indigo">Email address *</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-tof-indigo">Phone number *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+31 6 12345678"
                    className={fieldClass}
                  />
                </label>
                <label className="flex items-start gap-3 pt-1">
                  <input
                    name="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-tof-indigo"
                  />
                  <span className="text-sm leading-relaxed text-tof-indigo/80">
                    I accept the{' '}
                    <Link href="/terms" className="font-semibold underline underline-offset-2">
                      Terms and Conditions
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="font-semibold underline underline-offset-2">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center rounded-full bg-tof-yellow px-6 py-3.5 text-base font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 disabled:opacity-60"
                >
                  {sending ? 'Sending…' : 'Register for early access'}
                </button>
                <p className="text-sm leading-relaxed text-tof-indigo/70">
                  No payment required today. Registration opens within the next few days.
                </p>
              </form>
            )}
          </div>

          <aside className="rounded-3xl bg-tof-indigo p-6 text-white md:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow">TOF COACH</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white">Individual coach license</h2>
            <p className="mt-3 font-heading text-3xl font-semibold text-white">{START.priceLabel}</p>
            <p className="mt-1 text-sm text-white/70">{START.equivalentNote}</p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-white/80">
              {START_INCLUDES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
