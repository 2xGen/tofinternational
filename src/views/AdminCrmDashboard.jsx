'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { TEAM, USER_TYPES } from '@/data/crm';
import { daysUntil, formatNlDate, todayIso } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';
import StatusBadge from '@/components/admin-crm/StatusBadge';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';

export default function AdminCrmDashboard() {
  const { member, data, addUser, toggleTask } = useCrm();
  const today = todayIso();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    naam: '',
    email: '',
    organisatie: '',
    type: 'coach',
  });
  const [waitingPaid, setWaitingPaid] = useState(0);

  useEffect(() => {
    fetch('/api/admin-crm/paid-accounts')
      .then((response) => response.json())
      .then((payload) => {
        if (!payload?.ok) return;
        const waiting = (payload.accounts || []).filter(
          (account) =>
            (account.paymentStatus === 'paid' || account.stripeSessionId) &&
            account.appAccess !== 'toegang_gegeven'
        ).length;
        setWaitingPaid(waiting);
      })
      .catch(() => {});
  }, []);

  const myTasks = useMemo(
    () => data.tasks.filter((t) => t.datum === today && t.eigenaar === member.id),
    [data.tasks, member.id, today],
  );
  const myReminders = useMemo(
    () => data.reminders.filter((r) => r.datum === today && r.eigenaar === member.id),
    [data.reminders, member.id, today],
  );
  const newSignups = useMemo(
    () => data.users.filter((u) => u.nieuw || u.aangemaaktOp === today),
    [data.users, today],
  );
  const noContact = data.users.filter((u) => u.status === 'nieuw_geen_contact').length;
  const trials = data.users.filter((u) => u.status === 'proefperiode').length;

  const userName = (id) => data.users.find((u) => u.id === id)?.naam || '—';

  const onAdd = (e) => {
    e.preventDefault();
    if (!form.naam.trim() || !form.email.trim()) return;
    addUser({ ...form, eigenaar: member.id, status: 'nieuw_geen_contact' });
    setForm({ naam: '', email: '', organisatie: '', type: 'coach' });
    setShowAdd(false);
  };

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">DASHBOARD</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">
        Goedendag, {member.name}.
      </h1>
      <p className="mt-2 text-sm text-tof-indigo/70">
        Overzicht van vandaag — {formatNlDate(today)}. Gegevens staan lokaal tot Supabase is
        gekoppeld.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Nieuwe aanmeldingen', value: newSignups.length },
          { label: 'Taken vandaag', value: myTasks.filter((t) => !t.klaar).length },
          { label: 'Herinneringen vandaag', value: myReminders.length },
          { label: 'Nog geen contact', value: noContact },
          { label: 'Betaald, nog matchen', value: waitingPaid, href: '/admin-crm/betaald' },
        ].map((card) => {
          const content = (
            <>
              <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/50">{card.label}</p>
              <p className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">{card.value}</p>
            </>
          );
          return card.href ? (
            <Link key={card.label} href={card.href} className="bg-white p-5">
              {content}
            </Link>
          ) : (
            <article key={card.label} className="bg-white p-5">
              {content}
            </article>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="bg-white p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-semibold text-tof-indigo">Taken van vandaag</h2>
            <Link href="/admin-crm/taken" className="text-sm font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4">
              Alles →
            </Link>
          </div>
          <ul className="mt-4 space-y-2">
            {myTasks.length === 0 ? (
              <li className="text-sm text-tof-indigo/60">Geen taken voor jou vandaag.</li>
            ) : (
              myTasks.map((task) => (
                <li key={task.id} className="flex items-start gap-3 bg-[#F3F3F5] px-3 py-3">
                  <input
                    type="checkbox"
                    checked={task.klaar}
                    onChange={() => toggleTask(task.id)}
                    className="mt-1 h-4 w-4 accent-tof-indigo"
                  />
                  <div>
                    <p className={`text-sm font-semibold ${task.klaar ? 'text-tof-indigo/40 line-through' : 'text-tof-indigo'}`}>
                      {task.titel}
                    </p>
                    <p className="text-xs text-tof-indigo/55">{userName(task.userId)}</p>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="bg-white p-5 md:p-6">
          <h2 className="font-heading text-xl font-semibold text-tof-indigo">Herinneringen vandaag</h2>
          <ul className="mt-4 space-y-2">
            {myReminders.length === 0 ? (
              <li className="text-sm text-tof-indigo/60">Geen herinneringen voor jou vandaag.</li>
            ) : (
              myReminders.map((item) => (
                <li key={item.id} className="bg-[#F3F3F5] px-3 py-3">
                  <p className="text-sm font-semibold text-tof-indigo">{item.titel}</p>
                  <p className="text-xs text-tof-indigo/55">{userName(item.userId)}</p>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>

      <section className="mt-6 bg-white p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-semibold text-tof-indigo">Nieuwe aanmeldingen</h2>
            <p className="mt-1 text-sm text-tof-indigo/60">
              {trials} gebruiker(s) in proefperiode.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="rounded-full bg-tof-yellow px-4 py-2 text-sm font-semibold text-tof-indigo"
          >
            Gebruiker toevoegen
          </button>
        </div>

        {showAdd ? (
          <form onSubmit={onAdd} className="mt-4 grid gap-3 bg-[#F3F3F5] p-4 sm:grid-cols-2">
            <input
              className={field}
              placeholder="Naam"
              value={form.naam}
              onChange={(e) => setForm((p) => ({ ...p, naam: e.target.value }))}
              required
            />
            <input
              className={field}
              type="email"
              placeholder="E-mail"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
            <input
              className={field}
              placeholder="Organisatie"
              value={form.organisatie}
              onChange={(e) => setForm((p) => ({ ...p, organisatie: e.target.value }))}
            />
            <select
              className={field}
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            >
              {USER_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow sm:col-span-2"
            >
              Opslaan als nieuwe gebruiker
            </button>
          </form>
        ) : null}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="border-b border-tof-indigo/10 text-tof-indigo/55">
                <th className="py-2 pr-3 font-semibold">Naam</th>
                <th className="py-2 pr-3 font-semibold">Type</th>
                <th className="py-2 pr-3 font-semibold">Status</th>
                <th className="py-2 pr-3 font-semibold">Eigenaar</th>
                <th className="py-2 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {newSignups.map((user) => {
                const owner = TEAM.find((t) => t.id === user.eigenaar)?.name;
                const trialLeft = daysUntil(user.trialEndsAt);
                return (
                  <tr key={user.id} className="border-b border-tof-indigo/8">
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-tof-indigo">{user.naam}</p>
                      <p className="text-xs text-tof-indigo/55">{user.email}</p>
                    </td>
                    <td className="py-3 pr-3 capitalize">{user.type}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge
                        status={user.status}
                        extra={
                          user.status === 'proefperiode' && trialLeft != null
                            ? `${trialLeft} dagen`
                            : user.status === 'email_wacht'
                              ? `${user.waitingDays} dagen`
                              : null
                        }
                      />
                    </td>
                    <td className="py-3 pr-3">{owner}</td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/admin-crm/gebruikers/${user.id}`}
                        className="font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
