'use client';

import React, { useMemo, useState } from 'react';
import { TEAM } from '@/data/crm';
import { formatNlDate, todayIso } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';

export default function AdminCrmTasksPage() {
  const { member, data, toggleTask, addTask, addReminder } = useCrm();
  const [taskTitle, setTaskTitle] = useState('');
  const [reminderTitle, setReminderTitle] = useState('');
  const today = todayIso();

  const tasks = useMemo(
    () => [...data.tasks].sort((a, b) => a.datum.localeCompare(b.datum)),
    [data.tasks],
  );
  const reminders = useMemo(
    () => [...data.reminders].sort((a, b) => a.datum.localeCompare(b.datum)),
    [data.reminders],
  );

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">PLANNING</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">Taken & herinneringen</h1>
      <p className="mt-2 text-sm text-tof-indigo/70">Dagelijkse opvolging voor het salesteam.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="bg-white p-5 md:p-6">
          <h2 className="font-heading text-xl font-semibold text-tof-indigo">Taken</h2>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!taskTitle.trim()) return;
              addTask({ titel: taskTitle, eigenaar: member.id, datum: today });
              setTaskTitle('');
            }}
          >
            <input className={field} value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Nieuwe taak voor vandaag" />
            <button type="submit" className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow">
              Toevoegen
            </button>
          </form>
          <ul className="mt-4 space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-start gap-3 bg-[#F3F3F5] px-3 py-3">
                <input
                  type="checkbox"
                  checked={task.klaar}
                  onChange={() => toggleTask(task.id)}
                  className="mt-1 h-4 w-4 accent-tof-indigo"
                />
                <div>
                  <p className={`text-sm font-semibold ${task.klaar ? 'text-tof-indigo/40 line-through' : ''}`}>
                    {task.titel}
                  </p>
                  <p className="text-xs text-tof-indigo/55">
                    {formatNlDate(task.datum)} · {TEAM.find((t) => t.id === task.eigenaar)?.name}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white p-5 md:p-6">
          <h2 className="font-heading text-xl font-semibold text-tof-indigo">Herinneringen</h2>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!reminderTitle.trim()) return;
              addReminder({ titel: reminderTitle, eigenaar: member.id, datum: today });
              setReminderTitle('');
            }}
          >
            <input className={field} value={reminderTitle} onChange={(e) => setReminderTitle(e.target.value)} placeholder="Nieuwe herinnering voor vandaag" />
            <button type="submit" className="rounded-full bg-tof-yellow px-4 py-2 text-sm font-semibold text-tof-indigo">
              Toevoegen
            </button>
          </form>
          <ul className="mt-4 space-y-2">
            {reminders.map((item) => (
              <li key={item.id} className="bg-[#F3F3F5] px-3 py-3">
                <p className="text-sm font-semibold text-tof-indigo">{item.titel}</p>
                <p className="text-xs text-tof-indigo/55">
                  {formatNlDate(item.datum)} · {TEAM.find((t) => t.id === item.eigenaar)?.name}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
