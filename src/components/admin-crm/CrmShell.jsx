'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TEAM } from '@/data/crm';
import { useCrm } from './CrmProvider';

const nav = [
  { href: '/admin-crm', label: 'Dashboard' },
  { href: '/admin-crm/gebruikers', label: 'Gebruikers' },
  { href: '/admin-crm/betaald', label: 'Betaalde accounts' },
  { href: '/admin-crm/taken', label: 'Taken & herinneringen' },
  { href: '/admin-crm/facturen', label: 'Facturen' },
  { href: '/admin-crm/voorraad', label: 'Voorraad' },
];

function TeamPicker() {
  const { selectTeam } = useCrm();
  return (
    <div className="flex min-h-screen items-center justify-center bg-tof-indigo px-4 text-white">
      <div className="w-full max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-tof-yellow">TOF SPORTS · INTERN</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-white md:text-4xl">CRM</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Kies wie er vandaag inlogt. Daarna zie je jouw taken, nieuwe aanmeldingen en herinneringen.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {TEAM.map((person) => (
            <button
              key={person.id}
              type="button"
              onClick={() => selectTeam(person.id)}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-6 text-left transition hover:border-tof-yellow hover:bg-white/10"
            >
              <p className="font-heading text-2xl font-semibold text-white">{person.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CrmShell({ children }) {
  const pathname = usePathname();
  const { ready, member, logoutTeam } = useCrm();

  useEffect(() => {
    document.documentElement.lang = 'nl-NL';
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F3F5] text-tof-indigo">
        <p className="text-sm font-semibold">CRM laden…</p>
      </div>
    );
  }

  if (!member) return <TeamPicker />;

  return (
    <div className="min-h-screen bg-[#F3F3F5] text-tof-indigo print:bg-white">
      <header className="border-b border-tof-indigo/10 bg-tof-indigo text-white print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/tof-logo-blauw.png"
              alt="TOF Sports"
              width={120}
              height={48}
              className="h-9 w-auto brightness-0 invert"
            />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-tof-yellow">INTERN CRM</p>
              <p className="text-sm font-semibold">Ingelogd als {member.name}</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-1">
            {nav.map((item) => {
              const active =
                item.href === '/admin-crm'
                  ? pathname === '/admin-crm'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                    active ? 'bg-tof-yellow text-tof-indigo' : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={logoutTeam}
              className="ml-2 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold text-white/80 hover:bg-white/10"
            >
              Wissel gebruiker
            </button>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 print:max-w-none print:p-0">{children}</div>
    </div>
  );
}
