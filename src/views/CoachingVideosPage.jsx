'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { START, GROW } from '@/data/pricing';
import {
  FREE_COACHING_VIDEOS,
  PREMIUM_LIBRARY_PREVIEWS,
  COACHING_VIDEO_IMAGES,
  STAGE_COLORS,
} from '@/data/coachingVideos';
import PhotoFrame from '@/components/about/PhotoFrame';
import VideoCard from '@/components/coaching-videos/VideoCard';
import VideoPlayerModal from '@/components/coaching-videos/VideoPlayerModal';
import UnlockModal from '@/components/coaching-videos/UnlockModal';
import PhasePathway from '@/components/coaching-videos/PhasePathway';
import PartnerLogos, { PARTNER_TRUST_LINE } from '@/components/PartnerLogos';
import { RED_TENNIS_PHASES, TENNIS_PHASE_NAMES } from '@/data/coachingTopics';

const eyebrow = 'text-xs font-semibold tracking-[0.18em] text-tof-indigo/70 sm:text-sm';
const heading =
  'font-heading text-3xl font-semibold tracking-tight text-tof-indigo md:text-4xl lg:text-[2.75rem]';
const body = 'text-base leading-relaxed text-tof-indigo/80 md:text-lg md:leading-8';
const yellowButton =
  'inline-flex items-center justify-center rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 md:px-7 md:py-3.5 md:text-base';
const outlineButton =
  'inline-flex items-center justify-center rounded-full border-2 border-tof-indigo bg-transparent px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-indigo hover:text-tof-yellow md:px-7 md:py-3.5 md:text-base';
const indigoButton =
  'inline-flex items-center justify-center rounded-full bg-tof-indigo px-6 py-3 text-sm font-semibold text-tof-yellow transition hover:bg-tof-indigo/90 md:px-7 md:py-3.5 md:text-base';
const textLink =
  'inline-flex font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4 transition hover:text-tof-indigo/80';

const STAGE_ORDER = { red: 0, orange: 1, green: 2 };

const purposeSteps = [
  {
    title: 'Know what to teach',
    text: 'Identify appropriate learning objectives through the TOF Matrix.',
  },
  {
    title: 'Know how to teach it',
    text: 'Find practical coaching videos connected to those objectives.',
  },
  {
    title: 'See the progress',
    text: 'Follow mastered skills and identify the next development challenge.',
  },
];

const stageCards = [
  {
    stage: 'red',
    title: 'Red tennis coaching videos',
    text: 'Introduce young players to fundamental tennis skills through playful activities, coordination exercises and purposeful practice suited to their development.',
  },
  {
    stage: 'orange',
    title: 'Orange tennis coaching videos',
    text: 'Support developing players as they build rally skills, improve movement and become more confident in game situations.',
  },
  {
    stage: 'green',
    title: 'Green tennis coaching videos',
    text: 'Help players develop more advanced skills, movement and tactical understanding as they progress towards full-court tennis.',
  },
];

const toolkit = [
  {
    title: 'Interactive TOF Swirl',
    text: 'Explore development phases, levels and learning objectives.',
  },
  {
    title: 'Coaching video library',
    text: 'Find instructional resources connected to specific development objectives.',
  },
  {
    title: 'Player development tools',
    text: 'Follow mastered skills and individual progression.',
  },
];

const pricingIncludes = [
  'Complete coaching video library.',
  'TOF Matrix and interactive Swirl.',
  'Structured learning objectives.',
  'Player development tools.',
  'Personal digital coaching account.',
  'Ongoing platform updates.',
];

