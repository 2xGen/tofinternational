'use client';

import React, { useEffect, useMemo, useState } from 'react';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('nl-NL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const accessLabel = {
  wacht_op_registratie: 'Wacht op app-registratie',
  toegang_gegeven: 'Toegang gegeven',
};

export default function AdminCrmPaidAccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);

  const loadAccounts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin-crm/paid-accounts');
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload?.ok) throw new Error('load failed');
      setAccounts(payload.accounts || []);
    } catch {
      setError('Betaalde accounts konden niet worden geladen.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return accounts.filter((account) => {
      const paid = account.paymentStatus === 'paid' || Boolean(account.stripeSessionId);
      const matchFilter =
        filter === 'all' ||
        (filter === 'paid' && paid) ||
        (filter === 'wacht_op_registratie' && paid && account.appAccess !== 'toegang_gegeven') ||
        (filter === 'toegang_gegeven' && account.appAccess === 'toegang_gegeven') ||
        (filter === 'pending' && !paid);
      const matchQuery =
        !q ||
        account.name.toLowerCase().includes(q) ||
        account.email.toLowerCase().includes(q) ||
        (account.phone || '').toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [accounts, filter, query]);

  const paidCount = accounts.filter(
    (account) => account.paymentStatus === 'paid' || account.stripeSessionId
  ).length;
  const waitingCount = accounts.filter(
    (account) =>
      (account.paymentStatus === 'paid' || account.stripeSessionId) &&
      account.appAccess !== 'toegang_gegeven'
  ).length;

  const updateAccess = async (id, appAccess) => {
    setSavingId(id);
    setError('');
    try {
      const response = await fetch('/api/admin-crm/paid-accounts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, appAccess }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload?.ok) throw new Error('save failed');
      setAccounts((current) =>
        current.map((account) => (account.id === id ? payload.account : account))
      );
    } catch {
      setError('App-toegang kon niet worden bijgewerkt. Draai eerst supabase/coach_paid_accounts.sql.');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">CRM</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">Betaalde accounts</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-tof-indigo/70">
        Dit is de betaallijst uit Stripe. Match het e-mailadres met het nieuwe account op
        tofsports.app/register en geef daarna TOF Coach-toegang in de app.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <article className="bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/50">Betaald</p>
          <p className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">{paidCount}</p>
        </article>
        <article className="bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/50">Nog matchen</p>
          <p className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">{waitingCount}</p>
        </article>
        <article className="bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/50">Toegang gegeven</p>
          <p className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">
            {paidCount - waitingCount}
          </p>
        </article>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          className={field}
          placeholder="Zoek op naam, e-mail of telefoon"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className={`${field} sm:max-w-xs`} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="paid">Alleen betaald</option>
          <option value="wacht_op_registratie">Nog matchen</option>
          <option value="toegang_gegeven">Toegang gegeven</option>
          <option value="pending">Oude aanmeldingen</option>
          <option value="all">Alles</option>
        </select>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-700">{error}</p> : null}
      {loading ? <p className="mt-4 text-sm text-tof-indigo/60">Laden…</p> : null}

      <div className="mt-4 overflow-x-auto bg-white">
        <table className="w-full min-w-[64rem] text-left text-sm">
          <thead>
            <tr className="border-b border-tof-indigo/10 text-tof-indigo/55">
              <th className="px-4 py-3 font-semibold">Naam</th>
              <th className="px-4 py-3 font-semibold">E-mail</th>
              <th className="px-4 py-3 font-semibold">Telefoon</th>
              <th className="px-4 py-3 font-semibold">Betaald op</th>
              <th className="px-4 py-3 font-semibold">Betaling</th>
              <th className="px-4 py-3 font-semibold">App-toegang</th>
              <th className="px-4 py-3 font-semibold" />
            </tr>
          </thead>
          <tbody>
            {visible.map((account) => {
              const paid = account.paymentStatus === 'paid' || Boolean(account.stripeSessionId);
              return (
                <tr key={account.id} className="border-b border-tof-indigo/8">
                  <td className="px-4 py-3 font-semibold text-tof-indigo">{account.name}</td>
                  <td className="px-4 py-3">{account.email}</td>
                  <td className="px-4 py-3">{account.phone || '—'}</td>
                  <td className="px-4 py-3">{formatDate(account.paidAt)}</td>
                  <td className="px-4 py-3">
                    {paid ? account.priceLabel || 'Betaald' : 'Nog niet bevestigd'}
                  </td>
                  <td className="px-4 py-3">
                    {accessLabel[account.appAccess] || accessLabel.wacht_op_registratie}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {paid ? (
                      <button
                        type="button"
                        disabled={savingId === account.id}
                        onClick={() =>
                          updateAccess(
                            account.id,
                            account.appAccess === 'toegang_gegeven'
                              ? 'wacht_op_registratie'
                              : 'toegang_gegeven'
                          )
                        }
                        className="rounded-full bg-tof-indigo px-3 py-1.5 text-xs font-semibold text-tof-yellow disabled:opacity-60"
                      >
                        {account.appAccess === 'toegang_gegeven'
                          ? 'Zet terug op wachten'
                          : 'Markeer toegang gegeven'}
                      </button>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!loading && visible.length === 0 ? (
          <p className="px-4 py-6 text-sm text-tof-indigo/60">Geen accounts gevonden.</p>
        ) : null}
      </div>
    </div>
  );
}
