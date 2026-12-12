'use client';

import { useEffect, useState } from 'react';
import RoadmapPresentation from '@/components/roadmap/RoadmapPresentation';

export default function CommercialRoadmapPage() {
  const [status, setStatus] = useState('loading'); // loading | gate | ready
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/roadmap-auth', { credentials: 'same-origin' });
        const data = await res.json();
        if (!cancelled) setStatus(data?.ok ? 'ready' : 'gate');
      } catch {
        if (!cancelled) setStatus('gate');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/roadmap-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setStatus('ready');
      } else {
        setError('Onjuist wachtwoord. Probeer opnieuw.');
      }
    } catch {
      setError('Kon niet verbinden. Probeer opnieuw.');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-tof-indigo text-white">
        <p className="text-sm tracking-wide text-white/70">Laden…</p>
      </div>
    );
  }

  if (status === 'gate') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-tof-indigo px-6">
        <div className="w-full max-w-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-tof-yellow">TOF SPORTS · INTERN</p>
          <h1 className="mt-3 font-heading text-3xl font-semibold text-white sm:text-4xl">
            Commercial Roadmap 2027
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Beveiligde presentatie. Voer het wachtwoord in om verder te gaan.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="sr-only">Wachtwoord</span>
              <input
                type="password"
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wachtwoord"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none ring-tof-yellow focus:ring-2"
              />
            </label>
            {error ? <p className="text-sm text-red-300">{error}</p> : null}
            <button
              type="submit"
              disabled={submitting || !password}
              className="w-full rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 disabled:opacity-50"
            >
              {submitting ? 'Controleren…' : 'Open presentatie'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <RoadmapPresentation />;
}
