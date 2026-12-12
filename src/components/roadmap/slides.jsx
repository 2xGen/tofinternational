'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Badge, Eyebrow, SlideFrame, SlidePad, Title } from './SlideShell';
import {
  CapacityOwnershipIntroSlide,
  FoundationSlide,
  StructuralOpsSlide,
} from './CapacityOwnershipSlide';
import { StructuralSupportSlide } from './StructuralSupportSlide';

/** Decorative TOF swirl / pie for selected slides */
function SwirlDecor({
  src = '/hero-pie.png',
  className = '',
  size = 520,
  opacity = 0.95,
}) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, opacity }}
      aria-hidden
    >
      <Image
        src={src}
        alt=""
        fill
        className="object-contain select-none"
        sizes={`${size}px`}
        quality={85}
      />
    </div>
  );
}

function Discuss({ children, dark = false }) {
  return (
    <div
      className={`mt-auto border-t pt-3 ${
        dark ? 'border-white/20' : 'border-tof-indigo/15'
      }`}
    >
      <p
        className={`text-sm font-semibold uppercase tracking-[0.16em] ${
          dark ? 'text-tof-yellow' : 'text-tof-indigo/45'
        }`}
      >
        Bespreekpunt
      </p>
      <p
        className={`mt-1 text-lg font-semibold leading-snug ${
          dark ? 'text-white' : 'text-tof-indigo'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function Body({ children, className = '', dark = false }) {
  return (
    <p
      className={`text-lg leading-relaxed ${
        dark ? 'text-white/80' : 'text-tof-indigo/80'
      } ${className}`}
    >
      {children}
    </p>
  );
}

function BulletList({ items, className = '', dark = false }) {
  return (
    <ul
      className={`space-y-2 text-base leading-snug ${
        dark ? 'text-white/85' : 'text-tof-indigo/80'
      } ${className}`}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span
            className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
              dark ? 'bg-tof-yellow' : 'bg-tof-yellow'
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, dark = false, className = '' }) {
  return (
    <h3
      className={`font-heading text-2xl font-semibold ${
        dark ? 'text-white' : 'text-tof-indigo'
      } ${className}`}
    >
      {children}
    </h3>
  );
}

/* ——— 01 Cover ——— */
function CoverSlide() {
  return (
    <SlideFrame theme="dark">
      <div className="absolute inset-y-0 right-0 w-[38%] bg-tof-yellow" aria-hidden />
      <SwirlDecor
        src="/hero-pie.png"
        size={640}
        className="-right-[6%] top-1/2 -translate-y-[48%] z-[1]"
      />
      <SlidePad className="relative z-10 justify-between">
        <div className="max-w-[56%]">
          <Eyebrow dark>TOF Sports · Intern</Eyebrow>
          <Title dark className="mt-5 max-w-4xl">
            Commercial Roadmap 2027
          </Title>
          <p className="mt-4 font-heading text-3xl font-semibold text-tof-yellow">
            Van pole position naar commerciële groei.
          </p>
          <div className="mt-8 space-y-4">
            <Body dark>
              Met de nieuwe samenwerking met de KNLTB liggen er ontzettend veel kansen voor TOF Sports.
              De volgende stap is het omzetten van deze kansen in concrete commerciële resultaten.
            </Body>
            <Body dark>
              Het doel van dit overleg is om gezamenlijk te bepalen welke werkzaamheden prioriteit
              hebben, wat we de komende maanden willen realiseren en hoe we de uitvoering organiseren.
            </Body>
          </div>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="text-lg font-semibold text-white">
            December 2026 — Voorbereiding op 2027
          </p>
          <p className="relative z-10 text-base font-semibold text-tof-indigo">
            Remco · Stefan · Matthijs · ±15 min
          </p>
        </div>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 02 Prioriteiten ——— */
function PrioritiesSlide() {
  const cols = [
    {
      title: 'Must have',
      period: 'December – januari',
      items: [
        'Gratis kennismakingsaccount of sample.',
        'Leadregistratie en centrale database.',
        'WhatsApp- en e-mailautomatisering.',
        'Duidelijk productaanbod en prijzen.',
        'Commerciële voorbereiding KNLTB-activiteiten.',
        'Websiteoptimalisatie gericht op conversie.',
      ],
    },
    {
      title: 'Important',
      period: 'Januari – maart',
      items: [
        'Structurele socialmediaplanning.',
        'Actieve acquisitie van trainers en verenigingen.',
        'Internationale new business.',
        'Accountmanagement en klantbehoud.',
        'YouTube-video’s en educatieve explainers.',
        'Commerciële rapportages.',
      ],
    },
    {
      title: 'Nice to have',
      period: 'Vanaf het tweede kwartaal',
      items: [
        'Digitale PO-cursussen.',
        'Meertalige videocontent.',
        'TOF-diploma’s en evenementen.',
        'Nieuwe sportmethodieken, zoals pickleball.',
        'Verdere automatisering en innovatie.',
      ],
    },
  ];

  const skins = [
    'bg-tof-indigo text-white',
    'bg-tof-yellow text-tof-indigo',
    'bg-white text-tof-indigo border border-tof-indigo/15',
  ];

  return (
    <SlideFrame theme="light">
      <SwirlDecor
        src="/hero-pie-04.png"
        size={300}
        opacity={0.2}
        className="-right-10 top-4"
      />
      <SlidePad className="relative z-10">
        <Eyebrow>02 · Prioriteiten</Eyebrow>
        <Title className="mt-2">Commerciële prioriteiten</Title>
        <Body className="mt-3 max-w-4xl">
          Niet alles hoeft tegelijkertijd. Door onderscheid te maken tussen noodzakelijke
          werkzaamheden, belangrijke groeiactiviteiten en toekomstige mogelijkheden kunnen we onze
          tijd en middelen gericht inzetten.
        </Body>
        <div className="mt-5 grid flex-1 grid-cols-3 gap-4">
          {cols.map((col, i) => (
            <article key={col.title} className={`flex flex-col p-5 ${skins[i]}`}>
              <SectionTitle dark={i === 0} className="!text-[1.75rem]">
                {col.title}
              </SectionTitle>
              <p
                className={`mt-1 text-sm font-semibold uppercase tracking-wider ${
                  i === 0 ? 'text-tof-yellow' : 'text-tof-indigo/55'
                }`}
              >
                {col.period}
              </p>
              <BulletList items={col.items} className="mt-4" dark={i === 0} />
            </article>
          ))}
        </div>
        <Discuss>Zijn dit de juiste prioriteiten of missen we belangrijke onderdelen?</Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 03 Leadgeneratie ——— */
function LeadSlide() {
  const steps = [
    'KNLTB / Social / Acquisitie',
    'Website',
    'Gratis kennismaking',
    'CRM',
    'Automatische opvolging',
    'Persoonlijk contact',
    'Klant',
  ];

  return (
    <SlideFrame theme="white">
      <div className="absolute inset-y-0 left-0 w-3 bg-tof-yellow" aria-hidden />
      <SwirlDecor
        src="/hero-pie-03.png"
        size={380}
        opacity={0.22}
        className="-right-16 -bottom-20"
      />
      <SlidePad className="relative z-10">
        <Eyebrow>03 · Leadgeneratie</Eyebrow>
        <Title className="mt-2">Gratis kennismaking en leadgeneratie</Title>
        <div className="mt-4 grid flex-1 grid-cols-2 gap-8">
          <div className="flex flex-col">
            <Body>
              Een potentiële klant die via de KNLTB, social media of een evenement op de website
              terechtkomt, is niet altijd direct klaar om een product aan te schaffen.
            </Body>
            <Body className="mt-3">
              Door een gratis kennismakingsmogelijkheid aan te bieden, kunnen we contactgegevens
              verzamelen, de toegevoegde waarde van TOF laten ervaren en geïnteresseerden structureel
              opvolgen.
            </Body>
            <SectionTitle className="mt-5">Mogelijke invulling</SectionTitle>
            <BulletList
              className="mt-2"
              items={[
                'Gratis kennismakingsaccount voor 14 dagen.',
                'Een selectie van oefeningen.',
                'Een digitaal voorbeeld van een TOF-format.',
                'Een introductie tot de TOF Matrix.',
                'Een korte demonstratie of introductiecursus.',
              ]}
            />
            <SectionTitle className="mt-5">Registratiegegevens</SectionTitle>
            <Body className="mt-2">
              Naam, e-mailadres, organisatie, functie, land, sportinteresse en optioneel
              WhatsApp-nummer, met afzonderlijke toestemming voor marketingcommunicatie.
            </Body>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-tof-indigo p-5 text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-tof-yellow">
                Visuele klantreis
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {steps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-full bg-tof-yellow px-3 py-1.5 text-sm font-semibold text-tof-indigo">
                      {step}
                    </span>
                    {i < steps.length - 1 ? (
                      <span className="text-white/40" aria-hidden>
                        →
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-1 flex-col bg-[#F3F3F5] p-5">
              <div className="flex items-center justify-between">
                <p className="font-heading text-2xl font-semibold text-tof-indigo">Ontdek TOF gratis</p>
                <Badge tone="concept">Mock-up</Badge>
              </div>
              <p className="mt-2 text-base text-tof-indigo/60">
                Ervaar zelf hoe TOF jouw jeugdprogramma naar een hoger niveau kan brengen.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {['Voornaam', 'Achternaam', 'E-mail', 'Organisatie', 'Functie', 'Land'].map((f) => (
                  <div
                    key={f}
                    className="rounded-lg border border-tof-indigo/10 bg-white px-3 py-2.5 text-sm text-tof-indigo/40"
                  >
                    {f}
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg border border-tof-indigo/10 bg-white px-3 py-2.5 text-sm text-tof-indigo/40">
                Sportinteresse · WhatsApp (optioneel)
              </div>
              <div className="mt-auto pt-4">
                <span className="inline-flex rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo">
                  Ontdek TOF gratis
                </span>
              </div>
            </div>
          </div>
        </div>
        <Discuss>
          Wat kunnen we gratis aanbieden dat voldoende waarde biedt en tegelijkertijd stimuleert om
          klant te worden?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 04 Automatisering ——— */
const JOURNEY = [
  {
    day: 'Dag 0',
    goal: 'Direct toegang geven',
    message:
      'Hoi Peter! Leuk dat je kennis wilt maken met TOF. Via deze link kun je direct gratis aan de slag.',
  },
  {
    day: 'Dag 2',
    goal: 'Activeren',
    message: 'Heb je al even kunnen kijken? Probeer deze oefening tijdens je volgende training!',
  },
  {
    day: 'Dag 5',
    goal: 'Toegevoegde waarde',
    message:
      'Wist je dat je met de TOF Matrix spelersontwikkeling inzichtelijk kunt maken? Bekijk deze korte video.',
  },
  {
    day: 'Dag 9',
    goal: 'Persoonlijk contact',
    message: 'Hoe bevalt TOF tot nu toe? Heb je vragen of wil je graag een demonstratie?',
  },
  {
    day: 'Dag 12',
    goal: 'Herinnering',
    message:
      'Je gratis kennismakingsperiode loopt bijna af. Bekijk hier de mogelijkheden om verder te gaan met TOF.',
  },
  {
    day: 'Dag 14',
    goal: 'Conversie',
    message:
      'Je gratis TOF-periode is afgelopen. Bedankt voor het uitproberen! Wil je verder met TOF of heb je nog vragen?',
  },
];

function AutomationSlide() {
  const [active, setActive] = useState(0);
  const item = JOURNEY[active];

  return (
    <SlideFrame theme="light">
      <SwirlDecor
        src="/hero-pie.png"
        size={360}
        opacity={0.18}
        className="-left-20 bottom-8"
      />
      <SlidePad className="relative z-10">
        <Eyebrow>04 · Automatisering</Eyebrow>
        <Title className="mt-2">WhatsApp- en e-mailautomatisering</Title>
        <Body className="mt-3 max-w-4xl">
          Een van de belangrijkste prioriteiten is het automatisch opvolgen van geïnteresseerde
          trainers en verenigingen. Hierdoor hoeven we niet iedere registratie handmatig te
          behandelen en voorkomen we dat potentiële klanten worden vergeten.
        </Body>
        <div className="mt-4 grid flex-1 grid-cols-2 gap-6">
          <div className="space-y-3">
            <article className="bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <SectionTitle>Manychat — voorkeursoplossing</SectionTitle>
                <Badge tone="indicatief">€39 / mnd</Badge>
              </div>
              <Body className="mt-2">
                WhatsApp als persoonlijk en laagdrempelig communicatiekanaal. Automatische berichten,
                interactieve antwoorden, herinneringen en overdracht naar persoonlijk contact.
              </Body>
            </article>
            <article className="bg-white p-5">
              <SectionTitle>Resend</SectionTitle>
              <Body className="mt-2">
                Voor registratiebevestigingen, accountactivatie, welkomstmails en overige
                geautomatiseerde e-mailcommunicatie. Integreert met de bestaande website.
              </Body>
            </article>
            <Body>
              Voorstel: e-mail voor formele en transactionele communicatie, WhatsApp als primair
              persoonlijk opvolgkanaal voor contacten die daarvoor toestemming hebben gegeven.
            </Body>
          </div>
          <div className="flex flex-col bg-tof-indigo p-5 text-white">
            <p className="text-sm font-semibold uppercase tracking-wider text-tof-yellow">
              Voorbeeld kennismakingsperiode · 14 dagen
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {JOURNEY.map((j, i) => (
                <button
                  key={j.day}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    i === active
                      ? 'bg-tof-yellow text-tof-indigo'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {j.day}
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-1 flex-col rounded-xl bg-white/10 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-tof-yellow">
                {item.day} · {item.goal}
              </p>
              <div className="mt-4 max-w-[92%] rounded-2xl rounded-tl-sm bg-[#E7F8D8] px-5 py-4 text-base leading-relaxed text-tof-indigo">
                {item.message}
              </div>
              <p className="mt-auto pt-4 text-sm text-white/50">
                Voorbeeldbericht · geen echte klantdata
              </p>
            </div>
          </div>
        </div>
        <Discuss>
          Gaan we Manychat en Resend inzetten, en wie is verantwoordelijk voor de inrichting?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 05 CRM ——— */
function CrmSlide() {
  const stages = [
    'Nieuwe lead',
    'Contact opgenomen',
    'Interesse',
    'Demo / trial',
    'Voorstel',
    'Klant',
    'Geen interesse',
  ];
  const fields = [
    'Naam & organisatie',
    'Functie & land',
    'Herkomst van de lead',
    'Productinteresse',
    'Laatste contactmoment',
    'Volgende actie',
    'Commerciële status',
    'Verantwoordelijke',
    'Communicatievoorkeuren',
  ];

  return (
    <SlideFrame theme="white">
      <div className="pointer-events-none absolute bottom-6 right-8 z-[1] hidden w-[200px] overflow-hidden rounded-2xl shadow-lg lg:block">
        <Image
          src="/platform/swirl.png"
          alt=""
          width={200}
          height={420}
          className="h-auto w-full object-cover object-top"
          quality={85}
        />
      </div>
      <SlidePad className="relative z-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>05 · CRM</Eyebrow>
            <Title className="mt-2">CRM en centrale klantendatabase</Title>
          </div>
          <Badge tone="concept">Concept · geen echte data</Badge>
        </div>
        <Body className="mt-3 max-w-4xl">
          Alle commerciële informatie hoort op één plek. Zonder centrale database verdwijnen
          contactmomenten in inboxen, telefoons en WhatsApp-gesprekken — en gaan kansen verloren.
        </Body>
        <div className="mt-5 flex flex-wrap gap-2">
          {stages.map((s, i) => (
            <span
              key={s}
              className={`rounded-full px-4 py-2 text-base font-semibold ${
                i === 0
                  ? 'bg-tof-yellow text-tof-indigo'
                  : i === stages.length - 1
                    ? 'bg-[#F3F3F5] text-tof-indigo/60'
                    : 'bg-tof-indigo text-tof-yellow'
              }`}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-5 grid flex-1 grid-cols-[1.15fr_0.85fr] gap-6 pr-0 lg:pr-[220px]">
          <div className="bg-[#F3F3F5] p-5">
            <SectionTitle>Belangrijkste functionaliteit</SectionTitle>
            <Body className="mt-3">
              Een eenvoudige pipeline maakt zichtbaar waar iedere potentiële klant staat en wie de
              volgende actie heeft. Iedere dag kunnen zien welke potentiële klanten opgevolgd moeten
              worden — zodat kansen niet verloren gaan.
            </Body>
          </div>
          <div className="border-2 border-tof-indigo p-5">
            <SectionTitle>Gegevens per contact</SectionTitle>
            <BulletList items={fields} className="mt-3" />
          </div>
        </div>
        <Discuss>
          Bouwen we een eenvoudige eigen CRM of kiezen we een bestaande tool? Wat is het minimum
          viable voor januari?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 06 Social & video ——— */
function MarketingSlide() {
  return (
    <SlideFrame theme="yellow">
      <SwirlDecor
        src="/hero-pie-02.png"
        size={420}
        opacity={0.35}
        className="-left-24 -top-16"
      />
      <SlidePad className="relative z-10">
        <Eyebrow>06 · Marketing</Eyebrow>
        <Title className="mt-2">Social media en educatieve content</Title>
        <Body className="mt-3 max-w-4xl !text-tof-indigo/85">
          TOF beschikt al over veel waardevol beeldmateriaal, oefeningen en kennis. De volgende stap
          is dit structureel inzetten — van incidenteel posten naar voorspelbare zichtbaarheid.
        </Body>
        <div className="mt-4 grid flex-1 grid-cols-2 gap-6">
          <div className="bg-white p-5">
            <SectionTitle>Indicatieve frequentie</SectionTitle>
            <table className="mt-4 w-full text-left text-base">
              <thead>
                <tr className="border-b border-tof-indigo/20 text-sm uppercase tracking-wider text-tof-indigo/50">
                  <th className="py-2.5 pr-3 font-semibold">Platform</th>
                  <th className="py-2.5 font-semibold">Voorstel TOF</th>
                </tr>
              </thead>
              <tbody className="text-tof-indigo/80">
                {[
                  ['Instagram', '3 per week'],
                  ['Facebook', '3 per week'],
                  ['LinkedIn', '2 per week'],
                  ['YouTube Shorts', '2 per week'],
                  ['YouTube long-form', '2 per maand'],
                ].map(([p, v]) => (
                  <tr key={p} className="border-b border-tof-indigo/10">
                    <td className="py-2.5 pr-3 font-semibold text-tof-indigo">{p}</td>
                    <td className="py-2.5">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Body className="mt-4">
              Exacte frequentie afstemmen op beschikbare tijd en kwaliteit. Eén goede video kan
              Shorts, website, WhatsApp-nurture én PO-materiaal voeden.
            </Body>
            <Body className="mt-2">
              Daarnaast: 1–2 inhoudelijke kennisartikelen op de website voor SEO.
            </Body>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex-1 bg-tof-indigo p-5 text-white">
              <SectionTitle dark>Contentcategorieën</SectionTitle>
              <BulletList
                dark
                className="mt-4"
                items={[
                  'Training en oefeningen',
                  'TOF-methodiek en Matrix',
                  'Productdemonstraties',
                  'Kennis en educatie',
                  'Samenwerkingen (o.a. KNLTB)',
                  'Commerciële content (trial, pakketten)',
                ]}
              />
            </div>
            <div className="bg-white p-5">
              <SectionTitle>YouTube / explainers</SectionTitle>
              <Body className="mt-2">
                Educatieve video’s versterken marketing én onboarding. Voorbeeldconcept: “Leeftijd
                bepaalt niet alles” — herbruikbaar voor social, e-mail, website en cursusmateriaal.
              </Body>
            </div>
          </div>
        </div>
        <Discuss>
          Wat is haalbaar qua frequentie, wie levert beeldmateriaal aan en wie plant publicatie?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 07 Acquisitie & KNLTB ——— */
function GrowthSlide() {
  return (
    <SlideFrame theme="light">
      <SlidePad>
        <Eyebrow>07 · Groei</Eyebrow>
        <Title className="mt-2">Acquisitie, internationalisering en KNLTB</Title>
        <div className="mt-4 grid flex-1 grid-cols-2 gap-6">
          <div>
            <Body>
              Naast marketing en de KNLTB-samenwerking is structurele new business nodig: niet alleen
              wachten op aanvragen, maar zelf commerciële kansen creëren.
            </Body>
            <SectionTitle className="mt-5">Doelgroepen</SectionTitle>
            <BulletList
              className="mt-2"
              items={[
                'Trainers, tennisscholen en jeugdtrainers',
                'Verenigingen, academies en sportcentra',
                'Bonden, opleidingsinstituten en internationale partners',
              ]}
            />
            <SectionTitle className="mt-5">Indicatieve weekdoelen (pilot)</SectionTitle>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                ['25–50', 'organisaties researchen'],
                ['15–25', 'contactpogingen'],
                ['10–20', 'opvolgacties'],
                ['2–5', 'commerciële gesprekken'],
              ].map(([n, l]) => (
                <div key={l} className="bg-tof-indigo px-4 py-3 text-white">
                  <p className="font-heading text-3xl font-semibold text-tof-yellow">{n}</p>
                  <p className="mt-1 text-sm text-white/70">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-tof-indigo/55">
              Voorstellen ter bespreking — geen gegarandeerde resultaten. Persoonlijk en relevant
              contact; geen grootschalige ongevraagde WhatsApp-campagnes.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-white p-4">
              <SectionTitle className="!text-xl">Focusmarkten</SectionTitle>
              <Body className="mt-2 !text-base">
                Nederland eerst commercieel stevig zetten via KNLTB. Daarna België, Frankrijk,
                Duitsland en de VS onderzoeken — de VS mede vanwege economische potentie en taal —
                op basis van bestaande contacten en capaciteit.
              </Body>
            </div>
            <div className="flex-1 bg-tof-yellow p-4">
              <SectionTitle className="!text-xl">KNLTB commercieel benutten</SectionTitle>
              <Body className="mt-2 !text-base">
                PO-bijeenkomsten, nieuwsbrieven, trainersopleidingen en evenementen omzetten in
                meetbare leadgeneratie: QR → gratis account → CRM → automatische opvolging →
                persoonlijk contact.
              </Body>
              <BulletList
                className="mt-3 !text-sm !space-y-1.5"
                items={[
                  'Landingspagina’s per campagne',
                  'Presentatie- en demomateriaal klaarzetten',
                  'Meten: bezoekers, registraties, gesprekken, klanten',
                ]}
              />
            </div>
            <div className="border-2 border-tof-indigo bg-white p-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-tof-indigo/50">
                Belangrijk
              </p>
              <SectionTitle className="mt-1 !text-xl">KNLTB-eventkalender</SectionTitle>
              <Body className="mt-2 !text-base">
                Ken de KNLTB-eventkalender en werk terug vanaf deadline-data — materiaal, landingspagina’s
                en opvolging op tijd klaarzetten.
              </Body>
            </div>
          </div>
        </div>
        <Discuss>
          Welke doelgroepen en landen krijgen prioriteit, en wie pakt acquisitie structureel op?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

/* ——— 08 Planning ——— */
function PlanningSlide() {
  const rows = [
    { label: 'Commerciële basis + lancering', span: 'December', color: 'bg-tof-indigo' },
    { label: 'Trial + automation live', span: 'Dec – jan', color: 'bg-tof-indigo' },
    { label: 'Social + acquisitie', span: 'Jan – mrt', color: 'bg-tof-yellow' },
    { label: 'Evaluatie & bijsturen', span: 'Maart', color: 'bg-tof-yellow' },
    { label: 'Opschalen / internationaal', span: 'Apr – jun', color: 'bg-[#43A66C]' },
  ];

  return (
    <SlideFrame theme="white">
      <SlidePad>
        <Eyebrow>08 · Planning</Eyebrow>
        <Title className="mt-2">Tijdlijn Dec 2026 – Jun 2027</Title>
        <Body className="mt-3 max-w-4xl">
          Commerciële basis én lancering starten in december. Daarna optimaliseren, evalueren en in
          Q2 opschalen.
        </Body>
        <div className="mt-4 grid flex-1 grid-cols-[1.2fr_0.8fr] gap-6">
          <div>
            <SectionTitle>Fasen</SectionTitle>
            <div className="mt-4 space-y-2.5">
              {rows.map((r) => (
                <div key={r.label} className="flex items-stretch gap-3">
                  <div className={`w-3 shrink-0 ${r.color}`} />
                  <div className="flex flex-1 items-center justify-between bg-[#F3F3F5] px-4 py-3.5">
                    <p className="text-lg font-semibold text-tof-indigo">{r.label}</p>
                    <p className="text-base text-tof-indigo/55">{r.span}</p>
                  </div>
                </div>
              ))}
            </div>
            <Body className="mt-4">
              December: prioriteiten, product/prijzen, trial-inhoud, CRM, Manychat/Resend, website,
              eerste KNLTB-voorbereiding én lancering. Januari–maart: social, acquisitie,
              optimaliseren en evalueren. Q2: opschalen / internationaal.
            </Body>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-tof-indigo p-5 text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-tof-yellow">
                December focus
              </p>
              <BulletList
                dark
                className="mt-4"
                items={[
                  'Prioriteiten & prijzen vastzetten',
                  'Trial-inhoud klaarzetten',
                  'CRM + Manychat/Resend',
                  'Website conversie',
                  'KNLTB-voorbereiding',
                  'Lancering starten',
                ]}
              />
            </div>
            <div className="bg-[#F3F3F5] p-4">
              <SectionTitle className="!text-xl">Software (indicatief)</SectionTitle>
              <Body className="mt-2 !text-base">
                Manychat ± €39/mnd · Resend afhankelijk van volume · CRM afhankelijk van gekozen
                oplossing.
              </Body>
            </div>
            <div className="bg-tof-yellow p-4">
              <Body className="!text-base !font-semibold">
                Capaciteit, eigenaarschap en inzet per fase → volgende slides.
              </Body>
            </div>
          </div>
        </div>
        <Discuss>
          Is december haalbaar voor lancering, en welk softwarebudget is acceptabel?
        </Discuss>
      </SlidePad>
    </SlideFrame>
  );
}

export const SLIDES = [
  { id: 'cover', title: 'Commercial Roadmap 2027', chapter: 'Start', Component: CoverSlide },
  { id: 'prioriteiten', title: 'Commerciële prioriteiten', chapter: 'Start', Component: PrioritiesSlide },
  { id: 'leads', title: 'Gratis kennismaking', chapter: 'Infrastructuur', Component: LeadSlide },
  { id: 'automation', title: 'WhatsApp & e-mail', chapter: 'Infrastructuur', Component: AutomationSlide },
  { id: 'crm', title: 'CRM & database', chapter: 'Infrastructuur', Component: CrmSlide },
  { id: 'marketing', title: 'Social & content', chapter: 'Groei', Component: MarketingSlide },
  { id: 'growth', title: 'Acquisitie & KNLTB', chapter: 'Groei', Component: GrowthSlide },
  { id: 'planning', title: 'Tijdlijn', chapter: 'Uitvoering', Component: PlanningSlide },
  {
    id: 'capaciteit-intro',
    title: 'Capaciteit & eigenaarschap',
    chapter: 'Uitvoering',
    Component: CapacityOwnershipIntroSlide,
  },
  {
    id: 'fundering',
    title: 'TOF Launch 2027',
    chapter: 'Uitvoering',
    Component: FoundationSlide,
  },
  {
    id: 'structurele-ops',
    title: 'Structurele bedrijfsvoering',
    chapter: 'Uitvoering',
    Component: StructuralOpsSlide,
  },
  {
    id: 'structurele-samenwerking',
    title: 'Structurele samenwerking',
    chapter: 'Uitvoering',
    Component: StructuralSupportSlide,
  },
];
