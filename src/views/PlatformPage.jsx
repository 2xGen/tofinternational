'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { START, GROW, LEAD } from '@/data/pricing';
import { PLATFORM_SCREENSHOTS } from '@/data/platformScreenshots';
import {
  ProductScreenshot,
  ScreenshotTabs,
} from '@/components/coaches/ProductScreenshot';

const eyebrow = 'text-xs font-semibold tracking-[0.18em] text-tof-indigo/70 sm:text-sm';
const heading =
  'font-heading text-3xl font-semibold tracking-tight text-tof-indigo md:text-4xl lg:text-[2.75rem]';
const body = 'text-base leading-relaxed text-tof-indigo/80 md:text-lg md:leading-8';
const yellowButton =
  'inline-flex items-center justify-center rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 md:px-7 md:py-3.5 md:text-base';
const outlineButton =
  'inline-flex items-center justify-center rounded-full border-2 border-tof-indigo bg-transparent px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-indigo hover:text-tof-yellow md:px-7 md:py-3.5 md:text-base';
const textLink =
  'inline-flex font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4 transition hover:text-tof-indigo/80';

const features = [
  {
    title: 'Interactive TOF Swirl',
    text: 'Explore development phases, skill levels and learning objectives.',
    href: '#swirl',
  },
  {
    title: 'Coaching video library',
    text: 'Access instructional videos connected to the development framework.',
    href: '#videos',
  },
  {
    title: 'Player development',
    text: 'Track mastered skills and individual progression.',
    href: '#player-development',
  },
  {
    title: 'Dashboard & analytics',
    text: 'Turn structured development data into meaningful insights.',
    href: '#analytics',
  },
  {
    title: 'Organisation management',
    text: 'Manage coaches, players, clubs and training groups.',
    href: '#management',
  },
  {
    title: 'Platform customisation',
    text: 'Adapt the digital environment to your organisation.',
    href: '#customisation',
  },
];

