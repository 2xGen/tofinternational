'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LEAD, START, GROW } from '@/data/pricing';
import { FEDERATIONS_SCREENSHOTS } from '@/data/federationsScreenshots';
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
const textLink =
  'inline-flex font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4 transition hover:text-tof-indigo/80';

const toolkit = [
  {
    title: 'White-label platform',
    text: "A digital coaching environment reflecting your federation's own identity.",
  },
  {
    title: 'Dedicated environment',
    text: 'Your own platform environment, organisational structure and database.',
  },
  {
    title: 'Localisation',
    text: 'Language, coaching terminology and content adapted to your national programme.',
  },
  {
    title: 'Custom development',
    text: 'Platform functionality and development pathways tailored to your requirements.',
  },
  {
    title: 'Programme-wide insights',
    text: 'Structured development data across participating organisations, coaches and players.',
  },
  {
    title: 'Strategic implementation',
    text: 'Coach education, implementation guidance and long-term collaboration.',
  },
];

const whiteLabelBullets = [
  'Your own branding and visual identity.',
  'Your own dedicated digital environment.',
  'Customised platform functionality.',
];

const localisationBullets = [
  'Local-language platform and coaching resources.',
  'Adapted learning objectives and development pathways.',
  'Federation-specific instructional content.',
];

const insightsBullets = [
  'Centralised and structured development data.',
  'Insights across clubs and coaching teams.',
  'Programme-wide development reporting.',
];

const educationBullets = [
  'Coach education and key-trainer development.',
  'Guided implementation across your organisation.',
  'Ongoing strategic and technical collaboration.',
];

