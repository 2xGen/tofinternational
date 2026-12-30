'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { TEAM } from '@/data/crm';
import {
  loadCrm,
  loadTeamMember,
  saveCrm,
  saveTeamMember,
  addDaysIso,
  todayIso,
  uid,
} from '@/lib/crmStore';

const CrmContext = createContext(null);

export function CrmProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [teamId, setTeamId] = useState(null);
  const [data, setData] = useState({ users: [], tasks: [], reminders: [], invoices: [] });

  useEffect(() => {
    setData(loadCrm());
    setTeamId(loadTeamMember());
    setReady(true);
  }, []);

  const persist = useCallback((next) => {
    setData(next);
    saveCrm(next);
  }, []);

  const selectTeam = useCallback((id) => {
    setTeamId(id);
    saveTeamMember(id);
  }, []);

  const logoutTeam = useCallback(() => {
    setTeamId(null);
    saveTeamMember(null);
  }, []);

  const addUser = useCallback(
    (payload) => {
      const user = {
        id: uid('u'),
        naam: payload.naam.trim(),
        email: payload.email.trim(),
        telefoon: payload.telefoon?.trim() || '',
        organisatie: payload.organisatie?.trim() || '',
        type: payload.type || 'coach',
        status: payload.status || 'nieuw_geen_contact',
        eigenaar: payload.eigenaar || teamId || 'remco',
        trialEndsAt:
          payload.trialEndsAt ||
          ((payload.status || 'nieuw_geen_contact') === 'proefperiode' ? addDaysIso(14) : null),
        lastEmailSubject: payload.lastEmailSubject || '',
        waitingDays: Number(payload.waitingDays) || 0,
        notities: payload.notities?.trim() || '',
        aangemaaktOp: todayIso(),
        nieuw: true,
      };
      persist({ ...data, users: [user, ...data.users] });
      return user;
    },
    [data, persist, teamId],
  );

  const updateUser = useCallback(
    (id, patch) => {
      persist({
        ...data,
        users: data.users.map((u) => (u.id === id ? { ...u, ...patch } : u)),
      });
    },
    [data, persist],
  );

  const toggleTask = useCallback(
    (id) => {
      persist({
        ...data,
        tasks: data.tasks.map((t) => (t.id === id ? { ...t, klaar: !t.klaar } : t)),
      });
    },
    [data, persist],
  );

  const addTask = useCallback(
    (payload) => {
      const task = {
        id: uid('t'),
        titel: payload.titel.trim(),
        datum: payload.datum || todayIso(),
        eigenaar: payload.eigenaar || teamId,
        userId: payload.userId || null,
        klaar: false,
      };
      persist({ ...data, tasks: [task, ...data.tasks] });
    },
    [data, persist, teamId],
  );

  const addReminder = useCallback(
    (payload) => {
      const reminder = {
        id: uid('r'),
        titel: payload.titel.trim(),
        datum: payload.datum || todayIso(),
        eigenaar: payload.eigenaar || teamId,
        userId: payload.userId || null,
      };
      persist({ ...data, reminders: [reminder, ...data.reminders] });
    },
    [data, persist, teamId],
  );

  const addInvoice = useCallback(
    (payload) => {
      const invoice = {
        ...payload,
        id: uid('inv'),
        status: payload.status || 'openstaand',
        aangemaaktOp: todayIso(),
      };
      persist({ ...data, invoices: [invoice, ...(data.invoices || [])] });
      return invoice;
    },
    [data, persist],
  );

  const updateInvoice = useCallback(
    (id, patch) => {
      persist({
        ...data,
        invoices: (data.invoices || []).map((invoice) => (invoice.id === id ? { ...invoice, ...patch } : invoice)),
      });
    },
    [data, persist],
  );

  const deleteInvoice = useCallback(
    (id) => {
      persist({
        ...data,
        invoices: (data.invoices || []).filter((invoice) => invoice.id !== id),
      });
    },
    [data, persist],
  );

  const member = TEAM.find((t) => t.id === teamId) || null;

  const value = useMemo(
    () => ({
      ready,
      teamId,
      member,
      data,
      selectTeam,
      logoutTeam,
      addUser,
      updateUser,
      toggleTask,
      addTask,
      addReminder,
      addInvoice,
      updateInvoice,
      deleteInvoice,
    }),
    [
      ready,
      teamId,
      member,
      data,
      selectTeam,
      logoutTeam,
      addUser,
      updateUser,
      toggleTask,
      addTask,
      addReminder,
      addInvoice,
      updateInvoice,
      deleteInvoice,
    ],
  );

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error('useCrm must be used within CrmProvider');
  return ctx;
}