const faqs = [
  {
    q: 'Are the TOF tennis coaching videos free?',
    a: 'Three sample coaching videos are available for free on this website, covering Phase 1, Level 1 of Red, Orange and Green tennis. The complete coaching video library is available through a TOF licence.',
  },
  {
    q: 'Where can I watch the complete coaching video library?',
    a: 'The complete library is available within the TOF app. TOF Coach subscribers can access the coaching videos through their personal account.',
  },
  {
    q: 'What types of tennis coaching videos are available?',
    a: 'The TOF library contains instructional coaching resources connected to structured development objectives, including areas such as tennis skills, footwork and starting the point.',
  },
  {
    q: 'Are the videos suitable for junior tennis coaching?',
    a: 'Yes. Youth player development is central to the TOF methodology, with coaching resources connected to development stages and individual learning objectives.',
  },
  {
    q: 'Are the videos organised by Red, Orange and Green tennis?',
    a: 'Yes. The tennis coaching resources are connected to development stages, phases, levels and learning objectives within the TOF framework.',
  },
  {
    q: 'How are TOF videos different from regular tennis drills?',
    a: 'TOF connects coaching activities to a structured development framework. Rather than simply collecting exercises, coaches can select resources based on the skills and learning objectives their players are working towards.',
  },
  {
    q: 'How much does access to the full coaching video library cost?',
    a: 'TOF Coach costs $120 per year, equivalent to $10 per month billed annually. The subscription includes the coaching video library and the wider individual coaching platform.',
  },
  {
    q: 'Can clubs and academies access the coaching videos?',
    a: 'Yes. TOF Club provides a shared coaching environment for clubs and academies, combining coaching resources with player development and organisation management tools.',
  },
];

