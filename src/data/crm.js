/** TOF Sports interne CRM — lokale data tot Supabase is aangesloten */

export const CRM_STORAGE_KEY = 'tof-crm-v1';
export const CRM_TEAM_KEY = 'tof-crm-team';

export const TEAM = [
  { id: 'remco', name: 'Remco' },
  { id: 'stefan', name: 'Stefan' },
  { id: 'matthijs', name: 'Matthijs' },
];

export const USER_STATUSES = [
  {
    id: 'nieuw_geen_contact',
    label: 'Nieuw — nog geen contact',
    tone: 'yellow',
  },
  {
    id: 'proefperiode',
    label: 'Proefperiode',
    tone: 'blue',
  },
  {
    id: 'email_wacht',
    label: 'E-mail verzonden — wacht op reactie',
    tone: 'orange',
  },
  {
    id: 'follow_up',
    label: 'Follow-up gepland',
    tone: 'indigo',
  },
  {
    id: 'in_gesprek',
    label: 'In gesprek',
    tone: 'indigo',
  },
  {
    id: 'klant',
    label: 'Klant',
    tone: 'green',
  },
  {
    id: 'geen_interesse',
    label: 'Geen interesse',
    tone: 'muted',
  },
];

export const USER_TYPES = [
  { id: 'coach', label: 'Coach' },
  { id: 'club', label: 'Club / academie' },
  { id: 'federatie', label: 'Federatie' },
  { id: 'overig', label: 'Overig' },
];

export const statusById = (id) => USER_STATUSES.find((s) => s.id === id) || USER_STATUSES[0];

const toLocalIso = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const todayIso = () => toLocalIso();

const addDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toLocalIso(d);
};

export const createSeedCrm = () => {
  const today = todayIso();
  return {
    users: [
      {
        id: 'u-001',
        naam: 'Lisa de Vries',
        email: 'lisa@voorbeeldtennis.nl',
        telefoon: '06 1111 2222',
        organisatie: 'TC Voorbeeld',
        type: 'club',
        status: 'nieuw_geen_contact',
        eigenaar: 'remco',
        trialEndsAt: null,
        lastEmailSubject: '',
        waitingDays: 0,
        notities: 'Aangemeld via het interesseformulier.',
        aangemaaktOp: today,
        nieuw: true,
      },
      {
        id: 'u-002',
        naam: 'Mark Jansen',
        email: 'mark@padelacademie.nl',
        telefoon: '',
        organisatie: 'Padel Academie West',
        type: 'club',
        status: 'proefperiode',
        eigenaar: 'stefan',
        trialEndsAt: addDays(9),
        lastEmailSubject: 'Welkom bij de TOF proefperiode',
        waitingDays: 0,
        notities: 'Proefaccount geactiveerd. Check-in plannen.',
        aangemaaktOp: addDays(-5),
        nieuw: false,
      },
      {
        id: 'u-003',
        naam: 'Sofia Rahman',
        email: 'sofia@coachmail.nl',
        telefoon: '06 3333 4444',
        organisatie: '',
        type: 'coach',
        status: 'email_wacht',
        eigenaar: 'matthijs',
        trialEndsAt: null,
        lastEmailSubject: 'TOF Coach licentie — vervolg',
        waitingDays: 3,
        notities: 'Brochure en prijsinformatie gemaild.',
        aangemaaktOp: addDays(-4),
        nieuw: false,
      },
      {
        id: 'u-004',
        naam: 'Jan Bakker',
        email: 'jan@knltb-club.nl',
        telefoon: '',
        organisatie: 'LTC De Baan',
        type: 'club',
        status: 'follow_up',
        eigenaar: 'remco',
        trialEndsAt: null,
        lastEmailSubject: '',
        waitingDays: 0,
        notities: 'Terugbellen na interne clubvergadering.',
        aangemaaktOp: addDays(-12),
        nieuw: false,
      },
      {
        id: 'u-005',
        naam: 'Ana Costa',
        email: 'ana@federacao.pt',
        telefoon: '',
        organisatie: 'Regionale tennisbond',
        type: 'federatie',
        status: 'in_gesprek',
        eigenaar: 'matthijs',
        trialEndsAt: null,
        lastEmailSubject: 'Strategisch partnerschap TOF Federation',
        waitingDays: 1,
        notities: 'Eerste kennismaking gehad. Voorstel volgt.',
        aangemaaktOp: addDays(-20),
        nieuw: false,
      },
      {
        id: 'u-006',
        naam: 'Pieter Smit',
        email: 'pieter@tenniscoach.nl',
        telefoon: '06 5555 6666',
        organisatie: '',
        type: 'coach',
        status: 'nieuw_geen_contact',
        eigenaar: 'stefan',
        trialEndsAt: null,
        lastEmailSubject: '',
        waitingDays: 0,
        notities: 'Nieuwe aanmelding via /coaches.',
        aangemaaktOp: today,
        nieuw: true,
      },
    ],
    tasks: [
      {
        id: 't-001',
        titel: 'Lisa de Vries bellen — eerste contact',
        datum: today,
        eigenaar: 'remco',
        userId: 'u-001',
        klaar: false,
      },
      {
        id: 't-002',
        titel: 'Check-in proefperiode Mark Jansen',
        datum: today,
        eigenaar: 'stefan',
        userId: 'u-002',
        klaar: false,
      },
      {
        id: 't-003',
        titel: 'Follow-up e-mail Sofia Rahman',
        datum: today,
        eigenaar: 'matthijs',
        userId: 'u-003',
        klaar: false,
      },
      {
        id: 't-004',
        titel: 'Pieter Smit welkomstmail sturen',
        datum: today,
        eigenaar: 'stefan',
        userId: 'u-006',
        klaar: false,
      },
      {
        id: 't-005',
        titel: 'Voorstel Ana Costa afronden',
        datum: addDays(1),
        eigenaar: 'matthijs',
        userId: 'u-005',
        klaar: false,
      },
    ],
    reminders: [
      {
        id: 'r-001',
        titel: 'Terugbellen Jan Bakker na clubvergadering',
        datum: today,
        eigenaar: 'remco',
        userId: 'u-004',
      },
      {
        id: 'r-002',
        titel: 'Proefperiode Mark Jansen loopt over 9 dagen af',
        datum: today,
        eigenaar: 'stefan',
        userId: 'u-002',
      },
      {
        id: 'r-003',
        titel: 'Wacht op reactie Sofia (3 dagen)',
        datum: today,
        eigenaar: 'matthijs',
        userId: 'u-003',
      },
    ],
    invoices: createSeedInvoices(),
  };
};

