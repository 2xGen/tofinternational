'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { safeAdminCrmNext } from '@/lib/adminCrmAuth';

export default function AdminCrmLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeAdminCrmNext(searchParams.get('next'));
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.lang = 'nl-NL';
    fetch('/api/admin-crm-auth')
      .then((response) => response.json())
      .then((data) => {
        if (data?.ok) router.replace(nextPath);
      })
      .catch(() => {});
  }, [nextPath, router]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/admin-crm-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.ok) {
        setError('Onjuist wachtwoord.');
        setLoading(false);
        return;
      }
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError('Inloggen is mislukt. Probeer het opnieuw.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-tof-indigo px-4 text-white">
      <div className="w-full max-w-md">
        <p className="text-xs font-semibold tracking-[0.2em] text-tof-yellow">TOF SPORTS · INTERN</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-white">CRM</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Deze pagina is afgeschermd. Vul het wachtwoord in om verder te gaan.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Wachtwoord</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-tof-yellow"
              placeholder="Wachtwoord"
              required
            />
          </label>
          {error ? <p className="text-sm font-semibold text-tof-yellow">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-tof-yellow px-5 py-3 text-sm font-bold text-tof-indigo disabled:opacity-60"
          >
            {loading ? 'Bezig…' : 'Inloggen'}
          </button>
        </form>
      </div>
    </div>
  );
}
