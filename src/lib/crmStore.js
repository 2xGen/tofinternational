'use client';

import { CRM_STORAGE_KEY, CRM_TEAM_KEY, createSeedCrm } from '@/data/crm';

const empty = () => createSeedCrm();

export function loadCrm() {
  if (typeof window === 'undefined') return empty();
  try {
    const raw = window.localStorage.getItem(CRM_STORAGE_KEY);
    if (!raw) {
      const seed = empty();
      window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    const seed = empty();
    const next = {
      users: parsed.users || seed.users,
      tasks: parsed.tasks || seed.tasks,
      reminders: parsed.reminders || seed.reminders,
      invoices: parsed.invoices || seed.invoices,
    };
    window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return empty();
  }
}

export function saveCrm(data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(data));
}

export function loadTeamMember() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(CRM_TEAM_KEY);
}

export function saveTeamMember(id) {
  if (typeof window === 'undefined') return;
  if (!id) window.localStorage.removeItem(CRM_TEAM_KEY);
  else window.localStorage.setItem(CRM_TEAM_KEY, id);
}

export function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function toLocalIso(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayIso() {
  return toLocalIso();
}

export function addDaysIso(days, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return toLocalIso(d);
}

export function daysUntil(isoDate) {
  if (!isoDate) return null;
  const target = new Date(`${isoDate}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((target - now) / 86400000);
}

export function formatNlDate(isoDate) {
  if (!isoDate) return '—';
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