export const INVOICE_STATUSES = [
  { id: 'openstaand', label: 'Openstaand' },
  { id: 'betaald', label: 'Betaald' },
];

export const INVOICE_VAT_MODES = [
  { id: 'nl', label: '21% Nederlandse btw' },
  { id: 'verlegd', label: '0% btw verlegd (internationaal)' },
];

export const invoiceTotals = (invoice) => {
  const lines = invoice?.regels || invoice?.lines || [];
  const reverseCharged = invoice?.btwModus === 'verlegd';
  const subtotaal = lines.reduce((sum, line) => sum + Number(line.aantal || 0) * Number(line.prijs || 0), 0);
  const btw = reverseCharged
    ? 0
    : lines.reduce(
        (sum, line) => sum + Number(line.aantal || 0) * Number(line.prijs || 0) * (Number(line.btw || 0) / 100),
        0,
      );
  return { subtotaal, btw, totaal: subtotaal + btw };
};

export const nextInvoiceNumber = (invoices = []) => {
  const year = new Date().getFullYear();
  const prefix = `TOF-${year}-`;
  const max = invoices.reduce((highest, invoice) => {
    const match = String(invoice.factuurnummer || '').match(new RegExp(`^TOF-${year}-(\\d+)$`));
    if (!match) return highest;
    return Math.max(highest, Number(match[1]));
  }, 0);
  return `${prefix}${String(max + 1).padStart(3, '0')}`;
};

export const createSeedInvoices = () => {
  const today = todayIso();
  return [
    {
      id: 'inv-001',
      factuurnummer: 'TOF-2026-001',
      factuurdatum: '2026-12-10',
      vervaldatum: '2026-12-24',
      klantnummer: 'EEMSLAG',
      tav: 'Janneke Janssen',
      adres: 'Bunschoter Veenkamp 103',
      postcodePlaats: '3751 JD Bunschoten-Spakenburg',
      land: 'Nederland',
      btwNummer: '',
      btwModus: 'nl',
      status: 'openstaand',
      regels: [
        {
          productId: 'custom',
          omschrijving: 'TOF Compleet — Padel (t/m 50 jeugdspelers)',
          aantal: 1,
          prijs: 595,
          btw: 21,
        },
      ],
      aangemaaktOp: '2026-12-10',
    },
    {
      id: 'inv-002',
      factuurnummer: 'TOF-2026-002',
      factuurdatum: today,
      vervaldatum: addDays(14),
      klantnummer: 'BERLIN-PADEL',
      tav: 'Padel Club Berlin',
      adres: 'Sportstrasse 12',
      postcodePlaats: '10115 Berlin',
      land: 'Duitsland',
      btwNummer: 'DE123456789',
      btwModus: 'verlegd',
      status: 'betaald',
      regels: [
        {
          productId: 'coach',
          omschrijving: 'TOF Coach — jaarabonnement',
          aantal: 1,
          prijs: 120,
          btw: 0,
        },
      ],
      aangemaaktOp: today,
    },
  ];
};

export const TOF_COMPANY = {
  name: 'TOF Sports',
  address: 'M. van Nispenstraat 16',
  postcode: '3201 KC',
  city: 'Spijkenisse',
  phone: '+31 6 13 25 25 59',
  email: 'info@tofsports.nl',
  kvk: '70507929',
  btw: 'NL858349954B01',
  iban: 'NL56 KNAB 0257 0294 00',
};

export const INVOICE_PRODUCTS = [
  { id: 'coach', naam: 'TOF Coach — jaarabonnement', prijs: 120, btw: 21 },
  { id: 'club', naam: 'TOF Club — organisatielicentie', prijs: 0, btw: 21 },
  { id: 'federatie', naam: 'TOF Federation — strategisch partnerschap', prijs: 0, btw: 21 },
  { id: 'workshop', naam: 'Implementatieworkshop', prijs: 750, btw: 21 },
  { id: 'custom', naam: 'Overig / handmatig', prijs: 0, btw: 21 },
];
