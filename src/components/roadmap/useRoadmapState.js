'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'tof-roadmap-2027-v4';

export const OWNERS = [
  'Remco',
  'Stefan',
  'Matthijs',
  'Gezamenlijk',
  'Externe partij',
  'Nog te bepalen',
];

export const WORK_AREAS = [
  {
    id: 'strategie',
    label: 'Strategie & bedrijfsontwikkeling',
    hours: '1–2',
    items: [
      'Commerciële strategie',
      'Jaarplanning',
      'Product- en prijsstrategie',
      'Nieuwe verdienmodellen',
      'Marktontwikkeling',
      'Prioriteiten bepalen',
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & communicatie',
    hours: '3–5',
    items: [
      'Social media',
      'Contentplanning',
      'Nieuwsbrieven',
      'Marketingcampagnes',
      'SEO en online zichtbaarheid',
      'Video’s en productcommunicatie',
    ],
  },
  {
    id: 'sales',
    label: 'Sales & acquisitie',
    hours: '5–8',
    items: [
      'Research naar trainers, clubs en academies',
      'Contactpersonen identificeren',
      'Nieuwe klanten benaderen',
      'Commerciële opvolging',
      'Demonstraties',
      'Offertes en onderhandelingen',
    ],
  },
  {
    id: 'internationaal',
    label: 'Internationale uitbreiding',
    hours: '2–4',
    items: [
      'Internationale markten onderzoeken',
      'Afstemming met Ruben',
      'Buitenlandse bonden en academies benaderen',
      'Internationale licentiemogelijkheden',
      'Partnerships en commerciële opvolging',
    ],
  },
  {
    id: 'knltb',
    label: 'KNLTB & partnermanagement',
    hours: '1–3',
    items: [
      'Afstemming met de KNLTB',
      'Gezamenlijke activiteiten voorbereiden',
      'Afspraken en verplichtingen bewaken',
      'Commerciële mogelijkheden benutten',
      'Campagnes en communicatie afstemmen',
      'Partnerrelaties onderhouden',
    ],
  },
  {
    id: 'product',
    label: 'Productontwikkeling & merchandise',
    hours: '2–4',
    items: [
      'Nieuwe TOF-formats ontwikkelen',
      'Doorontwikkeling van de TOF Matrix',
      'Nieuwe producten onderzoeken',
      'Merchandise ontwikkelen',
      'Diploma’s en andere initiatieven',
      'Samples en prijsberekeningen',
    ],
  },
  {
    id: 'project',
    label: 'Projectmanagement & externe partijen',
    hours: '1–3',
    items: [
      'Sander aansturen voor grafische werkzaamheden',
      'Afstemming met Ruben',
      'Externe partijen briefen',
      'Deadlines bewaken',
      'Feedback verwerken',
      'Projecten en afspraken opvolgen',
    ],
  },
  {
    id: 'evenementen',
    label: 'Evenementen, opleidingen & demo’s',
    hours: '2–5',
    items: [
      'PO-bijeenkomsten voorbereiden',
      'Workshops organiseren',
      'Demonstraties verzorgen',
      'TOF-evenementen plannen',
      'Aanwezigheid bij toernooien en beurzen',
      'Materialen voorbereiden',
      'Deelnemers en geïnteresseerden opvolgen',
    ],
  },
  {
    id: 'technologie',
    label: 'Technologie & automatisering',
    hours: '1–3',
    items: [
      'TOFSports.nl en TOFSports.com beheren',
      'CRM onderhouden',
      'WhatsApp- en e-mailautomatiseringen optimaliseren',
      'Webshop en Stripe beheren',
      'Technische ondersteuning',
      'Digitale klantreis verbeteren',
    ],
  },
  {
    id: 'account',
    label: 'Accountmanagement & klantenservice',
    hours: '2–4',
    items: [
      'Nieuwe klanten onboarden',
      'Klantvragen beantwoorden',
      'Feedback verzamelen',
      'Klantrelaties onderhouden',
      'Aanvullende producten verkopen',
      'Abonnementen en licenties verlengen',
    ],
  },
  {
    id: 'admin',
    label: 'Administratie & financiën',
    hours: '1–2',
    items: [
      'Offertes en facturatie',
      'Betalingen opvolgen',
      'Softwarekosten beheren',
      'Leveranciersadministratie',
      'Omzetrapportages',
      'Administratie voor de boekhouder',
    ],
  },
  {
    id: 'logistiek',
    label: 'Logistiek & inkoop',
    hours: '1–2',
    items: [
      'Leveranciers vergelijken',
      'Producten en merchandise inkopen',
      'Voorraadbeheer',
      'Kwaliteitscontrole',
      'Bestellingen verwerken',
      'Verzendingen en retouren',
    ],
  },
];

export const DISCUSSION_POINTS = [
  { id: 'c1', label: 'Akkoord op Must / Important / Nice-fasering' },
  { id: 'c2', label: 'Besluit over gratis kennismakingsaanbod' },
  { id: 'c3', label: 'Besluit Manychat + Resend (ja/nee + owner)' },
  { id: 'c4', label: 'CRM-richting gekozen (tool of eigen bouw)' },
  { id: 'c5', label: 'Owners vastgelegd voor kernwerkzaamheden' },
  { id: 'c6', label: 'Eerste acties voor december afgesproken' },
  { id: 'c7', label: 'Capaciteit & eigenaarschap besproken' },
];

export const NEEDED_CAPACITY_RANGE = '22–45';
export const CAPACITY_TARGET_MIN = 22;
export const CAPACITY_TARGET_MAX = 45;
export const DEFAULT_CAPACITY_TARGET = 34;

const defaultCapacityPeople = () => ({
  remco: '',
  stefan: '',
  matthijs: '',
  external: '',
});

const defaultOwnershipRow = () => ({
  lead: 'Nog te bepalen',
  support: 'Nog te bepalen',
  hours: '',
  action: '',
});

const defaultOwnership = () =>
  Object.fromEntries(WORK_AREAS.map((a) => [a.id, defaultOwnershipRow()]));

const defaultState = () => ({
  checklist: Object.fromEntries(DISCUSSION_POINTS.map((p) => [p.id, false])),
  /** @deprecated kept for export backward-compat; prefer ownership.lead */
  owners: Object.fromEntries(WORK_AREAS.map((a) => [a.id, 'Nog te bepalen'])),
  ownership: defaultOwnership(),
  notes: {},
  globalNotes: '',
  capacityScenarioHours: 17,
  capacityTargetHours: DEFAULT_CAPACITY_TARGET,
  capacityPeople: defaultCapacityPeople(),
  updatedAt: null,
});

function loadState() {
  if (typeof window === 'undefined') return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const ownership = defaultOwnership();
    if (parsed.ownership) {
      for (const a of WORK_AREAS) {
        ownership[a.id] = { ...defaultOwnershipRow(), ...(parsed.ownership[a.id] || {}) };
      }
    }
    const owners = Object.fromEntries(
      WORK_AREAS.map((a) => [
        a.id,
        ownership[a.id]?.lead || parsed.owners?.[a.id] || 'Nog te bepalen',
      ])
    );
    return {
      ...defaultState(),
      ...parsed,
      checklist: { ...defaultState().checklist, ...parsed.checklist },
      owners,
      ownership,
      notes: parsed.notes || {},
      capacityPeople: { ...defaultCapacityPeople(), ...(parsed.capacityPeople || {}) },
      capacityScenarioHours:
        typeof parsed.capacityScenarioHours === 'number'
          ? parsed.capacityScenarioHours
          : defaultState().capacityScenarioHours,
      capacityTargetHours:
        typeof parsed.capacityTargetHours === 'number'
          ? Math.max(
              CAPACITY_TARGET_MIN,
              Math.min(CAPACITY_TARGET_MAX, parsed.capacityTargetHours)
            )
          : DEFAULT_CAPACITY_TARGET,
    };
  } catch {
    return defaultState();
  }
}

