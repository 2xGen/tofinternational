'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GROW, START } from '@/data/pricing';
import { CLUBS_SCREENSHOTS } from '@/data/clubsScreenshots';
import { COACHES_SCREENSHOTS } from '@/data/coachesScreenshots';
import {
  ProductScreenshot,
  ScreenshotTabs,
} from '@/components/coaches/ProductScreenshot';
import EnquiryModal from '@/components/EnquiryModal';

const eyebrow = 'text-xs font-semibold tracking-[0.18em] text-tof-indigo/70 sm:text-sm';
const heading =
  'font-heading text-3xl font-semibold tracking-tight text-tof-indigo md:text-4xl lg:text-[2.75rem]';
const body = 'text-base leading-relaxed text-tof-indigo/80 md:text-lg md:leading-8';
const yellowButton =
  'inline-flex items-center justify-center rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 md:px-7 md:py-3.5 md:text-base';
const indigoButton =
  'inline-flex items-center justify-center rounded-full bg-tof-indigo px-6 py-3 text-sm font-semibold text-tof-yellow transition hover:bg-tof-indigo/90 md:px-7 md:py-3.5 md:text-base';
const outlineButton =
  'inline-flex items-center justify-center rounded-full border-2 border-tof-indigo bg-transparent px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-indigo hover:text-tof-yellow md:px-7 md:py-3.5 md:text-base';
const textLink =
  'inline-flex font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4 transition hover:text-tof-indigo/80';

const toolkit = [
  {
    title: 'Dedicated club dashboard',
    text: 'Manage your organisation from one central digital environment.',
  },
  {
    title: 'Shared coaching methodology',
    text: 'Give every coach access to the same development framework and coaching resources.',
  },
  {
    title: 'Coach management',
    text: 'Add and manage coaches within your club environment.',
  },
  {
    title: 'Centralised player data',
    text: 'Keep player information and development history connected across your coaching team.',
  },
  {
    title: 'Advanced analytics',
    text: 'Gain insights into player progression, coaching groups and development across your club.',
  },
  {
    title: 'Guided implementation',
    text: 'Get your team started with a one-day session with Ruben Neyens.',
  },
];

const dashboardBullets = [
  'Manage coaches, players and training groups.',
  'Monitor development across your organisation.',
  'Access structured data and progress insights.',
];

const sharedDataBullets = [
  'Share relevant player development information.',
  'Maintain continuity between coaching sessions.',
  'Keep coaches aligned on individual player needs.',
];

const analyticsPoints = [
  {
    title: 'Player insights',
    text: 'Follow individual development, mastered skills and learning objectives.',
  },
  {
    title: 'Coach insights',
    text: 'Gain visibility into player development across your coaching team.',
  },
  {
    title: 'Club insights',
    text: 'Monitor development trends and progress across your organisation.',
  },
];

const methodologyBullets = [
  'Consistent learning objectives.',
  'Shared practical coaching resources.',
  'Skill-based player development.',
];

