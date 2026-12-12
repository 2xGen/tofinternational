'use client';

import { useEffect, useMemo, useState } from 'react';
import { Badge, Eyebrow, SlideFrame, SlidePad, Title } from './SlideShell';

const SCENARIOS = [
  {
    hours: 40,
    label: 'Digitale basis & commerciële ondersteuning',
    focus:
      'De digitale basis onderhouden en gericht commerciële activiteiten uitvoeren.',
    items: [
      'Beheer van TOFSports.nl en TOFSports.com.',
      'Onderhoud van CRM, Stripe, webshop en automatiseringen.',
      'Regelmatige socialmediacontent.',
      'Beperkte, gerichte acquisitie.',
      'Commerciële opvolging van bestaande aanvragen.',
      'Ondersteuning bij internationale aanvragen.',
    ],
  },
  {
    hours: 50,
    label: 'Structurele commerciële ondersteuning',
    focus:
      'Naast digitale ondersteuning ook structureel nieuwe commerciële kansen creëren.',
    items: [
      'Alle basiswerkzaamheden.',
      'Wekelijkse actieve acquisitie.',
      'Structurele socialmediaplanning en publicaties.',
      'Actieve opvolging van leads.',
      'Gerichte internationale research en acquisitie.',
      'Ondersteuning bij klantbeheer en productonderzoek.',
    ],
  },
  {
    hours: 60,
    label: 'Actieve commerciële groei',
    focus:
      'Een structurele commerciële aanpak waarbij TOF niet alleen afhankelijk is van binnenkomende aanvragen.',
    items: [
      'Actieve research en acquisitie verspreid over de werkweek.',
      'Structurele marketing en social media.',
      'Actieve benadering van internationale bonden en academies.',
      'Commerciële opvolging en accountmanagement.',
      'Optimalisatie van de commerciële klantreis.',
      'Eerste educatieve content en voorbereiding digitaal KNLTB PO-materiaal.',
      'Ondersteuning bij productresearch en demonstraties.',
    ],
  },
  {
    hours: 70,
    label: 'Versnelde commerciële groei',
    focus: 'Meerdere commerciële activiteiten tegelijkertijd ontwikkelen en uitvoeren.',
    items: [
      'Meer capaciteit voor actieve acquisitie en commerciële opvolging.',
      'Parallelle Nederlandse en internationale commerciële activiteiten.',
      'Uitgebreidere marketing en contentproductie.',
      'Meer ruimte voor klantgesprekken en demonstraties.',
      'Productonderzoek en nieuwe commerciële mogelijkheden.',
      'Educatieve content en digitaal PO-materiaal.',
      'Proactief accountmanagement.',
    ],
  },
  {
    hours: 80,
    label: 'Brede commerciële ondersteuning',
    focus: 'Brede, proactieve ondersteuning van de commerciële en digitale groei van TOF.',
    items: [
      'Bijna een halve werkweek structurele ondersteuning.',
      'Actieve Nederlandse en internationale acquisitie.',
      'Structurele marketing en uitgebreidere contentproductie.',
      'Proactieve commerciële opvolging en accountmanagement.',
      'Digitale ontwikkeling en commerciële optimalisatie.',
      'Educatieve content en ondersteuning bij digitaal KNLTB PO-materiaal.',
      'Ondersteuning bij demonstraties, productonderzoek en evenementen.',
      'Meer ruimte voor nieuwe commerciële initiatieven.',
    ],
  },
];

const WORK_KEYS = [
  { id: 'acquisitie', label: 'Research, acquisitie en commerciële opvolging' },
  { id: 'marketing', label: 'Marketing en social media' },
  { id: 'tech', label: 'Website, CRM en automatiseringen' },
  { id: 'internationaal', label: 'Internationale acquisitie' },
  { id: 'account', label: 'Accountmanagement en administratie' },
  { id: 'product', label: 'Productresearch, demo’s en evenementen' },
  { id: 'educatie', label: 'Educatieve content & KNLTB PO-cursussen' },
  { id: 'overleg', label: 'Overleg, planning en rapportages' },
];