const filters = [
  { id: 'all', label: 'All videos' },
  { id: 'red', label: 'Tennis Red' },
  { id: 'orange', label: 'Tennis Orange' },
  { id: 'green', label: 'Tennis Green' },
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

const CoachingVideosPage = () => {
  const [playing, setPlaying] = useState(null);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(-1);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  const openUnlock = useCallback(() => {
    setUnlockOpen(true);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'coaching_locked_video_click' });
    }
  }, []);

  const onSelectVideo = useCallback(
    (video) => {
      if (video.access === 'free' && video.vimeoId) {
        setPlaying(video);
        return;
      }
      openUnlock();
    },
    [openUnlock],
  );

  const setStageFilter = useCallback((stage) => {
    setFilter(stage);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'coaching_stage_filter', stage });
    }
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  /** Stage filters show L1 (free) + L2–L3 (premium) together */
  const libraryVideos = useMemo(() => {
    const combined = [...FREE_COACHING_VIDEOS, ...PREMIUM_LIBRARY_PREVIEWS];
    const list =
      filter === 'all' ? combined : combined.filter((v) => v.stage === filter);
    return [...list].sort((a, b) => {
      const stageDiff = (STAGE_ORDER[a.stage] ?? 99) - (STAGE_ORDER[b.stage] ?? 99);
      if (stageDiff !== 0) return stageDiff;
      return (a.level || 0) - (b.level || 0);
    });
  }, [filter]);

  return (
    <div className="bg-white pt-20 text-tof-indigo">
      {/* 01 — Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-white pb-10 pt-8 md:pb-14 md:pt-10">
        <div className="container mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14 lg:px-8">
          <div>
            <p className={eyebrow}>THE TOF TENNIS COACHING VIDEO LIBRARY</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Tennis coaching videos for every stage of development.
            </h1>
            <p className={`mt-6 ${body}`}>
              Discover practical Red, Orange and Green tennis drills and coaching videos connected
              to clear learning objectives.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#free-videos" className={yellowButton} data-cta="hero-free">
                Watch free coaching videos
              </a>
              <a href="#pricing" className={outlineButton} data-cta="hero-unlock">
                Unlock the full library →
              </a>
            </div>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <div className="relative">
              <PhotoFrame
                asset={COACHING_VIDEO_IMAGES.hero}
                caption="Practical tennis coaching videos"
                priority
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-tof-yellow text-tof-indigo shadow-lg">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                  </svg>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02 — Trust */}
      <section className="bg-tof-indigo py-8 md:py-10">
        <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6">
          <PartnerLogos logoClassName="h-14 md:h-16" />
          <p className="mt-2 text-base font-semibold text-white md:text-lg">
            {PARTNER_TRUST_LINE}
          </p>
        </div>
      </section>

      {/* 03 — Free videos */}
      <SectionShell id="free-videos" tone="soft">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>EXPERIENCE TOF FOR FREE</p>
          <h2 className={`mt-3 ${heading}`}>Three development stages. Three free coaching videos.</h2>
          <p className={`mt-5 ${body}`}>
            Explore a sample of the TOF coaching video library and discover how structured learning
            objectives translate into practical on-court activities.
          </p>
          <p className="mt-3 text-sm font-semibold text-tof-indigo/60">No account required.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_COACHING_VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} />
          ))}
        </div>
      </SectionShell>

      {/* 04 — Premium library */}
      <SectionShell id="library" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>UNLOCK THE COMPLETE TOF EXPERIENCE</p>
          <h2 className={`mt-3 ${heading}`}>More than a collection of tennis drills.</h2>
          <p className={`mt-5 ${body}`}>
            Explore coaching videos connected to development phases, skill levels and learning
            objectives across Red, Orange and Green tennis.
          </p>
          <p className="mt-3 text-sm font-semibold text-tof-indigo/60">
            Phase 1, Level 1 is free to watch. Levels 2 and 3 are available in the TOF app.
          </p>
        </div>

        <div
          className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter by development stage"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-tof-indigo text-tof-yellow'
                    : 'bg-tof-indigo/5 text-tof-indigo hover:bg-tof-indigo/10'
                }`}
                data-cta="stage-filter"
                data-stage={item.id}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {libraryVideos.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} />
          ))}
        </div>

        <PhasePathway
          key={filter}
          stage={filter}
          phases={filter === 'orange' || filter === 'green' ? TENNIS_PHASE_NAMES : RED_TENNIS_PHASES}
        />
      </SectionShell>

      {/* 05 — Purpose */}
      <SectionShell id="purpose" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>CONNECTED TO THE TOF METHODOLOGY</p>
            <h2 className={`mt-3 ${heading}`}>The right exercise for the right development objective.</h2>
            <p className={`mt-5 ${body}`}>
              Great coaching is about more than finding new tennis drills. Every player has different
              abilities, learning needs and development objectives.
            </p>
            <p className={`mt-4 ${body}`}>
              The TOF video library connects practical coaching activities to a structured
              development framework, helping coaches choose exercises that support what their
              players need to learn next.
            </p>
            <div className="mt-6 space-y-3">
              {purposeSteps.map((step, i) => (
                <article key={step.title} className="bg-white p-4 md:p-5">
                  <p className="inline-flex min-w-[2.5rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-base font-semibold text-tof-yellow">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-tof-indigo">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{step.text}</p>
                </article>
              ))}
            </div>
            <a href="/methodology" className={`${textLink} mt-6`}>
              Discover the TOF methodology →
            </a>
          </div>
          <PhotoFrame
            asset={COACHING_VIDEO_IMAGES.connectedObjective}
            caption="Learning objective connected to coaching video"
          />
        </div>
      </SectionShell>

      {/* 06 — By stage (SEO) */}
      <SectionShell id="stages" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>BUILT FOR YOUTH TENNIS</p>
          <h2 className={`mt-3 ${heading}`}>Coaching resources that grow with your players.</h2>
          <p className={`mt-5 ${body}`}>
            Young tennis players develop different skills as they progress through Red, Orange and
            Green tennis. TOF connects each development stage with structured learning objectives
            and practical coaching resources.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
          {stageCards.map((card) => {
            const stage = STAGE_COLORS[card.stage];
            return (
              <article key={card.stage} className="flex flex-col bg-[#F3F3F5] p-6 md:p-7">
                <span className={`inline-flex w-fit px-3 py-1 text-xs font-semibold text-white ${stage.bg}`}>
                  {stage.label}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-tof-indigo">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-tof-indigo/75">{card.text}</p>
                <button
                  type="button"
                  onClick={() => setStageFilter(card.stage)}
                  className={`${textLink} mt-5`}
                  data-cta={`explore-${card.stage}`}
                >
                  Explore {stage.short} tennis videos →
                </button>
              </article>
            );
          })}
        </div>
      </SectionShell>

      {/* 07 — Toolkit */}
      <SectionShell id="toolkit" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>YOUR COMPLETE DIGITAL COACHING TOOLKIT</p>
            <h2 className={`mt-3 ${heading}`}>Everything you need to coach with purpose.</h2>
            <p className={`mt-5 ${body}`}>
              The coaching video library is part of the wider TOF platform, connecting instructional
              content with the TOF Matrix, interactive Swirl and individual player development.
            </p>
            <div className="mt-6 space-y-3">
              {toolkit.map((item, i) => (
                <article key={item.title} className="bg-white p-4 md:p-5">
                  <p className="inline-flex min-w-[2.5rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-base font-semibold text-tof-yellow">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-tof-indigo">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </article>
              ))}
            </div>
            <a href="/platform" className={`${textLink} mt-6`}>
              Explore the TOF platform →
            </a>
          </div>
          <PhotoFrame
            asset={COACHING_VIDEO_IMAGES.appLibrary}
            caption="TOF app coaching video library"
          />
        </div>
      </SectionShell>

      {/* 08 — Pricing */}
      <section id="pricing" className="scroll-mt-24 bg-tof-indigo py-14 text-white md:py-16">
        <div className="container mx-auto max-w-xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow">UNLOCK TOF COACH</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-white md:text-4xl">
              A complete coaching toolkit. One subscription.
            </h2>
            <p className="mt-4 text-base text-white/75">
              Access the full TOF coaching video library and the digital tools that connect learning
              objectives, coaching activities and player development.
            </p>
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
            <p className="mt-2 text-sm font-semibold text-tof-indigo/70">{START.equivalentNote}</p>

            <h3 className="mt-7 font-heading text-base font-semibold text-tof-indigo">Included</h3>
            <ul className="mt-3 space-y-2">
              {pricingIncludes.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-tof-indigo/80">
                  <Image src="/icon-check.png" alt="" width={16} height={16} className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={START.checkoutHref}
              className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-tof-yellow px-6 py-3.5 text-base font-semibold text-tof-indigo transition hover:bg-tof-yellow/90"
              data-cta="pricing-checkout"
            >
              Unlock the full library
            </a>
            <a
              href={START.href}
              className="mt-4 inline-flex w-full items-center justify-center text-sm font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4"
              data-cta="pricing-explore-coach"
            >
              Explore everything included in TOF Coach →
            </a>
          </article>

          <PartnerLogos className="mt-5" logoClassName="h-11" />
          <p className="mt-4 text-center text-sm text-white/70">
            Coaching with a team?{' '}
            <a href={GROW.href} className="font-semibold text-tof-yellow underline underline-offset-2">
              Explore TOF Club →
            </a>
          </p>
        </div>
      </section>

      {/* 09 — FAQs */}
      <SectionShell id="faq" tone="white">
        <div className="mx-auto max-w-3xl">
          <p className={`${eyebrow} text-center`}>GOOD TO KNOW</p>
          <h2 className={`mt-3 text-center ${heading}`}>Coaching video library FAQ.</h2>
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

      {/* 10 — Final CTA */}
      <section className="scroll-mt-24 bg-tof-yellow py-12 md:py-14">
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>DEVELOP THE NEXT GENERATION</p>
          <h2 className={`mt-3 ${heading}`}>Better coaching starts with a clear objective.</h2>
          <p className={`mt-4 ${body}`}>
            Give every player a clear path to progress with the TOF methodology and coaching video
            library.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={START.checkoutHref} className={indigoButton} data-cta="final-checkout">
              Get started — $120/year
            </a>
            <a href={START.href} className={outlineButton} data-cta="final-coach">
              Explore TOF Coach →
            </a>
          </div>
          <PartnerLogos tone="dark" className="mt-5" logoClassName="h-11" />
        </div>
      </section>

      <VideoPlayerModal video={playing} open={Boolean(playing)} onClose={() => setPlaying(null)} />
      <UnlockModal open={unlockOpen} onClose={() => setUnlockOpen(false)} />
    </div>
  );
};

export default CoachingVideosPage;