const partnershipSteps = [
  { n: '01', title: 'Discover', text: "Understand your federation's ambitions and requirements." },
  {
    n: '02',
    title: 'Customise',
    text: 'Adapt the platform, branding, language and development framework.',
  },
  {
    n: '03',
    title: 'Implement',
    text: 'Introduce the environment to your organisation and coaching network.',
  },
  {
    n: '04',
    title: 'Develop',
    text: 'Continue evolving the platform and programme through ongoing collaboration.',
  },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

const ecosystemLayers = [
  { label: 'Federation', detail: 'National programme & insights' },
  { label: 'Clubs & academies', detail: 'Shared coaching environments' },
  { label: 'Coaches', detail: 'Methodology & resources' },
  { label: 'Players', detail: 'Skill-based development' },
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

const FederationsPage = () => {
  const [showSticky, setShowSticky] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const ctaRef = useRef(null);
  const heroRef = useRef(null);
  const searchParams = useSearchParams();

  const openModal = useCallback(() => {
    setModalOpen(true);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'partnership_modal_open', product: 'federation' });
    }
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.has('partnership')) {
      url.searchParams.delete('partnership');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const PartnershipCta = ({ className = yellowButton, children, dataAttr }) => (
    <button
      type="button"
      onClick={openModal}
      className={className}
      data-cta={dataAttr || 'partnership'}
    >
      {children || LEAD.ctaLabel}
    </button>
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    if (searchParams.get('partnership') === 'true') openModal();
  }, [searchParams, openModal]);

  useEffect(() => {
    const ctaEl = ctaRef.current;
    const heroEl = heroRef.current;
    if (!ctaEl || !heroEl) return undefined;

    let heroVisible = true;
    let ctaVisible = false;
    const update = () => setShowSticky(!heroVisible && !ctaVisible && !modalOpen);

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
  }, [modalOpen]);

  return (
    <div className="bg-white pt-20 text-tof-indigo">
      {/* 01 — Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>TOF FEDERATION · FEDERATIONS & STRATEGIC PARTNERS</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Your federation. Your brand. Your development ecosystem.
            </h1>
            <p className={`mt-6 ${body}`}>
              Implement the TOF development framework within your own fully customised digital
              coaching environment.
            </p>
            <div className="mt-8">
              <PartnershipCta dataAttr="hero-primary" />
            </div>
            <p className="mt-4 text-sm font-semibold text-tof-indigo/60">
              White-label platform · Localised content · Dedicated environment
            </p>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <ProductScreenshot
              asset={FEDERATIONS_SCREENSHOTS.hero}
              caption="Dedicated federation environment"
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
            Developed in the Netherlands. Designed to support player development worldwide.
          </p>
        </div>
      </section>

      {/* 03 — Complete solution */}
      <SectionShell id="solution" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>YOUR NATIONAL DEVELOPMENT ECOSYSTEM</p>
          <h2 className={`mt-3 ${heading}`}>Built around your federation.</h2>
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
          <PartnershipCta dataAttr="toolkit" />
        </div>
      </SectionShell>

      {/* Ecosystem illustration */}
      <SectionShell id="ecosystem" tone="white" className="!py-10 md:!py-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>ONE CONNECTED DEVELOPMENT ECOSYSTEM</p>
          <h2 className={`mt-3 ${heading}`}>Conceptual federation structure, powered by TOF.</h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemLayers.map((layer, i) => (
            <div
              key={layer.label}
              className="relative bg-[#F3F3F5] p-5 text-center"
            >
              <p className="mx-auto inline-flex min-w-[2.5rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-sm font-semibold text-tof-yellow">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-tof-indigo">{layer.label}</p>
              <p className="mt-1 text-sm text-tof-indigo/70">{layer.detail}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* 04 — White-label */}
      <SectionShell id="white-label" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>YOUR IDENTITY. YOUR PLATFORM.</p>
            <h2 className={`mt-3 ${heading}`}>Powered by TOF. Built for your federation.</h2>
            <p className={`mt-5 ${body}`}>
              Deliver a digital coaching experience that reflects your federation&apos;s identity
              while benefiting from the TOF development methodology.
            </p>
            <ul className="mt-5 space-y-2">
              {whiteLabelBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <ScreenshotTabs
            initialId="dashboard"
            tabs={[
              {
                id: 'dashboard',
                label: 'Dashboard',
                asset: FEDERATIONS_SCREENSHOTS.whiteLabelDashboard,
                caption: 'White-label dashboard',
              },
              {
                id: 'app',
                label: 'App experience',
                asset: FEDERATIONS_SCREENSHOTS.whiteLabelApp,
                caption: 'White-label app',
              },
            ]}
          />
        </div>
      </SectionShell>

      {/* 05 — Localisation */}
      <SectionShell id="localisation" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <ProductScreenshot
              asset={FEDERATIONS_SCREENSHOTS.localisation}
              caption="Localised coaching experience"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={eyebrow}>DESIGNED FOR YOUR COACHING CULTURE</p>
            <h2 className={`mt-3 ${heading}`}>A global methodology. A local experience.</h2>
            <p className={`mt-5 ${body}`}>
              Adapt the TOF development framework to your language, coaching terminology, educational
              resources and national development programme.
            </p>
            <ul className="mt-5 space-y-2">
              {localisationBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionShell>

      {/* 06 — National insights */}
      <SectionShell id="insights" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>FROM INDIVIDUAL PLAYERS TO NATIONAL PROGRAMMES</p>
            <h2 className={`mt-3 ${heading}`}>Make development measurable at scale.</h2>
            <p className={`mt-5 ${body}`}>
              Connect participating clubs, coaches and players within a structured digital ecosystem,
              providing greater visibility into development across your programme.
            </p>
            <ul className="mt-5 space-y-2">
              {insightsBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <ProductScreenshot
            asset={FEDERATIONS_SCREENSHOTS.analytics}
            caption="Programme-wide insights"
          />
        </div>
      </SectionShell>

      {/* 07 — Coach education */}
      <SectionShell id="education" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>MORE THAN A TECHNOLOGY PARTNER</p>
          <h2 className={`mt-3 ${heading}`}>Build a shared coaching philosophy.</h2>
          <p className={`mt-5 ${body}`}>
            Support coach education and programme implementation through the TOF methodology,
            structured learning objectives and practical coaching resources.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-3 md:grid-cols-3">
          {educationBullets.map((item, i) => (
            <article key={item} className="bg-[#F3F3F5] p-5 text-center md:p-6">
              <p className="mx-auto inline-flex min-w-[2.75rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-xl font-semibold text-tof-yellow">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-tof-indigo">{item}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="/coaching-videos" className={textLink}>
            Discover TOF coaching content →
          </a>
        </div>
      </SectionShell>

      {/* 08 — Sports */}
      <section id="sports" className="scroll-mt-24 bg-[#F3F3F5] py-10 md:py-12">
        <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
            One methodology. Multiple disciplines.
          </h2>
          <p className="mt-2 text-sm text-tof-indigo/70 md:text-base">
            Sport-specific development frameworks and coaching resources.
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

      {/* 09 — Partnership process */}
      <SectionShell id="partnership" tone="yellow">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>BUILT FOR LONG-TERM DEVELOPMENT</p>
          <h2 className={`mt-3 ${heading}`}>From concept to national implementation.</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipSteps.map((step, i) => (
            <article
              key={step.n}
              className={`bg-white p-6 text-center md:p-7 ${
                i < partnershipSteps.length - 1 ? 'lg:border-r lg:border-tof-indigo/10' : ''
              }`}
            >
              <p className="mx-auto inline-flex min-w-[3.5rem] items-center justify-center bg-tof-indigo px-3 py-1.5 font-heading text-3xl font-semibold text-tof-yellow md:text-4xl">
                {step.n}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-tof-indigo">{step.title}</h3>
              <p className="mt-2 text-sm font-semibold text-tof-indigo/70">{step.text}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* 10 — Compact conversion */}
      <section
        id="discuss"
        ref={ctaRef}
        className="scroll-mt-24 bg-tof-yellow py-12 md:py-14"
      >
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>TOF FEDERATION</p>
          <h2 className={`mt-3 ${heading}`}>Build the future of player development.</h2>
          <p className={`mt-4 ${body}`}>
            Let&apos;s create a digital development ecosystem tailored to your federation.
          </p>
          <PartnershipCta
            className="mt-7 inline-flex items-center justify-center rounded-full bg-tof-indigo px-7 py-3.5 text-base font-semibold text-tof-yellow transition hover:bg-tof-indigo/90"
            dataAttr="conversion-banner"
          />
          <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-tof-indigo/55">
            Official KNLTB Youth Partner
          </p>
          <p className="mt-6 text-sm text-tof-indigo/70">
            Looking for club or coach solutions?{' '}
            <a href={GROW.href} className="font-semibold text-tof-indigo underline underline-offset-2">
              TOF Club
            </a>
            {' · '}
            <a href={START.href} className="font-semibold text-tof-indigo underline underline-offset-2">
              TOF Coach
            </a>
          </p>
        </div>
      </section>

      {showSticky && !modalOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-tof-indigo/10 bg-white/95 p-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-tof-indigo">{LEAD.name}</p>
              <p className="text-xs text-tof-indigo/60">{LEAD.priceLabel}</p>
            </div>
            <PartnershipCta
              className="shrink-0 rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
              dataAttr="sticky-mobile"
            >
              {LEAD.ctaShort}
            </PartnershipCta>
          </div>
        </div>
      ) : null}

      <EnquiryModal open={modalOpen} onClose={closeModal} preset="federation" />
    </div>
  );
};

export default FederationsPage;