const DEFAULT_ALLOCATION = {
  40: { acquisitie: 10, marketing: 8, tech: 10, internationaal: 3, account: 3, product: 2, educatie: 0, overleg: 4 },
  50: { acquisitie: 14, marketing: 10, tech: 10, internationaal: 5, account: 4, product: 2, educatie: 0, overleg: 5 },
  60: { acquisitie: 18, marketing: 12, tech: 10, internationaal: 6, account: 4, product: 3, educatie: 2, overleg: 5 },
  70: { acquisitie: 21, marketing: 14, tech: 11, internationaal: 7, account: 5, product: 4, educatie: 3, overleg: 5 },
  80: { acquisitie: 24, marketing: 16, tech: 12, internationaal: 8, account: 5, product: 5, educatie: 4, overleg: 6 },
};

const PHASES = [
  {
    title: 'Fase 1 — Commerciële fundering',
    period: 'December – januari',
    items: [
      'Positionering van beide websites',
      'Gratis kennismakingsaccounts',
      'CRM en centrale database',
      'WhatsApp- en e-mailautomatiseringen',
      'Stripe en webshopintegratie',
      'Commerciële voorbereiding',
    ],
  },
  {
    title: 'Fase 2 — Activeren en optimaliseren',
    period: 'Februari – maart',
    items: [
      'Actieve leadgeneratie',
      'Marketing en social media',
      'Commerciële opvolging',
      'Nederlandse en internationale acquisitie',
      'Optimalisatie op basis van resultaten',
    ],
  },
  {
    title: 'Fase 3 — Groeien en uitbreiden',
    period: 'April – juni',
    items: [
      'Meer actieve acquisitie',
      'Internationale commerciële kansen',
      'Accountmanagement',
      'Educatieve content en PO-materiaal',
      'Nieuwe producten en initiatieven',
    ],
  },
];

const BAR_COLORS = [
  'bg-tof-indigo',
  'bg-[#2A1F5C]',
  'bg-[#3D2F7A]',
  'bg-tof-yellow',
  'bg-[#C8D42A]',
  'bg-[#43A66C]',
  'bg-[#2E8B57]',
  'bg-[#6B7280]',
];

function weekFromMonth(monthHours) {
  return (monthHours * 12) / 52;
}

function formatNum(n, digits = 1) {
  const rounded = Math.round(n * 10 ** digits) / 10 ** digits;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(digits).replace('.', ',');
}

function cloneAlloc(hours) {
  return { ...DEFAULT_ALLOCATION[hours] };
}

