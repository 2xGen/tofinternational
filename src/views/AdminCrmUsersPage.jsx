'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { TEAM, USER_STATUSES, USER_TYPES } from '@/data/crm';
import { daysUntil } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';
import StatusBadge from '@/components/admin-crm/StatusBadge';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';

export default function AdminCrmUsersPage() {
  const { member, data, addUser } = useCrm();
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({
    naam: '',
    email: '',
    telefoon: '',
    organisatie: '',
    type: 'coach',
    status: 'nieuw_geen_contact',
    eigenaar: member.id,
  });

  const users = useMemo(() => {
    return data.users.filter((u) => {
      const matchStatus = statusFilter === 'all' || u.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        u.naam.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.organisatie || '').toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [data.users, query, statusFilter]);

  const onAdd = (e) => {
    e.preventDefault();
    addUser(form);
    setForm({
      naam: '',
      email: '',
      telefoon: '',
      organisatie: '',
      type: 'coach',
      status: 'nieuw_geen_contact',
      eigenaar: member.id,
    });
  };

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">CRM</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">Gebruikers</h1>
      <p className="mt-2 text-sm text-tof-indigo/70">
        Voeg contacten toe en volg de status van coaches, clubs en federaties.
      </p>

      <form onSubmit={onAdd} className="mt-6 grid gap-3 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <input className={field} placeholder="Naam *" value={form.naam} onChange={(e) => setForm((p) => ({ ...p, naam: e.target.value }))} required />
        <input className={field} type="email" placeholder="E-mail *" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
        <input className={field} placeholder="Telefoon" value={form.telefoon} onChange={(e) => setForm((p) => ({ ...p, telefoon: e.target.value }))} />
        <input className={field} placeholder="Organisatie" value={form.organisatie} onChange={(e) => setForm((p) => ({ ...p, organisatie: e.target.value }))} />
        <select className={field} value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}>
          {USER_TYPES.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
        <select className={field} value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
          {USER_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
        <select className={field} value={form.eigenaar} onChange={(e) => setForm((p) => ({ ...p, eigenaar: e.target.value }))}>
          {TEAM.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
        <button type="submit" className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow lg:col-span-2">
          Gebruiker toevoegen
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          className={field}
          placeholder="Zoek op naam, e-mail of organisatie"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className={`${field} sm:max-w-xs`} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">Alle statussen</option>
          {USER_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>

      <div className="mt-4 overflow-x-auto bg-white">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead>
            <tr className="border-b border-tof-indigo/10 text-tof-indigo/55">
              <th className="px-4 py-3 font-semibold">Naam</th>
              <th className="px-4 py-3 font-semibold">Organisatie</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Eigenaar</th>
              <th className="px-4 py-3 font-semibold" />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const trialLeft = daysUntil(user.trialEndsAt);
              return (
                <tr key={user.id} className="border-b border-tof-indigo/8">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-tof-indigo">{user.naam}</p>
                    <p className="text-xs text-tof-indigo/55">{user.email}</p>
                  </td>
                  <td className="px-4 py-3">{user.organisatie || '—'}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      status={user.status}
                      extra={
                        user.status === 'proefperiode' && trialLeft != null
                          ? `verloopt over ${trialLeft} dagen`
                          : user.status === 'email_wacht'
                            ? `wacht ${user.waitingDays} dagen`
                            : null
                      }
                    />
                  </td>
                  <td className="px-4 py-3">{TEAM.find((t) => t.id === user.eigenaar)?.name}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin-crm/gebruikers/${user.id}`} className="font-semibold underline decoration-tof-yellow decoration-2 underline-offset-4">
                      Open
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
