'use client';

import { useState } from 'react';
import { Badge, Eyebrow, SlideFrame, SlidePad, Title } from './SlideShell';
import { NEEDED_CAPACITY_RANGE, WORK_AREAS } from './useRoadmapState';

function SectionTitle({ children, className = '' }) {
  return (
    <h3 className={`font-heading text-xl font-semibold text-tof-indigo ${className}`}>
      {children}
    </h3>
  );
}

function Panel({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-tof-indigo/55 p-8">
      <div className="flex max-h-full w-full max-w-5xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-tof-indigo/10 px-5 py-3">
          <p className="font-heading text-xl font-semibold text-tof-indigo">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#F3F3F5] px-4 py-1.5 text-sm font-semibold text-tof-indigo"
          >
            Sluiten
          </button>
        </div>
        <div className="overflow-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}

const FOUNDATION_ROWS = [
  ['Commerciële planning en klantreis', '2–3 uur', '2–3 uur'],
  ['Gratis kennismakingsaccount', '5–8 uur', '1–2 uur'],
  ['CRM en centrale database', '8 uur', '1–2 uur'],
  ['Manychat WhatsApp-integratie', '7–10 uur', '1–2 uur'],
  ['Resend e-mailautomatisering', '4–7 uur', '0–1 uur'],
  ['Socialmediaplanning en templates', '4–6 uur', '1–2 uur'],
  ['Positionering TOFSports.nl en TOFSports.com', '3–5 uur', '2–3 uur'],
  ['Websiteaanpassingen en commerciële optimalisatie', '5–8 uur', '1–2 uur'],
  ['Stripe-integratie en webshopautomatisering', '6–10 uur', '1–2 uur'],
  ['Commerciële rapportages', '3–5 uur', '0 uur'],
  ['Testen en optimaliseren', '3–5 uur', '1 uur'],
];

const LAUNCH_CHECKLIST = [
  {
    id: 'positionering',
    title: 'Commerciële positionering',
    hoursM: '2–3 uur',
    hoursRS: '2–3 uur',
    items: [
      'Duidelijke doelgroepen.',
      'Eenduidige commerciële boodschap.',
      'Definitief productaanbod en prijsstelling.',
    ],
  },
  {
    id: 'websites',
    title: 'TOFSports.nl & TOFSports.com',
    hoursM: '8–13 uur',
    hoursRS: '3–5 uur',
    items: [
      'Functie en positionering van beide websites bepalen.',
      'Consistente merkidentiteit en methodiek.',
      'Commerciële klantreizen en duidelijke call-to-actions.',
      'Websiteaanpassingen en commerciële optimalisatie.',
    ],
  },
  {
    id: 'trial',
    title: 'Gratis kennismakingsaccount',
    hoursM: '5–8 uur',
    hoursRS: '1–2 uur',
    items: [
      'Laagdrempelige kennismaking met TOF.',
      'Registratie en directe toegang.',
      'Duidelijke vervolgstappen richting aankoop.',
    ],
  },
  {
    id: 'crm',
    title: 'CRM & centrale database',
    hoursM: '8 uur',
    hoursRS: '1–2 uur',
    items: [
      'Centrale registratie van leads en klanten.',
      'Commerciële pipeline.',
      'Contacthistorie en opvolgmomenten.',
    ],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp-automatisering',
    hoursM: '7–10 uur',
    hoursRS: '1–2 uur',
    items: [
      'Manychat-integratie.',
      'Automatische welkomstberichten.',
      'Activatie, begeleiding en commerciële opvolging.',
    ],
  },
  {
    id: 'email',
    title: 'E-mailautomatisering',
    hoursM: '4–7 uur',
    hoursRS: '0–1 uur',
    items: [
      'Resend-integratie.',
      'Accountactivatie.',
      'Bestel- en betaalbevestigingen.',
      'Geautomatiseerde opvolging.',
    ],
  },
  {
    id: 'stripe',
    title: 'Stripe & webshop',
    hoursM: '6–10 uur',
    hoursRS: '1–2 uur',
    items: [
      'Directe online betalingen.',
      'Automatische orderregistratie.',
      'Koppeling met CRM en klantgegevens.',
      'Digitale accountactivatie waar mogelijk.',
    ],
  },
  {
    id: 'marketing',
    title: 'Marketingvoorbereiding',
    hoursM: '4–6 uur',
    hoursRS: '1–2 uur',
    items: [
      'Contentplanning.',
      'Socialmediatemplates.',
      'Beschikbare foto’s en video’s organiseren.',
      'Commerciële communicatie voorbereiden.',
    ],
  },
  {
    id: 'testen',
    title: 'Testen & lanceren',
    hoursM: '6–10 uur',
    hoursRS: '1 uur',
    items: [
      'Volledige klantreis testen.',
      'Registraties, betalingen en automatiseringen controleren.',
      'Commerciële rapportages inrichten.',
      'Klaarzetten voor de eerste commerciële activiteiten van 2027.',
    ],
  },
];

/** 09 — intro */
export function CapacityOwnershipIntroSlide() {
  return (
    <SlideFrame theme="dark">
      <div className="absolute inset-y-0 right-0 w-[32%] bg-tof-yellow" aria-hidden />
      <SlidePad className="relative z-10 justify-between">
        <div className="max-w-[62%]">
          <Eyebrow dark>09 · Capaciteit & eigenaarschap</Eyebrow>
          <Title dark className="mt-4 max-w-4xl">
            Van pole position naar uitvoering
          </Title>
          <div className="mt-8 space-y-5">
            <p className="text-xl leading-relaxed text-white/85">
              Sinds juli hebben we belangrijke stappen gezet op het gebied van productontwikkeling,
              digitale ontwikkeling, internationale positionering en strategische samenwerkingen.
            </p>
            <p className="text-xl leading-relaxed text-white/85">
              Met de nieuwe samenwerking met de KNLTB heeft TOF een sterke uitgangspositie voor 2027.
            </p>
            <p className="font-heading text-2xl font-semibold leading-snug text-tof-yellow">
              Om deze kansen daadwerkelijk te benutten, moeten we TOF ook prioriteit geven binnen onze
              agenda’s. Commerciële groei vraagt om structurele aandacht, duidelijke
              verantwoordelijkheden en voldoende tijd voor uitvoering.
            </p>
          </div>
        </div>
        <p className="relative z-10 max-w-[30%] text-right font-heading text-2xl font-semibold leading-snug text-tof-indigo">
          Pole position is een uitgangspositie — geen resultaat.
        </p>
      </SlidePad>
    </SlideFrame>
  );
}

/** 10 — TOF Launch 2027 */
export function FoundationSlide() {
  const [active, setActive] = useState(null);
  const [hoursOpen, setHoursOpen] = useState(false);
  const activeItem = LAUNCH_CHECKLIST.find((c) => c.id === active);

  return (
    <SlideFrame theme="dark">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-tof-yellow" aria-hidden />
      <SlidePad className="relative overflow-hidden">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow dark>10 · TOF Launch 2027</Eyebrow>
            <Title dark className="mt-1 !text-[2.3rem] lg:!text-[2.7rem]">
              Klaar voor commerciële groei.
            </Title>
          </div>
          <Badge tone="dark">Must-have · Dec–jan</Badge>
        </div>
        <p className="mt-2 max-w-4xl text-base leading-relaxed text-white/75">
          De KNLTB-samenwerking geeft TOF pole position. Nu moet de commerciële infrastructuur
          klaarstaan: bereiken, registreren, activeren, opvolgen en converteren naar betalende
          klanten.
        </p>

        <div className="mt-3 grid flex-1 grid-cols-[1.2fr_0.8fr] gap-4 overflow-hidden">
          <div className="flex min-h-0 flex-col gap-2 overflow-auto">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-tof-yellow">
                Launch checklist — Must-have
              </p>
              <button
                type="button"
                onClick={() => setHoursOpen(true)}
                className="rounded-full bg-tof-yellow px-3 py-1 text-xs font-semibold text-tof-indigo"
              >
                Uitklapbare urentabel
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {LAUNCH_CHECKLIST.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(c.id === active ? null : c.id)}
                  className={`px-3 py-2.5 text-left transition ${
                    active === c.id
                      ? 'bg-tof-yellow text-tof-indigo'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  <p className="text-sm font-semibold leading-snug">{c.title}</p>
                  <p
                    className={`mt-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      active === c.id ? 'text-tof-indigo/55' : 'text-tof-yellow/80'
                    }`}
                  >
                    Must-have
                  </p>
                </button>
              ))}
            </div>
            {activeItem ? (
              <div className="bg-white p-3 text-tof-indigo">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-heading text-lg font-semibold">{activeItem.title}</p>
                  <p className="text-xs font-semibold text-tof-indigo/55">
                    {activeItem.hoursM}
                  </p>
                </div>
                <ul className="mt-2 space-y-1 text-sm text-tof-indigo/80">
                  {activeItem.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-yellow" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-white/45">
                Klik een onderdeel voor werkzaamheden en ureninschatting. Exacte uitvoering blijft
                gezamenlijk te bepalen.
              </p>
            )}

            <div className="mt-auto grid grid-cols-3 gap-2">
              {[
                ['50–75 uur', 'Digitale & commerciële uitvoering'],
                ['11–20 uur', 'Input, besluitvorming & feedback'],
                ['61–95 uur', 'Eenmalige implementatie'],
              ].map(([v, desc]) => (
                <div key={desc} className="bg-tof-yellow px-3 py-2.5 text-tof-indigo">
                  <p className="font-heading text-2xl font-semibold">{v}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-tof-indigo/70">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-tof-yellow">
              Launch planning
            </p>
            <div className="flex flex-1 flex-col gap-2">
              <article className="flex-1 bg-tof-yellow p-4 text-tof-indigo">
                <p className="text-xs font-semibold uppercase tracking-wider text-tof-indigo/50">
                  Fase 1
                </p>
                <p className="mt-1 font-heading text-xl font-semibold">
                  December — Realiseren & testen
                </p>
                <ul className="mt-2 space-y-1 text-sm leading-snug text-tof-indigo/80">
                  {[
                    'Commerciële positionering en prijsstelling vastleggen',
                    'Beide websites commercieel gereedmaken',
                    'CRM, kennismakingsaccount en automatiseringen',
                    'Stripe en webshop koppelen',
                    'Marketing en content voorbereiden',
                    'Volledige commerciële klantreis testen',
                  ].map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-indigo" />
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-semibold">
                  Doel: eind december klaar voor lancering.
                </p>
              </article>

              <div className="flex items-center justify-center py-0.5" aria-hidden>
                <span className="font-heading text-2xl font-semibold text-tof-yellow">↓</span>
              </div>

              <article className="flex-1 bg-white/10 p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-tof-yellow">
                  Fase 2
                </p>
                <p className="mt-1 font-heading text-xl font-semibold text-tof-yellow">
                  Januari — Lanceren → commercieel actief
                </p>
                <ul className="mt-2 space-y-1 text-sm leading-snug text-white/80">
                  {[
                    'Commerciële infrastructuur live zetten',
                    'Actieve leadgeneratie en acquisitie',
                    'Marketing en social media',
                    'Nederlandse en internationale prospects',
                    'Demonstraties en commerciële opvolging',
                    'Directe online verkoop',
                  ].map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-yellow" />
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-semibold text-tof-yellow">
                  Doel: vanaf januari actief klanten werven en omzet genereren.
                </p>
              </article>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-4 border-t border-white/15 pt-3">
          <div>
            <p className="font-heading text-2xl font-semibold text-tof-yellow">
              December bouwen. Januari gas geven.
            </p>
            <p className="mt-1 text-sm text-white/70">
              We willen in januari niet beginnen met voorbereiden. We willen in januari beginnen met
              verkopen.
            </p>
          </div>
          <p className="max-w-sm text-right text-sm font-semibold leading-snug text-white">
            Welke capaciteit, input en beslissingen zijn nodig om deze lancering tijdig te
            realiseren?
          </p>
        </div>

        <Panel
          open={hoursOpen}
          onClose={() => setHoursOpen(false)}
          title="Benodigde eenmalige capaciteit — urentabel"
        >
          <p className="mb-3 text-sm text-tof-indigo/70">
            Indicatief. Exacte uitvoering en technische oplossingen worden gezamenlijk bepaald.
          </p>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-tof-indigo/15 text-xs uppercase tracking-wider text-tof-indigo/45">
                <th className="py-2 pr-3 font-semibold">Werkzaamheden</th>
                <th className="py-2 pr-3 font-semibold">Matthijs</th>
                <th className="py-2 font-semibold">Remco & Stefan samen</th>
              </tr>
            </thead>
            <tbody>
              {FOUNDATION_ROWS.map(([w, m, r]) => (
                <tr key={w} className="border-b border-tof-indigo/8">
                  <td className="py-2 pr-3 text-tof-indigo/80">{w}</td>
                  <td className="py-2 pr-3 font-semibold text-tof-indigo">{m}</td>
                  <td className="py-2 font-semibold text-tof-indigo">{r}</td>
                </tr>
              ))}
              <tr>
                <td className="py-3 font-semibold text-tof-indigo">Totaal</td>
                <td className="py-3 font-semibold text-tof-indigo">50–75 uur</td>
                <td className="py-3 font-semibold text-tof-indigo">11–20 uur</td>
              </tr>
            </tbody>
          </table>
        </Panel>
      </SlidePad>
    </SlideFrame>
  );
}

/** 11 — structurele bedrijfsvoering */
export function StructuralOpsSlide() {
  const [activeArea, setActiveArea] = useState(null);
  const [hoursOpen, setHoursOpen] = useState(false);
  const active = activeArea ? WORK_AREAS.find((a) => a.id === activeArea) : null;

  return (
    <SlideFrame theme="light">
      <SlidePad>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>11 · Structurele bedrijfsvoering</Eyebrow>
            <Title className="mt-2">Wat vraagt TOF structureel?</Title>
          </div>
          <Badge tone="indicatief">{NEEDED_CAPACITY_RANGE} uur/week</Badge>
        </div>
        <p className="mt-3 max-w-4xl text-lg text-tof-indigo/80">
          Indicatieve capaciteit voor de volledige organisatie — verdeeld over Remco, Stefan,
          Matthijs en eventuele externe ondersteuning. Geen persoonlijk takenpakket.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            [`${NEEDED_CAPACITY_RANGE} uur`, 'per week'],
            ['95–195 uur', 'per maand (indicatief)'],
            ['3–6 dagen', 'per week, verdeeld over het team'],
          ].map(([v, l]) => (
            <div key={l} className="bg-tof-yellow px-4 py-3">
              <p className="font-heading text-3xl font-semibold text-tof-indigo">{v}</p>
              <p className="mt-1 text-sm text-tof-indigo/60">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid flex-1 grid-cols-4 gap-2">
          {WORK_AREAS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setActiveArea(a.id === activeArea ? null : a.id)}
              className={`px-3 py-3 text-left transition ${
                activeArea === a.id
                  ? 'bg-tof-indigo text-white'
                  : 'bg-white text-tof-indigo hover:bg-tof-indigo/5'
              }`}
            >
              <p className="text-sm font-semibold leading-snug">{a.label}</p>
              <p
                className={`mt-1 text-xs ${
                  activeArea === a.id ? 'text-tof-yellow' : 'text-tof-indigo/45'
                }`}
              >
                {a.hours} uur/week
              </p>
            </button>
          ))}
        </div>

        {active ? (
          <div className="mt-3 bg-white p-4">
            <SectionTitle>
              {active.label} · {active.hours} uur/week
            </SectionTitle>
            <ul className="mt-2 columns-2 gap-6 text-sm text-tof-indigo/75">
              {active.items.map((item) => (
                <li key={item} className="mb-1.5 flex gap-2 break-inside-avoid">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-yellow" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-3 text-sm text-tof-indigo/50">
            Klik een werkgebied voor details. Exclusief grote projecten, reizen en evenementendagen.
          </p>
        )}

        <button
          type="button"
          onClick={() => setHoursOpen((v) => !v)}
          className="mt-3 self-start rounded-full border border-tof-indigo/20 px-4 py-2 text-sm font-semibold text-tof-indigo"
        >
          {hoursOpen ? 'Verberg urentabel' : 'Toon urentabel'}
        </button>
        {hoursOpen ? (
          <div className="mt-2 bg-white p-3">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-tof-indigo/15 text-xs uppercase tracking-wider text-tof-indigo/45">
                  <th className="py-1.5 font-semibold">Werkgebied</th>
                  <th className="py-1.5 font-semibold">Uren/week</th>
                </tr>
              </thead>
              <tbody>
                {WORK_AREAS.map((a) => (
                  <tr key={a.id} className="border-b border-tof-indigo/8">
                    <td className="py-1.5 text-tof-indigo/80">{a.label}</td>
                    <td className="py-1.5 font-semibold text-tof-indigo">{a.hours}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 font-semibold">Totaal</td>
                  <td className="py-2 font-semibold">{NEEDED_CAPACITY_RANGE}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : null}
      </SlidePad>
    </SlideFrame>
  );
}