export function StructuralSupportSlide() {
  const [scenario, setScenario] = useState(60);
  const [alloc, setAlloc] = useState(() => cloneAlloc(60));
  const [phasesOpen, setPhasesOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);

  useEffect(() => {
    setAlloc(cloneAlloc(scenario));
  }, [scenario]);

  const scenarioMeta = SCENARIOS.find((s) => s.hours === scenario) || SCENARIOS[2];

  const planned = useMemo(
    () => WORK_KEYS.reduce((sum, w) => sum + (Number(alloc[w.id]) || 0), 0),
    [alloc]
  );
  const remaining = scenario - planned;
  const week = weekFromMonth(scenario);
  const perDay = week / 5;
  const workdays = week / 8;
  const fte = (week / 40) * 100;
  const maxBar = Math.max(...WORK_KEYS.map((w) => Number(alloc[w.id]) || 0), 1);

  const setHours = (id, value) => {
    const n = value === '' ? 0 : Math.max(0, Math.min(80, Number(value) || 0));
    setAlloc((prev) => ({ ...prev, [id]: n }));
  };

  const resetAlloc = () => setAlloc(cloneAlloc(scenario));

  return (
    <SlideFrame theme="light">
      <SlidePad className="relative overflow-hidden">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>12 · Structurele samenwerking</Eyebrow>
            <Title className="mt-1 !text-[2.2rem] lg:!text-[2.5rem]">
              Van ondersteuning naar groei
            </Title>
          </div>
          <Badge tone="indicatief">Voorbeeld · geen afspraak</Badge>
        </div>
        <p className="mt-2 max-w-4xl text-base text-tof-indigo/75">
          Afhankelijk van gewenste snelheid en ambities: verschillende niveaus van structurele
          ondersteuning door Matthijs. Capaciteit wordt flexibel ingezet op basis van prioriteiten
          en ontwikkelingsfase.
        </p>

        <div className="mt-3 grid flex-1 grid-cols-[1.05fr_0.95fr] gap-4 overflow-hidden">
          {/* Left */}
          <div className="flex min-h-0 flex-col gap-3 overflow-auto pr-1">
            <div className="flex flex-wrap gap-1.5">
              {SCENARIOS.map((s) => (
                <button
                  key={s.hours}
                  type="button"
                  onClick={() => setScenario(s.hours)}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    scenario === s.hours
                      ? 'bg-tof-indigo text-tof-yellow'
                      : 'bg-white text-tof-indigo hover:bg-tof-indigo/10'
                  }`}
                >
                  {s.hours}u / maand
                </button>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {[
                [`${scenario}`, 'uur / maand'],
                [formatNum(week), 'uur / week'],
                [formatNum(perDay), 'uur / werkdag'],
                [formatNum(workdays), 'werkdagen / week'],
                [`${formatNum(fte, 0)}%`, 'van fulltime'],
              ].map(([v, l]) => (
                <div key={l} className="bg-tof-indigo px-2.5 py-2 text-white">
                  <p className="font-heading text-2xl font-semibold text-tof-yellow">{v}</p>
                  <p className="text-[10px] leading-snug text-white/60">{l}</p>
                </div>
              ))}
            </div>

            <div className="flex-1 bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-tof-indigo/45">
                  Indicatieve maandelijkse urenverdeling
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      remaining === 0
                        ? 'bg-[#43A66C]/15 text-[#2E8B57]'
                        : remaining > 0
                          ? 'bg-tof-yellow text-tof-indigo'
                          : 'bg-[#C44B4B]/15 text-[#C44B4B]'
                    }`}
                  >
                    {remaining === 0
                      ? 'Exact ingepland'
                      : remaining > 0
                        ? `${formatNum(remaining, 0)}u beschikbaar`
                        : `${formatNum(Math.abs(remaining), 0)}u boven capaciteit`}
                  </span>
                  <button
                    type="button"
                    onClick={resetAlloc}
                    className="rounded-full border border-tof-indigo/15 px-2.5 py-1 text-xs font-semibold text-tof-indigo"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-2 space-y-1.5">
                {WORK_KEYS.map((w, i) => {
                  const h = Number(alloc[w.id]) || 0;
                  const pct = (h / maxBar) * 100;
                  return (
                    <div key={w.id} className="grid grid-cols-[1fr_auto] items-center gap-2">
                      <div>
                        <div className="mb-0.5 flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-tof-indigo/80">{w.label}</p>
                        </div>
                        <div className="h-2.5 w-full bg-[#F3F3F5]">
                          <div
                            className={`h-full transition-all ${BAR_COLORS[i % BAR_COLORS.length]}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <label className="flex items-center gap-1">
                        <input
                          type="number"
                          min="0"
                          max="80"
                          step="1"
                          value={h}
                          onChange={(e) => setHours(w.id, e.target.value)}
                          onKeyDown={(e) => e.stopPropagation()}
                          className="w-12 rounded border border-tof-indigo/15 bg-[#F3F3F5] px-1.5 py-1 text-right text-sm font-semibold text-tof-indigo outline-none"
                        />
                        <span className="text-[10px] text-tof-indigo/45">u</span>
                      </label>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-right text-xs font-semibold text-tof-indigo">
                Ingepland: {formatNum(planned, 0)} / {scenario} uur per maand
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex min-h-0 flex-col gap-3 overflow-auto">
            <div className="flex flex-1 flex-col bg-tof-indigo p-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-tof-yellow">
                Wat kunnen we verwachten?
              </p>
              <p className="mt-1 font-heading text-2xl font-semibold text-tof-yellow">
                {scenario} uur — {scenarioMeta.label}
              </p>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm leading-snug text-white/85">
                {scenarioMeta.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-yellow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-white/15 pt-3 text-sm font-semibold leading-snug text-tof-yellow">
                Focus: {scenarioMeta.focus}
              </p>
              <p className="mt-2 text-xs text-white/45">
                Inhoudelijke verantwoordelijkheid voor KNLTB PO-cursussen blijft bij de inhoudelijk
                verantwoordelijken; Matthijs kan ondersteunen bij digitale ontwikkeling en
                contentproductie.
              </p>
            </div>

            <div className="bg-white p-3">
              <button
                type="button"
                onClick={() => setPracticeOpen((v) => !v)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="font-heading text-base font-semibold text-tof-indigo">
                  Samenwerking in de praktijk
                </span>
                <span className="text-xs font-semibold text-tof-indigo/50">
                  {practiceOpen ? 'Verberg' : 'Toon'}
                </span>
              </button>
              {practiceOpen ? (
                <ul className="mt-2 space-y-1 text-sm text-tof-indigo/75">
                  {[
                    'Een vaste maandelijkse capaciteit',
                    'Gezamenlijk bepalen van commerciële prioriteiten',
                    'Proactieve uitvoering',
                    'Wekelijks overleg en concrete actiepunten',
                    'Transparant inzicht in uitgevoerde werkzaamheden',
                    'Maandelijkse evaluatie van voortgang en resultaten',
                    'Flexibele inzet afhankelijk van actuele behoeften',
                  ].map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tof-yellow" />
                      {i}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>

        {/* Phases compact */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setPhasesOpen((v) => !v)}
            className="flex w-full items-center justify-between bg-tof-yellow px-4 py-2.5 text-left"
          >
            <span className="font-heading text-base font-semibold text-tof-indigo">
              Van bouwen naar groeien · drie fases
            </span>
            <span className="text-xs font-semibold text-tof-indigo/60">
              {phasesOpen ? 'Verberg' : 'Toon fases'}
            </span>
          </button>
          {phasesOpen ? (
            <div className="grid grid-cols-3 gap-2 bg-white p-3">
              {PHASES.map((p) => (
                <div key={p.title} className="bg-[#F3F3F5] p-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-tof-indigo/45">
                    {p.period}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-tof-indigo">{p.title}</p>
                  <ul className="mt-2 space-y-1 text-xs text-tof-indigo/70">
                    {p.items.map((i) => (
                      <li key={i}>· {i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 bg-white px-3 py-2">
              {PHASES.map((p) => (
                <div key={p.title} className="text-center">
                  <p className="text-xs font-semibold text-tof-indigo">{p.period}</p>
                  <p className="text-[11px] text-tof-indigo/55">{p.title.replace(/^Fase \d+ — /, '')}</p>
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-tof-indigo/55">
            Eenmalige fundering kan binnen de maandelijkse capaciteit — dan tijdelijk minder ruimte
            voor structureel commercieel werk. Daarna verschuift capaciteit naar groei. We bouwen
            systemen om TOF sneller en efficiënter te laten groeien.
          </p>
        </div>

        <div className="mt-2 border-t border-tof-indigo/10 pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-tof-indigo/45">
            Bespreekvraag
          </p>
          <p className="mt-0.5 font-heading text-lg font-semibold text-tof-indigo">
            Welke capaciteit past bij de ambities die we voor TOF hebben in 2027?
          </p>
          <p className="text-sm text-tof-indigo/65">
            Huidige activiteiten ondersteunen, of structureel investeren in actieve commerciële
            groei?
          </p>
        </div>
      </SlidePad>
    </SlideFrame>
  );
}
