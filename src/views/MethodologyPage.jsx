'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { START, GROW, LEAD } from '@/data/pricing';
import { METHODOLOGY_SCREENSHOTS } from '@/data/methodologyScreenshots';
import { ProductScreenshot } from '@/components/coaches/ProductScreenshot';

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

const matrixPillars = [
  {
    title: 'Development phases',
    text: 'Organise development into recognisable stages.',
  },
  {
    title: 'Skill levels',
    text: "Understand the player's current abilities.",
  },
  {
    title: 'Learning objectives',
    text: 'Identify the skills players should work towards.',
  },
  {
    title: 'Player progression',
    text: 'Recognise mastered skills and introduce new challenges.',
  },
];

const pathwayBullets = [
  'Clear learning objectives.',
  'Individual development journeys.',
  'Challenges suited to current abilities.',
];

const workflow = [
  { n: '01', title: 'Understand', text: "Identify the player's current abilities and learning needs." },
  {
    n: '02',
    title: 'Develop',
    text: 'Connect learning objectives to purposeful coaching activities.',
  },
  {
    n: '03',
    title: 'Progress',
    text: 'Recognise mastered skills and introduce appropriate new challenges.',
  },
];

const playItems = [
  {
    title: 'Games with a purpose',
    text: 'Practise specific skills through structured games and challenges.',
    icon: '/icons/product-box.png',
  },
  {
    title: 'Visible challenges',
    text: 'Make learning objectives easier for players to understand.',
    icon: '/icons/product-doc.png',
  },
  {
    title: 'Practical coaching resources',
    text: 'Connect exercises, instructional videos and physical game formats to development objectives.',
    icon: '/icons/product-boek.png',
  },
];