const featureNav = [
  { label: 'Swirl', href: '#swirl' },
  { label: 'Coaching videos', href: '#videos' },
  { label: 'Player development', href: '#player-development' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Management', href: '#management' },
  { label: 'Customisation', href: '#customisation' },
];

const swirlBullets = [
  'Explore development phases and skill levels.',
  'Access connected learning objectives and videos.',
  'Record mastered levels and follow progression.',
];

const videoBullets = ['Tennis skills.', 'Footwork.', 'Starting the point.'];

const playerBullets = [
  'Record mastered learning objectives.',
  'Follow individual development.',
  'Access player advice and development requirements.',
];

const analyticsBullets = [
  'Follow mastered levels over time.',
  'View player and group development activity.',
  'Monitor progress across your coaching environment.',
];

const managementItems = [
  { title: 'Players', text: 'Manage player information and development records.' },
  { title: 'Coaches', text: 'Add and manage your coaching team.' },
  { title: 'Groups', text: 'Organise players into training groups.' },
  { title: 'Clubs', text: 'Manage club structures and organisation information.' },
  { title: 'Reporting', text: 'Access organisation-wide development insights.' },
  { title: 'Data exports', text: 'Export supported information for administration and reporting.' },
];

const customisationItems = [
  { title: 'Your brand', text: 'A customised white-label platform.' },
  { title: 'Your language', text: 'Localised interfaces and coaching resources.' },
  { title: 'Your content', text: 'Organisation-specific development programmes and instructional materials.' },
  { title: 'Your environment', text: 'Dedicated infrastructure and tailored functionality.' },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

const licences = [
  {
    name: START.name,
    audience: START.audience,
    text: 'Your personal digital coaching toolkit.',
    price: START.priceLabel,
    href: START.href,
    cta: 'Explore TOF Coach →',
  },
  {
    name: GROW.name,
    audience: GROW.audience,
    text: 'One shared platform for your entire coaching team.',
    price: GROW.priceLabel,
    href: GROW.href,
    cta: 'Explore TOF Club →',
  },
  {
    name: LEAD.name,
    audience: LEAD.audience,
    text: 'Your own customised digital development ecosystem.',
    price: LEAD.priceLabel,
    href: LEAD.href,
    cta: 'Explore TOF Federation →',
  },
];

const faqs = [
  {
    q: 'What is the TOF platform?',
    a: 'A digital coaching environment that connects the TOF development framework, interactive learning objectives, instructional videos and player development tools.',
  },
  {
    q: 'What is the TOF Swirl?',
    a: 'An interactive visual representation of the TOF development framework, allowing coaches to explore phases, levels and learning objectives.',
  },
  {
    q: 'Can coaches track player development?',
    a: 'Yes. The platform provides tools for recording mastered skills and following player progression.',
  },
  {
    q: 'Can multiple coaches work within the same environment?',
    a: 'Yes. TOF Club provides a shared environment for coaching teams, with centralised player data and organisation management tools.',
  },
  {
    q: 'Can organisations export their data?',
    a: 'Supported organisation information can be exported in CSV format, depending on the available functionality and account permissions.',
  },
  {
    q: 'Can federations customise the platform?',
    a: 'Yes. TOF Federation offers dedicated white-label environments, localisation and tailored platform development through strategic partnership arrangements.',
  },
  {
    q: 'Does every licence include the same functionality?',
    a: 'No. TOF Coach, TOF Club and TOF Federation provide different levels of functionality based on individual and organisational requirements.',
  },
];

const SectionShell = ({ id, tone = 'white', children, className = '' }) => {
  const tones = {
    white: 'bg-white',
    soft: 'bg-[#F3F3F5]',
    indigo: 'bg-tof-indigo text-white',
    yellow: 'bg-tof-yellow',
  };
  return (
    <section id={id} className={`scroll-mt-24 py-12 md:py-16 ${tones[tone]} ${className}`}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
};

const FeatureNav = () => (
  <nav
    aria-label="Platform features"
    className="border-y border-tof-indigo/8 bg-white"
  >
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="-mx-4 flex gap-1 overflow-x-auto px-4 py-3 sm:mx-0 sm:justify-center sm:px-0 md:gap-2">
        {featureNav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-tof-indigo/70 transition hover:bg-tof-indigo/5 hover:text-tof-indigo"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

const PlatformPage = () => {
  const [openFaq, setOpenFaq] = useState(-1);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <div className="bg-white pt-20 text-tof-indigo">
      {/* 01 — Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-10 pt-8 md:pb-14 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>THE TOF SPORTS PLATFORM</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Player development. Connected.
            </h1>
            <p className={`mt-6 ${body}`}>
              Explore learning objectives, access coaching videos, track player progress and manage
              your coaching environment — all within one digital platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#features" className={yellowButton} data-cta="hero-features">
                Explore platform features
              </a>
              <a href="/licenses" className={outlineButton} data-cta="hero-licences">
                Find your TOF licence →
              </a>
            </div>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <ProductScreenshot
              asset={PLATFORM_SCREENSHOTS.hero}
              caption="TOF Platform — Dashboard overview"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* 02 — Trust */}
      <section className="bg-tof-indigo py-8 md:py-10">
        <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow">
            Official KNLTB Youth Partner
          </p>
          <p className="mt-2 text-base font-semibold text-white md:text-lg">
            Developed through practical coaching experience in the Netherlands. Built for coaches
            worldwide.
          </p>
        </div>
      </section>

      {/* 03 — Platform overview */}
      <SectionShell id="features" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>ONE CONNECTED PLATFORM</p>
          <h2 className={`mt-3 ${heading}`}>Everything works together.</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, i) => (
            <a
              key={item.title}
              href={item.href}
              className="bg-white p-5 transition hover:bg-tof-indigo hover:text-white md:p-6 group"
            >
              <p className="inline-flex min-w-[2.75rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-xl font-semibold text-tof-yellow group-hover:bg-tof-yellow group-hover:text-tof-indigo">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-tof-indigo group-hover:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-tof-indigo/75 group-hover:text-white/80">
                {item.text}
              </p>
            </a>
          ))}
        </div>
      </SectionShell>

      <FeatureNav />

      {/* 04 — Interactive TOF Swirl */}
      <SectionShell id="swirl" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>EXPLORE THE DEVELOPMENT FRAMEWORK</p>
            <h2 className={`mt-3 ${heading}`}>Every learning objective within reach.</h2>
            <p className={`mt-5 ${body}`}>
              Navigate the TOF Matrix through an interactive visual experience or a structured list
              view.
            </p>
            <ul className="mt-5 space-y-2">
              {swirlBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="/methodology" className={`${textLink} mt-6`}>
              Discover the TOF methodology →
            </a>
          </div>
          <ScreenshotTabs
            initialId="swirl"
            tabs={[
              {
                id: 'swirl',
                label: 'Interactive Swirl',
                asset: PLATFORM_SCREENSHOTS.swirl,
                caption: 'Interactive TOF Swirl',
              },
              {
                id: 'list',
                label: 'Structured list view',
                asset: PLATFORM_SCREENSHOTS.listView,
                caption: 'Structured development list view',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 05 — Coaching video library */}
      <SectionShell id="videos" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <ScreenshotTabs
              initialId="library"
              tabs={[
                {
                  id: 'library',
                  label: 'Video library',
                  asset: PLATFORM_SCREENSHOTS.videoLibrary,
                  caption: 'Coaching video library',
                },
                {
                  id: 'video',
                  label: 'Instructional video',
                  asset: PLATFORM_SCREENSHOTS.coachingVideo,
                  caption: 'Instructional video and connected learning objective',
                },
              ]}
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={eyebrow}>CONNECTED COACHING RESOURCES</p>
            <h2 className={`mt-3 ${heading}`}>From learning objective to on-court activity.</h2>
            <p className={`mt-5 ${body}`}>
              Find practical instructional videos directly connected to the skills and learning
              objectives your players are working towards.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {videoBullets.map((label) => (
                <span
                  key={label}
                  className="bg-white px-4 py-2 text-sm font-semibold text-tof-indigo"
                >
                  {label}
                </span>
              ))}
            </div>
            <a href="/coaching-videos" className={`${textLink} mt-6`}>
              Explore the video library →
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 06 — Player development */}
      <SectionShell id="player-development" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>INDIVIDUAL PLAYER PROGRESSION</p>
            <h2 className={`mt-3 ${heading}`}>See what players have achieved.</h2>
            <p className={`mt-5 ${body}`}>
              Follow mastered skills, explore development-level requirements and identify
              appropriate next challenges.
            </p>
            <ul className="mt-5 space-y-2">
              {playerBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <ScreenshotTabs
            initialId="development"
            tabs={[
              {
                id: 'development',
                label: 'Player development',
                asset: PLATFORM_SCREENSHOTS.playerDevelopment,
                caption: 'Player development',
              },
              {
                id: 'mastered',
                label: 'Mastered levels',
                asset: PLATFORM_SCREENSHOTS.masteredLevels,
                caption: 'Mastered levels',
              },
              {
                id: 'advice',
                label: 'Player advice',
                asset: PLATFORM_SCREENSHOTS.playerAdvice,
                caption: 'Player advice',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 07 — Dashboard & analytics */}
      <SectionShell id="analytics" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>STRUCTURED DATA. MEASURABLE DEVELOPMENT.</p>
          <h2 className={`mt-3 ${heading}`}>Turn progress into meaningful insights.</h2>
          <p className={`mt-5 ${body}`}>
            Access development activity, key figures and visual reports through the TOF dashboard.
          </p>
        </div>
        <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2">
          {analyticsBullets.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-semibold text-tof-indigo/80">
              <Image src="/icon-check.png" alt="" width={16} height={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-10 max-w-5xl">
          <ScreenshotTabs
            initialId="dashboard"
            tabs={[
              {
                id: 'dashboard',
                label: 'Dashboard overview',
                asset: PLATFORM_SCREENSHOTS.dashboard,
                caption: 'Dashboard overview',
              },
              {
                id: 'analytics',
                label: 'Development analytics',
                asset: PLATFORM_SCREENSHOTS.developmentAnalytics,
                caption: 'Development analytics',
              },
              {
                id: 'progress',
                label: 'Recent progress',
                asset: PLATFORM_SCREENSHOTS.recentProgress,
                caption: 'Recent progress',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 08 — Organisation management */}
      <SectionShell id="management" tone="white">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>BUILT FOR CONNECTED COACHING TEAMS</p>
            <h2 className={`mt-3 ${heading}`}>Manage your entire coaching environment.</h2>
            <p className={`mt-5 ${body}`}>
              Bring coaches, players, training groups and clubs together within one structured
              digital environment.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {managementItems.map((item, i) => (
                <article key={item.title} className="bg-[#F3F3F5] p-4">
                  <p className="inline-flex min-w-[2.5rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-base font-semibold text-tof-yellow">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-heading text-base font-semibold text-tof-indigo">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm font-semibold text-tof-indigo/60">
              Organisation management depends on your TOF licence. Full team environments are
              available with TOF Club.
            </p>
            <a href={GROW.href} className={`${textLink} mt-4`}>
              Explore TOF Club →
            </a>
          </div>
          <ScreenshotTabs
            initialId="players"
            tabs={[
              {
                id: 'players',
                label: 'Players',
                asset: PLATFORM_SCREENSHOTS.playerManagement,
                caption: 'Players',
              },
              {
                id: 'coaches',
                label: 'Coaches',
                asset: PLATFORM_SCREENSHOTS.coachManagement,
                caption: 'Coaches',
              },
              {
                id: 'groups',
                label: 'Groups',
                asset: PLATFORM_SCREENSHOTS.groupManagement,
                caption: 'Groups',
              },
              {
                id: 'clubs',
                label: 'Clubs',
                asset: PLATFORM_SCREENSHOTS.clubManagement,
                caption: 'Clubs',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 09 — Platform customisation */}
      <SectionShell id="customisation" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>YOUR ORGANISATION. YOUR DIGITAL ENVIRONMENT.</p>
            <h2 className={`mt-3 ${heading}`}>Built around your identity.</h2>
            <p className={`mt-5 ${body}`}>
              For federations and strategic partners, the TOF platform can be adapted to support a
              dedicated, localised development ecosystem.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {customisationItems.map((item) => (
                <article key={item.title} className="bg-white p-4">
                  <h3 className="font-heading text-base font-semibold text-tof-indigo">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm font-semibold text-tof-indigo/60">
              Customisation is available through strategic partnership arrangements.
            </p>
            <a href={LEAD.href} className={`${textLink} mt-4`}>
              Explore TOF Federation →
            </a>
          </div>
          <ProductScreenshot
            asset={PLATFORM_SCREENSHOTS.whiteLabel}
            caption="Customised white-label federation environment"
          />
        </div>
      </SectionShell>

      {/* 10 — Sports */}
      <section id="sports" className="scroll-mt-24 bg-white py-10 md:py-12">
        <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
            One methodology. Three disciplines.
          </h2>
          <p className="mt-2 text-sm text-tof-indigo/70 md:text-base">
            Sport-specific learning objectives and coaching resources.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {sports.map((sport) => (
              <div
                key={sport}
                className="inline-flex items-center gap-2 bg-[#F3F3F5] px-5 py-3 font-heading text-base font-semibold text-tof-indigo"
              >
                <Image src="/tennisbal.png" alt="" width={22} height={22} className="opacity-90" />
                {sport}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — Choose your licence */}
      <SectionShell id="licences" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>ONE PLATFORM. THREE SOLUTIONS.</p>
          <h2 className={`mt-3 ${heading}`}>Find the right fit for your organisation.</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-3 md:grid-cols-3">
          {licences.map((licence) => (
            <article key={licence.name} className="flex flex-col bg-white p-6 md:p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">
                {licence.name.toUpperCase()}
              </p>
              <p className="mt-1 text-sm font-semibold text-tof-indigo/60">{licence.audience}</p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-tof-indigo">
                {licence.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-tof-indigo/75">{licence.text}</p>
              <p className="mt-5 font-heading text-lg font-semibold text-tof-indigo">{licence.price}</p>
              <a href={licence.href} className={`${textLink} mt-4`}>
                {licence.cta}
              </a>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* 12 — FAQs */}
      <SectionShell id="faq" tone="white">
        <div className="mx-auto max-w-3xl">
          <p className={`${eyebrow} text-center`}>GOOD TO KNOW</p>
          <h2 className={`mt-3 text-center ${heading}`}>Platform questions.</h2>
          <div className="mt-8 space-y-2">
            {faqs.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="border border-tof-indigo/10 bg-[#F3F3F5]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-semibold text-tof-indigo">{item.q}</span>
                    <span className="text-tof-indigo/50" aria-hidden>
                      {open ? '−' : '+'}
                    </span>
                  </button>
                  {open ? (
                    <p className="border-t border-tof-indigo/10 px-5 py-4 text-sm leading-relaxed text-tof-indigo/75">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </SectionShell>

      {/* 13 — Final CTA */}
      <section className="scroll-mt-24 bg-tof-yellow py-12 md:py-14">
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>BRING THE TOF METHODOLOGY TO LIFE</p>
          <h2 className={`mt-3 ${heading}`}>Make player development more connected.</h2>
          <p className={`mt-4 ${body}`}>
            Discover the right TOF solution for your coaching environment.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/licenses"
              className="inline-flex items-center justify-center rounded-full bg-tof-indigo px-6 py-3 text-sm font-semibold text-tof-yellow transition hover:bg-tof-indigo/90 md:px-7 md:py-3.5 md:text-base"
              data-cta="final-licences"
            >
              Find your TOF licence
            </a>
            <a href="/methodology" className={outlineButton} data-cta="final-methodology">
              Explore the methodology →
            </a>
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-tof-indigo/55">
            Official KNLTB Youth Partner
          </p>
        </div>
      </section>
    </div>
  );
};

export default PlatformPage;