const RoadmapStateContext = createContext(null);

export function RoadmapStateProvider({ children }) {
  const [state, setState] = useState(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  }, [state, hydrated]);

  const toggleCheck = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] },
    }));
  }, []);

  const setOwner = useCallback((areaId, owner) => {
    setState((prev) => ({
      ...prev,
      owners: { ...prev.owners, [areaId]: owner },
      ownership: {
        ...prev.ownership,
        [areaId]: { ...prev.ownership[areaId], lead: owner },
      },
    }));
  }, []);

  const setOwnershipField = useCallback((areaId, field, value) => {
    setState((prev) => {
      const row = { ...(prev.ownership[areaId] || defaultOwnershipRow()), [field]: value };
      return {
        ...prev,
        ownership: { ...prev.ownership, [areaId]: row },
        owners:
          field === 'lead' ? { ...prev.owners, [areaId]: value } : prev.owners,
      };
    });
  }, []);

  const setNote = useCallback((slideId, value) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [slideId]: value },
    }));
  }, []);

  const setGlobalNotes = useCallback((value) => {
    setState((prev) => ({ ...prev, globalNotes: value }));
  }, []);

  const setCapacityScenarioHours = useCallback((hours) => {
    setState((prev) => ({
      ...prev,
      capacityScenarioHours: Math.max(4, Math.min(40, Number(hours) || 0)),
    }));
  }, []);

  const setCapacityTargetHours = useCallback((hours) => {
    setState((prev) => ({
      ...prev,
      capacityTargetHours: Math.max(
        CAPACITY_TARGET_MIN,
        Math.min(CAPACITY_TARGET_MAX, Number(hours) || CAPACITY_TARGET_MIN)
      ),
    }));
  }, []);

  const setCapacityPerson = useCallback((key, value) => {
    setState((prev) => ({
      ...prev,
      capacityPeople: { ...prev.capacityPeople, [key]: value },
    }));
  }, []);

  const resetState = useCallback(() => {
    const fresh = defaultState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const exportDecisions = useCallback(() => {
    const people = state.capacityPeople;
    const parseH = (v) => {
      const n = Number.parseFloat(String(v).replace(',', '.'));
      return Number.isFinite(n) ? n : 0;
    };
    const available =
      parseH(people.remco) +
      parseH(people.stefan) +
      parseH(people.matthijs) +
      parseH(people.external);

    const payload = {
      titel: 'TOF Commercial Roadmap 2027 — beslissingen & notities',
      geexporteerd: new Date().toISOString(),
      checklist: DISCUSSION_POINTS.map((p) => ({
        punt: p.label,
        afgevinkt: Boolean(state.checklist[p.id]),
      })),
      eigenaarschap: WORK_AREAS.map((a) => ({
        werkgebied: a.label,
        hoofdverantwoordelijke: state.ownership[a.id]?.lead || 'Nog te bepalen',
        ondersteuning: state.ownership[a.id]?.support || 'Nog te bepalen',
        urenPerWeek: state.ownership[a.id]?.hours || '',
        eerstvolgendeActie: state.ownership[a.id]?.action || '',
      })),
      capaciteitScenarioUren: state.capacityScenarioHours,
      capaciteitPersonen: {
        remco: people.remco,
        stefan: people.stefan,
        matthijs: people.matthijs,
        extern: people.external,
        beschikbaarTotaal: available,
        gewensteCapaciteit: state.capacityTargetHours,
      },
      notitiesPerSlide: state.notes,
      globaleNotities: state.globalNotes,
    };

    const textLines = [
      'TOF COMMERCIAL ROADMAP 2027 — OVERZICHT BESLISSINGEN',
      `Geëxporteerd: ${new Date().toLocaleString('nl-NL')}`,
      '',
      '=== AFRONDING ===',
      ...payload.checklist.map((c) => `${c.afgevinkt ? '[x]' : '[ ]'} ${c.punt}`),
      '',
      '=== EIGENAARSCHAP ===',
      ...payload.eigenaarschap.map(
        (v) =>
          `${v.werkgebied}: lead=${v.hoofdverantwoordelijke}; support=${v.ondersteuning}; uren=${v.urenPerWeek || '—'}; actie=${v.eerstvolgendeActie || '—'}`
      ),
      '',
      '=== CAPACITEIT (uur/week) ===',
      `Remco: ${people.remco || '—'}`,
      `Stefan: ${people.stefan || '—'}`,
      `Matthijs: ${people.matthijs || '—'}`,
      `Extern: ${people.external || '—'}`,
      `Beschikbaar totaal: ${available} uur/week`,
      `Gewenst: ${state.capacityTargetHours} uur/week (${NEEDED_CAPACITY_RANGE})`,
      '',
      '=== NOTITIES ===',
      ...Object.entries(state.notes).map(([k, v]) => `#${k}: ${v || '(leeg)'}`),
    ];

    const stamp = new Date().toISOString().slice(0, 10);
    const download = (content, filename, type) => {
      const blob = new Blob([content], { type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    };

    download(textLines.join('\n'), `tof-roadmap-2027-${stamp}.txt`, 'text/plain;charset=utf-8');
    download(JSON.stringify(payload, null, 2), `tof-roadmap-2027-${stamp}.json`, 'application/json');
  }, [state]);

  const value = useMemo(
    () => ({
      state,
      hydrated,
      toggleCheck,
      setOwner,
      setOwnershipField,
      setNote,
      setGlobalNotes,
      setCapacityScenarioHours,
      setCapacityTargetHours,
      setCapacityPerson,
      resetState,
      exportDecisions,
    }),
    [
      state,
      hydrated,
      toggleCheck,
      setOwner,
      setOwnershipField,
      setNote,
      setGlobalNotes,
      setCapacityScenarioHours,
      setCapacityTargetHours,
      setCapacityPerson,
      resetState,
      exportDecisions,
    ]
  );

  return <RoadmapStateContext.Provider value={value}>{children}</RoadmapStateContext.Provider>;
}

export function useRoadmapState() {
  const ctx = useContext(RoadmapStateContext);
  if (!ctx) throw new Error('useRoadmapState must be used within RoadmapStateProvider');
  return ctx;
}
