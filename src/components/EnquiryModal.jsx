'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

const fieldClass =
  'h-12 w-full rounded-xl border border-tof-indigo/15 bg-[#F7F7F8] px-4 text-sm text-tof-indigo placeholder:text-tof-indigo/40 focus:border-tof-indigo focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-tof-yellow';
const yellowButton =
  'inline-flex w-full items-center justify-center rounded-full bg-tof-yellow px-6 py-3.5 text-base font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 disabled:opacity-60';

const coachRanges = ['1–5', '6–10', '11–20', '21–50', '50+'];
const playerRanges = ['1–50', '51–150', '151–300', '301–500', '500+'];
const clubRanges = ['1–20', '21–50', '51–150', '151–300', '300+'];

export const ENQUIRY_PRESETS = {
  club: {
    productId: 'club',
    productLabel: 'TOF Club',
    eyebrow: 'TOF CLUB',
    title: 'Request a personalised demo.',
    description: 'Discover how TOF can support your club and coaching team.',
    submitLabel: 'Request a demo',
    organisationLabel: 'Club or academy *',
    messageLabel: 'Message (optional)',
    interest: 'TOF Club — organisation license',
    role: 'TOF Club — organisation license',
    showCoachPlayerRanges: true,
    showFederationFields: false,
  },
  federation: {
    productId: 'federation',
    productLabel: 'TOF Federation',
    eyebrow: 'TOF FEDERATION',
    title: "Let's explore a strategic partnership.",
    description: 'Tell us about your organisation and ambitions for player development.',
    submitLabel: 'Discuss a partnership',
    organisationLabel: 'Federation or organisation *',
    messageLabel: 'Tell us about your ambitions (optional)',
    interest: 'TOF Federation — strategic partner license',
    role: 'TOF Federation — strategic partner license',
    showCoachPlayerRanges: false,
    showFederationFields: true,
  },
};

/**
 * Reusable commercial enquiry modal (TOF Club demo / TOF Federation partnership).
 * Form values are preserved when the modal is closed accidentally.
 */
export default function EnquiryModal({
  open,
  onClose,
  preset = 'club',
  config: configOverride,
}) {
  const config = { ...ENQUIRY_PRESETS[preset], ...configOverride };
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef(null);
  const firstFieldRef = useRef(null);

  const [values, setValues] = useState({
    name: '',
    email: '',
    organisation: '',
    country: '',
    position: '',
    coaches: '',
    players: '',
    clubs: '',
    message: '',
    consent: false,
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus first field shortly after open for keyboard users
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 50);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  // Trap focus within modal
  useEffect(() => {
    if (!open || !panelRef.current) return undefined;
    const panel = panelRef.current;
    const onTab = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = panel.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    panel.addEventListener('keydown', onTab);
    return () => panel.removeEventListener('keydown', onTab);
  }, [open]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      const response = await fetch('/api/register-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          organisation: values.organisation.trim(),
          country: values.country.trim(),
          role: values.position.trim() || config.role,
          interest: config.interest,
          message: [
            values.message.trim(),
            values.position ? `Position: ${values.position}` : '',
            values.coaches ? `Coaches: ${values.coaches}` : '',
            values.players ? `Players: ${values.players}` : '',
            values.clubs ? `Affiliated clubs: ${values.clubs}` : '',
            `Product: ${config.productLabel}`,
          ]
            .filter(Boolean)
            .join('\n'),
          consent: values.consent,
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      setSubmitted(true);
      if (typeof window !== 'undefined' && window.dataLayer) {
        window.dataLayer.push({
          event: 'enquiry_submitted',
          product: config.productId,
        });
      }
    } catch {
      setError('Something went wrong. Please email info@tofsports.nl.');
    } finally {
      setSending(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-tof-indigo/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClick={onClose}
      data-enquiry-modal={config.productId}
    >
      <div
        ref={panelRef}
        className="flex max-h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-white text-tof-indigo shadow-2xl sm:max-h-[90vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-tof-indigo/8 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">
              {config.eyebrow}
            </p>
            <h2 id={titleId} className="mt-1 font-heading text-2xl font-semibold md:text-3xl">
              {config.title}
            </h2>
            <p id={descId} className="mt-2 text-sm leading-relaxed text-tof-indigo/75">
              {config.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-tof-indigo/5 px-3 py-2 text-sm font-semibold text-tof-indigo hover:bg-tof-indigo/10"
            aria-label="Close"
          >
            Close
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {submitted ? (
            <p className="text-base font-semibold text-tof-indigo" role="status">
              Thank you — we&apos;ve received your request and will be in touch.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4" data-cta={`${config.productId}-enquiry`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Full name *</span>
                  <input
                    ref={firstFieldRef}
                    name="name"
                    required
                    autoComplete="name"
                    className={fieldClass}
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Work email *</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={fieldClass}
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">{config.organisationLabel}</span>
                  <input
                    name="organisation"
                    required
                    autoComplete="organization"
                    className={fieldClass}
                    value={values.organisation}
                    onChange={(e) => setField('organisation', e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Country *</span>
                  <input
                    name="country"
                    required
                    autoComplete="country-name"
                    className={fieldClass}
                    value={values.country}
                    onChange={(e) => setField('country', e.target.value)}
                  />
                </label>
              </div>

              {config.showFederationFields ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">Position or role</span>
                    <input
                      name="position"
                      autoComplete="organization-title"
                      className={fieldClass}
                      value={values.position}
                      onChange={(e) => setField('position', e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">
                      Approx. affiliated clubs
                    </span>
                    <select
                      name="clubs"
                      className={fieldClass}
                      value={values.clubs}
                      onChange={(e) => setField('clubs', e.target.value)}
                    >
                      <option value="">Select</option>
                      {clubRanges.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : null}

              {config.showCoachPlayerRanges ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">Number of coaches</span>
                    <select
                      name="coaches"
                      className={fieldClass}
                      value={values.coaches}
                      onChange={(e) => setField('coaches', e.target.value)}
                    >
                      <option value="">Select</option>
                      {coachRanges.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">Number of players</span>
                    <select
                      name="players"
                      className={fieldClass}
                      value={values.players}
                      onChange={(e) => setField('players', e.target.value)}
                    >
                      <option value="">Select</option>
                      {playerRanges.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : null}

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">{config.messageLabel}</span>
                <textarea
                  name="message"
                  rows={3}
                  className={`${fieldClass} h-auto py-3`}
                  value={values.message}
                  onChange={(e) => setField('message', e.target.value)}
                />
              </label>

              <label className="flex items-start gap-3">
                <input
                  name="consent"
                  type="checkbox"
                  required
                  className="mt-1 accent-tof-indigo"
                  checked={values.consent}
                  onChange={(e) => setField('consent', e.target.checked)}
                />
                <span className="text-sm text-tof-indigo/80">
                  I agree to the{' '}
                  <a href="/privacy" className="font-semibold underline" target="_blank" rel="noreferrer">
                    Privacy Policy
                  </a>{' '}
                  and consent to being contacted about this enquiry.
                </span>
              </label>

              {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}

              <button type="submit" disabled={sending} className={yellowButton}>
                {sending ? 'Sending…' : config.submitLabel}
              </button>
            </form>
          )}
        </div>

        <div className="border-t border-tof-indigo/8 px-5 py-3 text-center sm:px-7">
          <p className="text-xs font-semibold tracking-[0.16em] text-tof-indigo/50">
            Official KNLTB Youth Partner
          </p>
        </div>
      </div>
    </div>
  );
}