const products = [
  {
    name: START.name,
    text: 'Bring structure and purpose to your individual coaching.',
    href: START.href,
    cta: 'Explore TOF Coach →',
  },
  {
    name: GROW.name,
    text: 'Connect your coaching team around a shared development framework.',
    href: GROW.href,
    cta: 'Explore TOF Club →',
  },
  {
    name: LEAD.name,
    text: 'Implement a customised development ecosystem across your organisation.',
    href: LEAD.href,
    cta: 'Explore TOF Federation →',
  },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

const faqs = [
  {
    q: 'What is the TOF methodology?',
    a: 'TOF is a structured approach to player development that connects individual abilities, learning objectives and purposeful coaching activities within a consistent development framework.',
  },
  {
    q: 'What is the TOF Matrix?',
    a: 'The TOF Matrix is the foundation of the methodology. It connects development phases, skill levels and learning objectives to help coaches understand and guide player progression.',
  },
  {
    q: 'How is TOF different from age-based development?',
    a: 'TOF focuses on demonstrated abilities and individual learning needs rather than relying on age alone to determine development objectives.',
  },
  {
    q: 'Does TOF replace Red, Orange and Green tennis?',
    a: 'No. TOF builds on established development stages by connecting them to structured learning objectives and individual skill progression.',
  },
  {
    q: 'Is TOF only for tennis?',
    a: 'The TOF development philosophy is applied across tennis, padel and wheelchair tennis, with resources adapted to each discipline.',
  },
  {
    q: 'Can different coaches use the same methodology?',
    a: 'Yes. TOF provides a shared development framework that supports coaching consistency while allowing individual coaches to adapt their activities to their players.',
  },
];

/** Conceptual skill profiles — not official assessment scores */
const SkillComparison = () => (
  <div className="grid gap-4 sm:grid-cols-2">
    {[
      {
        label: 'Player A',
        focus: 'Develop coordination',
        bars: [
          { name: 'Coordination', value: 35 },
          { name: 'Rally skills', value: 70 },
          { name: 'Match confidence', value: 55 },
        ],
      },
      {
        label: 'Player B',
        focus: 'Develop rally skills',
        bars: [
          { name: 'Coordination', value: 75 },
          { name: 'Rally skills', value: 40 },
          { name: 'Match confidence', value: 60 },
        ],
      },
    ].map((player) => (
      <article key={player.label} className="bg-white p-5 md:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tof-indigo/5">
            <Image src="/tennisbal.png" alt="" width={24} height={24} />
          </div>
          <div>
            <p className="font-heading text-lg font-semibold text-tof-indigo">{player.label}</p>
            <p className="text-sm font-semibold text-tof-indigo/70">{player.focus}</p>
          </div>
        </div>
        <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-tof-indigo/45">
          ILLUSTRATIVE SKILL PROFILE
        </p>
        <ul className="mt-4 space-y-3">
          {player.bars.map((bar) => (
            <li key={bar.name}>
              <div className="mb-1 flex justify-between text-xs font-semibold text-tof-indigo/70">
                <span>{bar.name}</span>
              </div>
              <div className="h-2 overflow-hidden bg-[#EEF0F5]">
                <div className="h-full bg-tof-indigo" style={{ width: `${bar.value}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </article>
    ))}
  </div>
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

const MethodologyPage = () => {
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
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>THE TOF METHODOLOGY</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Every player deserves a clear path to progress.
            </h1>
            <p className={`mt-6 ${body}`}>
              A structured approach to player development that connects individual abilities,
              learning objectives and purposeful coaching activities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#matrix" className={yellowButton} data-cta="hero-matrix">
                Discover the TOF Matrix
              </a>
              <a href="/platform" className={outlineButton} data-cta="hero-platform">
                Explore the TOF platform
              </a>
            </div>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <ProductScreenshot
              asset={METHODOLOGY_SCREENSHOTS.hero}
              caption="One framework. Individual journeys."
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

      {/* 03 — Skill-based development */}
      <SectionShell id="skill-based" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>A DIFFERENT APPROACH TO DEVELOPMENT</p>
            <h2 className={`mt-3 ${heading}`}>Same age. Different skills. Different needs.</h2>
            <p className={`mt-5 ${body}`}>
              Every player develops at their own pace. Age provides a useful starting point, but it
              doesn&apos;t tell the whole story.
            </p>
            <p className={`mt-4 ${body}`}>
              TOF helps coaches understand what players can already do, what they need to learn and
              which challenges should come next.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="bg-white p-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/45">
                  NOT SIMPLY
                </p>
                <p className="mt-2 font-heading text-lg font-semibold text-tof-indigo">
                  How old is this player?
                </p>
              </div>
              <div className="bg-tof-indigo p-4 text-white">
                <p className="text-xs font-semibold tracking-[0.14em] text-tof-yellow">BUT</p>
                <p className="mt-2 font-heading text-lg font-semibold text-white">
                  What can this player do, and what comes next?
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="mb-3 text-center text-sm font-semibold text-tof-indigo/60">
              Different abilities. Different learning objectives.
            </p>
            <SkillComparison />
          </div>
        </div>
      </SectionShell>

      {/* 04 — TOF Matrix */}
      <SectionShell id="matrix" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>THE FOUNDATION OF TOF</p>
          <h2 className={`mt-3 ${heading}`}>A clear framework for player development.</h2>
          <p className={`mt-5 ${body}`}>
            The TOF Matrix connects development phases, skill levels and learning objectives, giving
            coaches a structured reference for every player&apos;s development journey.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-4xl">
          <ProductScreenshot
            asset={METHODOLOGY_SCREENSHOTS.matrix}
            caption="The TOF Matrix"
          />
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {matrixPillars.map((item, i) => (
            <article key={item.title} className="bg-[#F3F3F5] p-5 text-center md:p-6">
              <p className="mx-auto inline-flex min-w-[2.75rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-xl font-semibold text-tof-yellow">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-heading text-base font-semibold text-tof-indigo">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="/platform#swirl" className={textLink}>
            Explore the interactive TOF Swirl →
          </a>
        </div>
      </SectionShell>

      {/* 05 — Individual pathways */}
      <SectionShell id="pathway" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>STRUCTURE WITH ROOM TO GROW</p>
            <h2 className={`mt-3 ${heading}`}>Development at the player&apos;s pace.</h2>
            <p className={`mt-5 ${body}`}>
              TOF builds on established youth tennis stages, including Red, Orange and Green, by
              connecting progression to demonstrated abilities and clear learning objectives.
            </p>
            <p className={`mt-4 ${body}`}>
              Players can develop at different speeds while working within a shared framework.
            </p>
            <ul className="mt-5 space-y-2">
              {pathwayBullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-tof-indigo/80 md:text-base">
                  <Image src="/icon-check.png" alt="" width={18} height={18} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <ProductScreenshot
            asset={METHODOLOGY_SCREENSHOTS.pathway}
            caption="Development at the player's pace"
          />
        </div>
      </SectionShell>

      {/* 06 — Coaching workflow */}
      <SectionShell id="workflow" tone="yellow">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>FROM OBJECTIVES TO ON-COURT LEARNING</p>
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

      {/* 07 — Learning through play */}
      <SectionShell id="play" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>STRUCTURED DEVELOPMENT. ENGAGING COACHING.</p>
          <h2 className={`mt-3 ${heading}`}>Serious development doesn&apos;t have to feel serious.</h2>
          <p className={`mt-5 ${body}`}>
            TOF brings learning objectives to life through games, challenges and practical coaching
            activities that make development engaging and enjoyable.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 md:grid-cols-3">
          {playItems.map((item) => (
            <article key={item.title} className="bg-[#F3F3F5] p-6 text-center md:p-7">
              <div className="mx-auto flex h-16 w-16 items-center justify-center">
                <Image src={item.icon} alt="" width={56} height={56} className="object-contain" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-tof-indigo">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center font-heading text-lg font-semibold text-tof-indigo md:text-xl">
          Every activity has a purpose. Every player has an opportunity to progress.
        </p>
        <div className="mt-6 text-center">
          <a href="/coaching-videos" className={textLink}>
            See the methodology in action →
          </a>
        </div>
      </SectionShell>

      {/* 08 — One shared methodology */}
      <SectionShell id="shared" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>CONSISTENCY WITHOUT LIMITING CREATIVITY</p>
          <h2 className={`mt-3 ${heading}`}>Different coaches. One development approach.</h2>
          <p className={`mt-5 ${body}`}>
            Give coaches a shared framework for understanding player development while allowing them
            to bring their own experience, creativity and personality to the court.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-3 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="flex flex-col bg-white p-6 md:p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">
                {product.name.toUpperCase()}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-tof-indigo">{product.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-tof-indigo/75">{product.text}</p>
              <a href={product.href} className={`${textLink} mt-5`}>
                {product.cta}
              </a>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* 09 — Sports */}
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

      {/* 10 — FAQs */}
      <SectionShell id="faq" tone="soft">
        <div className="mx-auto max-w-3xl">
          <p className={`${eyebrow} text-center`}>GOOD TO KNOW</p>
          <h2 className={`mt-3 text-center ${heading}`}>Understanding the TOF methodology.</h2>
          <div className="mt-8 space-y-2">
            {faqs.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="border border-tof-indigo/10 bg-white">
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
      <section className="scroll-mt-24 bg-tof-yellow py-12 md:py-14">
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>PUT THE METHODOLOGY INTO PRACTICE</p>
          <h2 className={`mt-3 ${heading}`}>Give every player a clear path to progress.</h2>
          <p className={`mt-4 ${body}`}>
            Discover the tools and resources that bring the TOF methodology to life.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/platform"
              className="inline-flex items-center justify-center rounded-full bg-tof-indigo px-6 py-3 text-sm font-semibold text-tof-yellow transition hover:bg-tof-indigo/90 md:px-7 md:py-3.5 md:text-base"
              data-cta="final-platform"
            >
              Explore the TOF platform
            </a>
            <a href="/licenses" className={outlineButton} data-cta="final-licenses">
              Find your TOF licence →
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

export default MethodologyPage;
