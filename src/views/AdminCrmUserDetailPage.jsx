'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { TEAM, USER_STATUSES, USER_TYPES } from '@/data/crm';
import { addDaysIso, daysUntil, formatNlDate, todayIso } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';
import StatusBadge from '@/components/admin-crm/StatusBadge';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';

export default function AdminCrmUserDetailPage() {
  const { id } = useParams();
  const { data, updateUser, addReminder, addTask } = useCrm();
  const user = data.users.find((u) => u.id === id);
  const [reminder, setReminder] = useState('');
  const [task, setTask] = useState('');

  const relatedTasks = useMemo(
    () => data.tasks.filter((t) => t.userId === id),
    [data.tasks, id],
  );
  const relatedReminders = useMemo(
    () => data.reminders.filter((r) => r.userId === id),
    [data.reminders, id],
  );

  if (!user) {
    return (
      <div>
        <p className="text-sm text-tof-indigo/70">Gebruiker niet gevonden.</p>
        <Link href="/admin-crm/gebruikers" className="mt-3 inline-flex font-semibold underline">
          Terug naar gebruikers
        </Link>
      </div>
    );
  }

  const trialLeft = daysUntil(user.trialEndsAt);

  return (
    <div>
      <Link href="/admin-crm/gebruikers" className="text-sm font-semibold underline decoration-tof-yellow decoration-2 underline-offset-4">
        ← Gebruikers
      </Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-tof-indigo">{user.naam}</h1>
          <p className="mt-1 text-sm text-tof-indigo/65">{user.email}</p>
        </div>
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
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="bg-white p-5 md:p-6">
          <h2 className="font-heading text-xl font-semibold text-tof-indigo">Status & gegevens</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold">
              Status
              <select
                className={`${field} mt-1`}
                value={user.status}
                onChange={(e) => {
                  const status = e.target.value;
                  const patch = { status, nieuw: false };
                  if (status === 'proefperiode' && !user.trialEndsAt) {
                    patch.trialEndsAt = addDaysIso(14);
                  }
                  updateUser(user.id, patch);
                }}
              >
                {USER_STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Eigenaar
              <select
                className={`${field} mt-1`}
                value={user.eigenaar}
                onChange={(e) => updateUser(user.id, { eigenaar: e.target.value })}
              >
                {TEAM.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Type
              <select
                className={`${field} mt-1`}
                value={user.type}
                onChange={(e) => updateUser(user.id, { type: e.target.value })}
              >
                {USER_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Proefperiode tot
              <input
                type="date"
                className={`${field} mt-1`}
                value={user.trialEndsAt || ''}
                onChange={(e) => updateUser(user.id, { trialEndsAt: e.target.value || null })}
              />
            </label>
            <label className="block text-sm font-semibold sm:col-span-2">
              Laatste e-mail onderwerp
              <input
                className={`${field} mt-1`}
                value={user.lastEmailSubject || ''}
                onChange={(e) => updateUser(user.id, { lastEmailSubject: e.target.value })}
                placeholder="Bijv. Offerte TOF Club"
              />
            </label>
            <label className="block text-sm font-semibold">
              Wacht op reactie (dagen)
              <input
                type="number"
                min="0"
                className={`${field} mt-1`}
                value={user.waitingDays || 0}
                onChange={(e) => updateUser(user.id, { waitingDays: Number(e.target.value) || 0 })}
              />
            </label>
            <label className="block text-sm font-semibold sm:col-span-2">
              Notities
              <textarea
                className="mt-1 min-h-[110px] w-full rounded-xl border border-tof-indigo/15 bg-white px-3 py-2 text-sm outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow"
                value={user.notities || ''}
                onChange={(e) => updateUser(user.id, { notities: e.target.value })}
              />
            </label>
          </div>
          <p className="mt-4 text-xs text-tof-indigo/50">
            Aangemaakt op {formatNlDate(user.aangemaaktOp)}
            {user.trialEndsAt ? ` · Proef tot ${formatNlDate(user.trialEndsAt)}` : ''}
          </p>
        </section>

        <div className="space-y-6">
          <section className="bg-white p-5">
            <h2 className="font-heading text-lg font-semibold text-tof-indigo">Herinnering zetten</h2>
            <form
              className="mt-3 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!reminder.trim()) return;
                addReminder({ titel: reminder, userId: user.id, eigenaar: user.eigenaar, datum: todayIso() });
                setReminder('');
              }}
            >
              <input className={field} value={reminder} onChange={(e) => setReminder(e.target.value)} placeholder="Bijv. nabellen over proefperiode" />
              <button type="submit" className="rounded-full bg-tof-yellow px-4 py-2 text-sm font-semibold text-tof-indigo">
                Herinnering voor vandaag
              </button>
            </form>
            <ul className="mt-4 space-y-2">
              {relatedReminders.map((r) => (
                <li key={r.id} className="bg-[#F3F3F5] px-3 py-2 text-sm">
                  {r.titel} · {formatNlDate(r.datum)}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white p-5">
            <h2 className="font-heading text-lg font-semibold text-tof-indigo">Taak toevoegen</h2>
            <form
              className="mt-3 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!task.trim()) return;
                addTask({ titel: task, userId: user.id, eigenaar: user.eigenaar, datum: todayIso() });
                setTask('');
              }}
            >
              <input className={field} value={task} onChange={(e) => setTask(e.target.value)} placeholder="Nieuwe taak" />
              <button type="submit" className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow">
                Taak voor vandaag
              </button>
            </form>
            <ul className="mt-4 space-y-2">
              {relatedTasks.map((t) => (
                <li key={t.id} className="bg-[#F3F3F5] px-3 py-2 text-sm">
                  {t.klaar ? '✓ ' : ''}
                  {t.titel}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
