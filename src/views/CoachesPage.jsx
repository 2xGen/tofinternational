'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { START, GROW } from '@/data/pricing';
import { COACHES_SCREENSHOTS } from '@/data/coachesScreenshots';
import {
  ProductScreenshot,
  ScreenshotTabs,
} from '@/components/coaches/ProductScreenshot';

const eyebrow = 'text-xs font-semibold tracking-[0.18em] text-tof-indigo/70 sm:text-sm';
const eyebrowLight = 'text-xs font-semibold tracking-[0.18em] text-tof-yellow sm:text-sm';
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
    title: 'The TOF Matrix',
    text: 'A structured development framework for skill-based coaching.',
  },
  {
    title: 'Interactive TOF Swirl',
    text: 'Explore phases, levels and learning objectives visually.',
  },
  {
    title: 'Coaching video library',
    text: 'Practical videos connected to specific learning objectives.',
  },
  {
    title: 'Structured learning objectives',
    text: 'Know which skills players are working towards next.',
  },
  {
    title: 'Player development tools',
    text: 'Follow mastered skills and individual progression.',
  },
  {
    title: 'Personal coaching account',
    text: 'Your methodology and resources in one digital platform.',
  },
];

const matrixBullets = [
  'Identify relevant learning objectives.',
  'Choose challenges suited to each player.',
  'Know what to work on next.',
];

const videoBullets = [
  'Prepare purposeful training sessions.',
  'Discover new exercises and coaching activities.',
  'Bring more variety to your coaching.',
];

const progressBullets = [
  'Track mastered levels and learning objectives.',
  'Follow individual player progress.',
  'Identify appropriate next steps.',
];