const implementationPoints = [
  {
    title: 'Understand the methodology',
    text: 'Introduce your team to the principles behind the TOF development framework.',
  },
  {
    title: 'Explore the platform',
    text: 'Discover how TOF supports coaches and player development.',
  },
  {
    title: 'Build a shared approach',
    text: 'Help your coaching team work towards a consistent development philosophy.',
  },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

const faqs = [
  {
    q: 'What is TOF Club?',
    a: 'TOF Club is the club and academy licence for organisations looking to connect their coaching team, centralise player development data and work within a shared coaching methodology.',
  },
  {
    q: 'Can multiple coaches use the same platform?',
    a: 'Yes. TOF Club provides a shared club environment where coaches can access relevant coaching resources and player development information.',
  },
  {
    q: 'Can we monitor development across our entire club?',
    a: 'Yes. The club dashboard provides structured development data and insights at player, coach and organisation level.',
  },
  {
    q: 'Is implementation support included?',
    a: 'TOF Club includes implementation support and a one-day information session with TOF Sports Ambassador Ruben Neyens.',
  },
  {
    q: 'How much does TOF Club cost?',
    a: 'TOF Club is tailored to the needs and size of your organisation. Request a demo to discuss the right licence for your club or academy.',
  },
  {
    q: 'What is the difference between TOF Coach and TOF Club?',
    a: 'TOF Coach is designed for individual coaches. TOF Club provides a shared organisational environment with club management, centralised player data, advanced analytics and guided implementation.',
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

const ClubsPage = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [showSticky, setShowSticky] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const ctaRef = useRef(null);
  const heroRef = useRef(null);

  const openDemo = useCallback(() => {
    setDemoOpen(true);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'demo_modal_open', product: 'club' });
    }
  }, []);

  const closeDemo = useCallback(() => {
    setDemoOpen(false);
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.has('demo')) {
      url.searchParams.delete('demo');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const DemoCta = ({ className = yellowButton, children, dataAttr }) => (
    <button
      type="button"
      onClick={openDemo}
      className={className}
      data-cta={dataAttr || 'demo'}
    >
      {children || GROW.ctaLabel}
    </button>
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  // Open via /clubs?demo=true
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === 'true') openDemo();
  }, [openDemo]);

  useEffect(() => {
    const ctaEl = ctaRef.current;
    const heroEl = heroRef.current;
    if (!ctaEl || !heroEl) return undefined;

    let heroVisible = true;
    let ctaVisible = false;
    const update = () => setShowSticky(!heroVisible && !ctaVisible && !demoOpen);

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );
    const ctaObs = new IntersectionObserver(
      ([entry]) => {
        ctaVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.2 },
    );

    heroObs.observe(heroEl);
    ctaObs.observe(ctaEl);
    return () => {
      heroObs.disconnect();
      ctaObs.disconnect();
    };
  }, [demoOpen]);

  return (
    <div className="bg-white pt-20 text-tof-indigo">
      {/* 01 — Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>TOF CLUB · CLUBS & ACADEMIES</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              One coaching team. One development framework.
            </h1>
            <p className={`mt-6 ${body}`}>
              Connect your coaches, centralise player data and make development measurable across
              your entire club.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DemoCta dataAttr="hero-primary" />
              <a href="#dashboard" className={outlineButton} data-cta="hero-explore">
                Explore the club dashboard
              </a>
            </div>
            <p className="mt-4 text-sm font-semibold text-tof-indigo/60">{GROW.priceLabel}.</p>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <ProductScreenshot
              asset={CLUBS_SCREENSHOTS.hero}
              caption="TOF Club dashboard"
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
            Developed through practical coaching experience in the Netherlands. Built for clubs and
            academies worldwide.
          </p>
        </div>
      </section>

      {/* 03 — What you get */}
      <SectionShell id="toolkit" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>YOUR CLUB. CONNECTED.</p>
          <h2 className={`mt-3 ${heading}`}>Everything your coaching team needs to work together.</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((item, i) => (
            <article key={item.title} className="bg-white p-5 md:p-6">
              <p className="inline-flex min-w-[2.75rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-xl font-semibold text-tof-yellow">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-tof-indigo">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <DemoCta dataAttr="toolkit" />
        </div>
      </SectionShell>

      {/* 04 — Club dashboard */}
      <SectionShell id="dashboard" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>YOUR ORGANISATION AT A GLANCE</p>
            <h2 className={`mt-3 ${heading}`}>One dashboard. A complete overview.</h2>
            <p className={`mt-5 ${body}`}>
              Bring your coaches, players, groups and development data together in one dedicated club
              dashboard.
            </p>
            <ul className="mt-5 space-y-2">
              {dashboardBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={openDemo} className={`${textLink} mt-6`} data-cta="dashboard-explore">
              Explore the club dashboard →
            </button>
          </div>
          <ProductScreenshot asset={CLUBS_SCREENSHOTS.dashboard} caption="Club dashboard" />
        </div>
      </SectionShell>

      {/* 05 — Shared player data */}
      <SectionShell id="shared-data" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <ProductScreenshot
              asset={CLUBS_SCREENSHOTS.sharedPlayerData}
              caption="Shared player development"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={eyebrow}>CONNECTED COACHING</p>
            <h2 className={`mt-3 ${heading}`}>Different coaches. One player development journey.</h2>
            <p className={`mt-5 ${body}`}>
              When players train with different coaches, their development information should stay
              connected. TOF Club gives your coaching team access to shared player data, learning
              objectives and development history within one platform.
            </p>
            <ul className="mt-5 space-y-2">
              {sharedDataBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-heading text-lg font-semibold text-tof-indigo">
              Better connected coaches. More consistent player development.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* 06 — Analytics */}
      <SectionShell id="analytics" tone="white">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>MAKE DEVELOPMENT MEASURABLE</p>
            <h2 className={`mt-3 ${heading}`}>Turn coaching activity into meaningful insights.</h2>
            <p className={`mt-5 ${body}`}>
              Understand how players, coaching groups and your wider organisation are developing
              through structured data and advanced dashboard analytics.
            </p>
            <div className="mt-6 space-y-4">
              {analyticsPoints.map((item) => (
                <div key={item.title}>
                  <h3 className="font-heading text-lg font-semibold text-tof-indigo">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 font-heading text-lg font-semibold text-tof-indigo">
              See the bigger picture of player development.
            </p>
          </div>
          <ScreenshotTabs
            initialId="player"
            tabs={[
              {
                id: 'player',
                label: 'Player insights',
                asset: CLUBS_SCREENSHOTS.playerAnalytics,
                caption: 'Player insights',
              },
              {
                id: 'coach',
                label: 'Coach insights',
                asset: CLUBS_SCREENSHOTS.coachAnalytics,
                caption: 'Coach insights',
              },
              {
                id: 'club',
                label: 'Club insights',
                asset: CLUBS_SCREENSHOTS.clubAnalytics,
                caption: 'Club insights',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 07 — Methodology */}
      <SectionShell id="methodology" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <ScreenshotTabs
              initialId="matrix"
              tabs={[
                {
                  id: 'matrix',
                  label: 'TOF Matrix',
                  asset: COACHES_SCREENSHOTS.matrix,
                  caption: 'The TOF Matrix',
                },
                {
                  id: 'swirl',
                  label: 'Interactive Swirl',
                  asset: COACHES_SCREENSHOTS.swirl,
                  caption: 'Interactive TOF Swirl',
                },
              ]}
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={eyebrow}>ONE TEAM. ONE APPROACH.</p>
            <h2 className={`mt-3 ${heading}`}>Give every coach a common direction.</h2>
            <p className={`mt-5 ${body}`}>
              The TOF Matrix, interactive Swirl and coaching video library provide a shared
              development framework for your entire coaching team.
            </p>
            <ul className="mt-5 space-y-2">
              {methodologyBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <a href="/coaching-videos" className={textLink}>
                Explore the coaching video library →
              </a>
              <a href="/coaches" className="text-sm font-semibold text-tof-indigo/60 underline underline-offset-2">
                Explore TOF Coach
              </a>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* 08 — Ruben */}
      <SectionShell id="implementation" tone="white">
        <div className="grid items-center gap-8 md:grid-cols-[240px_1fr] lg:gap-12">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[240px] overflow-hidden bg-[#F3F3F5]">
            <Image
              src="/portraits/ruben-neyens.png"
              alt="Ruben Neyens, TOF Sports Ambassador"
              fill
              className="object-cover object-top"
              sizes="240px"
            />
          </div>
          <div>
            <p className="inline-flex rounded-full bg-tof-yellow px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-tof-indigo">
              ONE-DAY TEAM SESSION INCLUDED
            </p>
            <p className={`${eyebrow} mt-5`}>MORE THAN A SOFTWARE LICENCE</p>
            <h2 className={`mt-3 ${heading}`}>Get your entire coaching team on board.</h2>
            <p className={`mt-5 ${body}`}>
              TOF Club includes a one-day information and implementation session with TOF Sports
              Ambassador Ruben Neyens. Introduce your coaching team to the TOF methodology, explore
              the digital platform and build a shared understanding of structured player development.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {implementationPoints.map((item) => (
                <div key={item.title} className="bg-[#F3F3F5] p-4">
                  <h3 className="font-heading text-base font-semibold text-tof-indigo">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </div>
              ))}
            </div>
            <a href="/ambassadors/ruben-neyens" className={`${textLink} mt-6`}>
              Meet Ruben Neyens →
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 09 — Sports */}
      <section id="sports" className="scroll-mt-24 bg-[#F3F3F5] py-10 md:py-12">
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
                className="inline-flex items-center gap-2 bg-white px-5 py-3 font-heading text-base font-semibold text-tof-indigo"
              >
                <Image src="/tennisbal.png" alt="" width={22} height={22} className="opacity-90" />
                {sport}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — FAQs */}
      <SectionShell id="faq" tone="white">
        <div className="mx-auto max-w-3xl">
          <p className={`${eyebrow} text-center`}>GOOD TO KNOW</p>
          <h2 className={`mt-3 text-center ${heading}`}>Frequently asked questions.</h2>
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

      {/* 11 — Final CTA */}
      <section
        id="demo"
        ref={ctaRef}
        className="scroll-mt-24 bg-tof-yellow py-12 md:py-14"
      >
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>TOF CLUB</p>
          <h2 className={`mt-3 ${heading}`}>Connect your coaches. Develop your players.</h2>
          <p className={`mt-4 ${body}`}>
            Discover a tailored solution for your club or academy.
          </p>
          <DemoCta className={`${indigoButton} mt-7`} dataAttr="conversion-banner" />
          <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-tof-indigo/55">
            Official KNLTB Youth Partner
          </p>
          <p className="mt-6 text-sm text-tof-indigo/70">
            Looking for an individual coaching licence?{' '}
            <a href={START.href} className="font-semibold text-tof-indigo underline underline-offset-2">
              Explore TOF Coach — {START.priceLabel}
            </a>
          </p>
        </div>
      </section>

      {showSticky && !demoOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-tof-indigo/10 bg-white/95 p-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-tof-indigo">{GROW.name}</p>
              <p className="text-xs text-tof-indigo/60">{GROW.priceLabel}</p>
            </div>
            <DemoCta
              className="shrink-0 rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
              dataAttr="sticky-mobile"
            >
              {GROW.ctaShort}
            </DemoCta>
          </div>
        </div>
      ) : null}

      <EnquiryModal open={demoOpen} onClose={closeDemo} preset="club" />
    </div>
  );
};

export default ClubsPage;