const workflow = [
  { n: '01', title: 'Understand', text: 'Identify current abilities.' },
  { n: '02', title: 'Develop', text: 'Find the right activities.' },
  { n: '03', title: 'Progress', text: 'Track mastered skills.' },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

const pricingIncludes = [
  'TOF Matrix & development methodology',
  'Interactive Swirl and structured list view',
  'Skill levels and learning objectives',
  'Coaching video library',
  'Player development and progress tracking',
  'Personal English-language coaching account',
  'Ongoing platform and content updates',
];

const faqs = [
  {
    q: 'What is included in TOF Coach?',
    a: 'Access to the TOF Matrix, interactive Swirl, coaching videos, structured learning objectives, individual player development tools and ongoing platform updates.',
  },
  {
    q: 'How much does TOF Coach cost?',
    a: '$120 USD per year, equivalent to $10 per month. Payment is made annually.',
  },
  {
    q: 'What language is the platform available in?',
    a: 'The international TOF platform is available in English.',
  },
  {
    q: 'Does TOF Coach include physical coaching equipment?',
    a: 'No. TOF Coach is a digital coaching licence. Physical TOF coaching formats and equipment are available separately.',
  },
  {
    q: 'Can I share my licence with other coaches?',
    a: 'TOF Coach is a personal coaching licence. Clubs and academies looking for a shared coaching environment can explore TOF Club.',
  },
];

const CheckoutCta = ({ className = yellowButton, children, dataAttr }) => (
  <a href={START.checkoutHref} className={className} data-cta={dataAttr || 'checkout'}>
    {children || START.ctaLabel}
  </a>
);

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

const CoachesPage = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [showSticky, setShowSticky] = useState(false);
  const pricingRef = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    const pricingEl = pricingRef.current;
    const heroEl = heroRef.current;
    if (!pricingEl || !heroEl) return undefined;

    let heroVisible = true;
    let pricingVisible = false;

    const update = () => setShowSticky(!heroVisible && !pricingVisible);

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );
    const pricingObs = new IntersectionObserver(
      ([entry]) => {
        pricingVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.2 },
    );

    heroObs.observe(heroEl);
    pricingObs.observe(pricingEl);
    return () => {
      heroObs.disconnect();
      pricingObs.disconnect();
    };
  }, []);

  return (
    <div className="bg-white pt-20 text-tof-indigo">
      {/* 01 — Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>TOF COACH · INDIVIDUAL COACHING LICENCE</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Coach smarter. Develop better players.
            </h1>
            <p className={`mt-6 ${body}`}>
              The TOF Matrix, coaching videos and player development tools — all in one digital
              coaching platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CheckoutCta dataAttr="hero-primary" />
              <a href="#product" className={outlineButton} data-cta="hero-explore">
                Explore the platform
              </a>
            </div>
            <p className="mt-4 text-sm font-semibold text-tof-indigo/60">{START.equivalentNote}</p>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <ProductScreenshot
              asset={COACHES_SCREENSHOTS.hero}
              caption="TOF Sports platform"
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

      {/* 03 — What's included */}
      <SectionShell id="toolkit" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>YOUR DIGITAL COACHING TOOLKIT</p>
          <h2 className={`mt-3 ${heading}`}>One subscription. Everything connected.</h2>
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
          <CheckoutCta dataAttr="toolkit">Get access for $120/year</CheckoutCta>
        </div>
      </SectionShell>

      {/* 04 — Matrix & Swirl combined */}
      <SectionShell id="product" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>THE TOF MATRIX & SWIRL</p>
          <h2 className={`mt-3 ${heading}`}>Same age. Different skills. Different needs.</h2>
          <p className={`mt-5 ${body}`}>
            Every player develops differently. The TOF Matrix connects development phases, skill
            levels and learning objectives — and the interactive Swirl lets you explore that
            framework visually.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <ul className="space-y-2">
              {matrixBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-heading text-lg font-semibold text-tof-indigo">
              Less guesswork. More direction.
            </p>
            <a href="/methodology" className={`${textLink} mt-3`}>
              Discover the TOF methodology →
            </a>
            <div className="mt-6">
              <ProductScreenshot asset={COACHES_SCREENSHOTS.matrix} caption="The TOF Matrix" />
            </div>
          </div>

          <div>
            <ScreenshotTabs
              initialId="swirl"
              tabs={[
                {
                  id: 'swirl',
                  label: 'Interactive Swirl',
                  asset: COACHES_SCREENSHOTS.swirl,
                  caption: 'Interactive TOF Swirl',
                },
                {
                  id: 'list',
                  label: 'Structured list view',
                  asset: COACHES_SCREENSHOTS.listView,
                  caption: 'Structured list view',
                },
              ]}
            />
            <a href="#pricing" className={`${textLink} mt-4`} data-cta="swirl-explore">
              Explore the TOF platform →
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 05 — Video library */}
      <SectionShell id="videos" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>COACHING VIDEO LIBRARY</p>
            <h2 className={`mt-3 ${heading}`}>Know how to teach it.</h2>
            <p className={`mt-5 ${body}`}>
              Access practical coaching videos directly linked to the TOF learning objectives. Find
              the right exercises for the skills your players need to develop.
            </p>
            <ul className="mt-5 space-y-2">
              {videoBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a href="/coaching-videos" className={textLink} data-cta="videos">
                Watch free coaching videos →
              </a>
              <p className="mt-2 text-sm font-semibold text-tof-indigo/60">
                Included in your TOF Coach subscription.
              </p>
            </div>
          </div>
          <ProductScreenshot
            asset={COACHES_SCREENSHOTS.videoLibrary}
            caption="Coaching video library"
          />
        </div>
      </SectionShell>

      {/* 06 — Player development & dashboard */}
      <SectionShell id="development" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <ProductScreenshot
              asset={COACHES_SCREENSHOTS.playerDevelopment}
              caption="Player development"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={eyebrow}>PLAYER DEVELOPMENT</p>
            <h2 className={`mt-3 ${heading}`}>Make progress visible.</h2>
            <p className={`mt-5 ${body}`}>
              Follow mastered skills, understand how your players develop and identify the next
              challenge — all within your personal coaching account.
            </p>
            <ul className="mt-5 space-y-2">
              {progressBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-heading text-lg font-semibold text-tof-indigo">
              Turn every training session into a step forward.
            </p>
            <a href={START.checkoutHref} className={`${textLink} mt-4`} data-cta="development">
              Get your personal TOF account →
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 07 — Workflow (visual) */}
      <SectionShell id="how-it-works" tone="yellow">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>HOW IT WORKS</p>
          <h2 className={`mt-3 ${heading}`}>Understand. Develop. Progress.</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-0 md:grid-cols-3">
          {workflow.map((step, i) => (
            <article
              key={step.n}
              className={`bg-white p-6 text-center md:p-8 ${
                i < workflow.length - 1 ? 'md:border-r md:border-tof-indigo/10' : ''
              }`}
            >
              <p className="mx-auto inline-flex min-w-[3.5rem] items-center justify-center bg-tof-indigo px-3 py-1.5 font-heading text-3xl font-semibold text-tof-yellow md:text-4xl">
                {step.n}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-tof-indigo">{step.title}</h3>
              <p className="mt-2 text-sm font-semibold text-tof-indigo/70">{step.text}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* 08 — Sports strip */}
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

      {/* 09 — Ambassador */}
      <SectionShell id="ambassador" tone="white" className="!py-10 md:!py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden bg-[#F3F3F5] sm:h-32 sm:w-32">
            <Image
              src="/portraits/ruben-neyens.png"
              alt="Ruben Neyens, TOF Sports Ambassador"
              fill
              className="object-cover object-top"
              sizes="128px"
            />
          </div>
          <div>
            <p className={eyebrow}>TOF SPORTS AMBASSADOR</p>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
              Meet Ruben Neyens.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-tof-indigo/75 md:text-base">
              Supporting the international development of TOF Sports and our mission to give every
              player a clear path to progress.
            </p>
            <a href="/ambassadors/ruben-neyens" className={`${textLink} mt-3`}>
              Meet our ambassador →
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 10 — Pricing */}
      <section
        id="pricing"
        ref={pricingRef}
        className="scroll-mt-24 bg-tof-indigo py-14 text-white md:py-20"
      >
        <div className="container mx-auto max-w-xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-semibold text-white md:text-4xl">
              Your complete coaching toolkit.
            </h2>
            <p className="mt-3 text-base text-white/75">One subscription. Everything connected.</p>
          </div>

          <article className="mt-8 bg-white p-7 text-tof-indigo md:p-9">
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">{START.name}</p>
            <p className="mt-1 text-sm font-semibold text-tof-indigo/70">Individual coaching licence</p>
            <div className="mt-4 flex items-end gap-2">
              <p className="font-heading text-5xl font-semibold text-tof-indigo md:text-6xl">
                {START.priceDisplay}
              </p>
              <p className="pb-2 text-lg font-semibold text-tof-indigo/70">{START.periodLabel}</p>
            </div>
            <p className="mt-2 text-sm font-semibold text-tof-indigo/70">
              Equivalent to $10/month, billed annually.
            </p>

            <h3 className="mt-7 font-heading text-base font-semibold text-tof-indigo">
              What&apos;s included
            </h3>
            <ul className="mt-3 space-y-2">
              {pricingIncludes.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-tof-indigo/80">
                  <Image src="/icon-check.png" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <CheckoutCta
              className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-tof-yellow px-6 py-3.5 text-base font-semibold text-tof-indigo transition hover:bg-tof-yellow/90"
              dataAttr="pricing-primary"
            />
            <p className="mt-3 text-center text-xs text-tof-indigo/60">
              One annual payment. One personal coaching licence.
            </p>
          </article>

          <p className="mt-6 text-center text-sm text-white/70">
            Coaching with a team?{' '}
            <a href={GROW.href} className="font-semibold text-tof-yellow underline underline-offset-2">
              Explore TOF Club →
            </a>
          </p>
        </div>
      </section>

      {/* 11 — FAQs */}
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

      {/* 12 — Final CTA */}
      <section className="bg-tof-yellow py-12 md:py-14">
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold text-tof-indigo md:text-4xl">
            Ready to coach smarter?
          </h2>
          <p className="mt-3 text-base text-tof-indigo/80">
            Give every player a clear path to progress.
          </p>
          <CheckoutCta className={`${indigoButton} mt-6`} dataAttr="final-cta" />
          <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-tof-indigo/55">
            Official KNLTB Youth Partner
          </p>
        </div>
      </section>

      {showSticky ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-tof-indigo/10 bg-white/95 p-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-tof-indigo">{START.name}</p>
              <p className="text-xs text-tof-indigo/60">{START.priceLabel}</p>
            </div>
            <CheckoutCta
              className="shrink-0 rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
              dataAttr="sticky-mobile"
            >
              {START.ctaShort}
            </CheckoutCta>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CoachesPage;
