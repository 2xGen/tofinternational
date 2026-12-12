'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ABOUT_IMAGES, ABOUT_TEAM_MEMBERS } from '@/data/aboutImages';
import PhotoFrame from '@/components/about/PhotoFrame';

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

const missionCards = [
  {
    title: 'Enjoy the game',
    text: 'Create positive sporting experiences that encourage children to stay active.',
  },
  {
    title: 'Develop with purpose',
    text: 'Give every player clear learning objectives and appropriate challenges.',
  },
  {
    title: 'Grow with confidence',
    text: 'Make progress visible and celebrate individual development.',
  },
];

const tofLetters = [
  {
    letter: 'T',
    title: 'Training',
    text: 'Practical activities that make learning engaging and enjoyable.',
  },
  {
    letter: 'O',
    title: 'Objectives',
    text: 'Clear development goals that give every training session direction.',
  },
  {
    letter: 'F',
    title: 'Framework',
    text: 'A shared structure that connects coaches, players and development pathways.',
  },
];

const playLearnEarn = [
  {
    key: 'play',
    title: 'Play',
    text: 'Enjoy sport, take part in challenges and spend more time on court.',
    image: ABOUT_IMAGES.play,
  },
  {
    key: 'learn',
    title: 'Learn',
    text: 'Build skills and confidence through structured learning objectives.',
    image: ABOUT_IMAGES.learn,
  },
  {
    key: 'earn',
    title: 'Earn',
    text: 'Recognise participation and effort through TOF Score.',
    image: ABOUT_IMAGES.earn,
  },
];

const expertise = [
  {
    title: 'Coaching & player development',
    text: 'Practical knowledge from real coaching environments.',
  },
  {
    title: 'Sport-specific expertise',
    text: 'Specialist knowledge across tennis, padel and wheelchair tennis.',
  },
  {
    title: 'Digital innovation',
    text: 'Technology that makes structured development easier to implement.',
  },
];

const sports = ['Tennis', 'Padel', 'Wheelchair tennis'];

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

const TeamMemberCard = ({ member }) => (
  <article className="bg-white p-5 text-center md:p-6">
    <div className="relative mx-auto h-28 w-28 overflow-hidden bg-[#F3F3F5]">
      {member.portraitSrc ? (
        <Image
          src={member.portraitSrc}
          alt={member.name}
          fill
          className="object-cover object-top"
          sizes="112px"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-xs font-semibold text-tof-indigo/40">
          Portrait
        </div>
      )}
    </div>
    <h3 className="mt-4 font-heading text-lg font-semibold text-tof-indigo">{member.name}</h3>
    <p className="mt-1 text-sm font-semibold text-tof-indigo/60">{member.role}</p>
    {member.bio ? (
      <p className="mt-3 text-sm leading-relaxed text-tof-indigo/75">{member.bio}</p>
    ) : null}
    {member.linkedIn ? (
      <a
        href={member.linkedIn}
        target="_blank"
        rel="noopener noreferrer"
        className={`${textLink} mt-3 text-sm`}
      >
        LinkedIn →
      </a>
    ) : null}
  </article>
);

const AboutPage = () => {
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
            <p className={eyebrow}>ABOUT TOF SPORTS</p>
            <h1 className={`mt-4 ${heading} lg:text-[3rem] lg:leading-[1.1]`}>
              Built for the next generation of players.
            </h1>
            <p className={`mt-6 ${body}`}>
              We believe every young player deserves the opportunity to learn, enjoy sport and
              develop at their own pace.
            </p>
            <p className={`mt-4 ${body}`}>
              TOF brings coaching, structured development and playful learning together.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="/methodology" className={yellowButton} data-cta="hero-methodology">
                Discover our methodology
              </a>
              <a href="/platform" className={outlineButton} data-cta="hero-platform">
                Explore the TOF platform →
              </a>
            </div>
          </div>
          <motion.div style={{ y: heroImageY }} className="relative will-change-transform">
            <PhotoFrame
              asset={ABOUT_IMAGES.hero}
              caption="Youth development — young players on court"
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

      {/* 03 — Our story */}
      <SectionShell id="story" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>FROM THE NETHERLANDS TO THE WORLD</p>
            <h2 className={`mt-3 ${heading}`}>A practical idea. A bigger ambition.</h2>
            <p className={`mt-5 ${body}`}>
              TOF Sports started in the Netherlands with a simple ambition: make youth sport more
              structured, engaging and enjoyable.
            </p>
            <p className={`mt-4 ${body}`}>
              What began with practical coaching formats has grown into a development methodology
              supported by educational resources and digital tools.
            </p>
            <p className={`mt-4 ${body}`}>
              Today, we are bringing that approach to coaches, clubs and federations worldwide.
            </p>
          </div>
          <PhotoFrame asset={ABOUT_IMAGES.story} caption="The origins of TOF Sports" />
        </div>
      </SectionShell>

      {/* 04 — Our mission */}
      <SectionShell id="mission" tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>YOUTH DEVELOPMENT COMES FIRST</p>
          <h2 className={`mt-3 ${heading}`}>More than a weekly training session.</h2>
          <p className={`mt-5 ${body}`}>
            We want young players to enjoy sport, build confidence, develop their abilities and stay
            motivated to keep playing.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 md:grid-cols-3">
          {missionCards.map((item, i) => (
            <article key={item.title} className="bg-[#F3F3F5] p-6 text-center md:p-7">
              <p className="mx-auto inline-flex min-w-[2.75rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-xl font-semibold text-tof-yellow">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-tof-indigo">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      {/* 05 — Training · Objectives · Framework */}
      <SectionShell id="tof" tone="indigo">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-tof-yellow">
            TRAINING · OBJECTIVES · FRAMEWORK
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-[2.75rem]">
            Structure with a purpose.
          </h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 md:grid-cols-3">
          {tofLetters.map((item) => (
            <article key={item.letter} className="bg-white p-6 text-center md:p-8">
              <p className="mx-auto inline-flex h-16 w-16 items-center justify-center bg-tof-indigo font-heading text-4xl font-semibold leading-none text-tof-yellow md:h-20 md:w-20 md:text-5xl">
                {item.letter}
              </p>
              <h3 className="mt-4 font-heading text-2xl font-semibold text-tof-indigo">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-tof-indigo/70">
                {item.text}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="/methodology"
            className="inline-flex font-semibold text-tof-yellow underline decoration-tof-yellow/40 decoration-2 underline-offset-4 transition hover:decoration-tof-yellow"
          >
            Discover the TOF methodology →
          </a>
        </div>
      </SectionShell>

      {/* 06 — Play. Learn. Earn. */}
      <SectionShell id="philosophy" tone="yellow">
        <div className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>OUR PHILOSOPHY</p>
          <h2 className={`mt-3 ${heading}`}>Serious development doesn&apos;t have to feel serious.</h2>
          <p className={`mt-5 ${body}`}>
            Children develop through play, purposeful practice and positive experiences.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
          {playLearnEarn.map((item) => (
            <article key={item.key} className="overflow-hidden bg-white">
              <PhotoFrame asset={item.image} rounded={false} />
              <div className="p-5 text-center md:p-6">
                <h3 className="font-heading text-2xl font-semibold text-tof-indigo">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-tof-indigo/70">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center font-heading text-xl font-semibold text-tof-indigo md:text-2xl">
          More playing. More learning. More motivation.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center text-xs font-semibold text-tof-indigo/55">
          TOF Score availability depends on programme and licence.
        </p>
        <div className="mt-6 text-center">
          <a href="/coaching-videos" className={textLink}>
            Discover our coaching resources →
          </a>
        </div>
      </SectionShell>

      {/* 07 — People behind TOF */}
      <SectionShell id="people" tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>BUILT BY COACHES. DEVELOPED THROUGH COLLABORATION.</p>
            <h2 className={`mt-3 ${heading}`}>Different expertise. One shared mission.</h2>
            <p className={`mt-5 ${body}`}>
              TOF brings together practical coaching experience, sport-specific expertise and digital
              innovation to support the next generation of players.
            </p>
            <div className="mt-6 space-y-3">
              {expertise.map((item, i) => (
                <article key={item.title} className="bg-[#F3F3F5] p-4 md:p-5">
                  <p className="inline-flex min-w-[2.5rem] items-center justify-center bg-tof-indigo px-2 py-1 font-heading text-base font-semibold text-tof-yellow">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-tof-indigo">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-tof-indigo/75">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <PhotoFrame asset={ABOUT_IMAGES.team} caption="The people behind TOF Sports" />
        </div>

        {ABOUT_TEAM_MEMBERS.length > 0 ? (
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_TEAM_MEMBERS.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        ) : null}
      </SectionShell>

      {/* 08 — Ambassador */}
      <SectionShell id="ambassador" tone="soft" className="!py-10 md:!py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden bg-white sm:h-32 sm:w-32">
            {ABOUT_IMAGES.ruben.src ? (
              <Image
                src={ABOUT_IMAGES.ruben.src}
                alt={ABOUT_IMAGES.ruben.alt}
                fill
                className="object-cover object-top"
                sizes="128px"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-2 text-center text-xs font-semibold text-tof-indigo/40">
                Ruben Neyens
              </div>
            )}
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

      {/* 09 — Sports */}
      <section id="sports" className="scroll-mt-24 bg-white py-10 md:py-12">
        <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
            One methodology. Three disciplines.
          </h2>
          <p className="mt-2 text-sm text-tof-indigo/70 md:text-base">
            Making structured player development accessible across different racket sports.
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

      {/* 10 — Vision */}
      <SectionShell id="vision" tone="soft">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className={eyebrow}>THE FUTURE OF YOUTH DEVELOPMENT</p>
            <h2 className={`mt-3 ${heading}`}>One framework. A world of possibilities.</h2>
            <p className={`mt-5 ${body}`}>
              Our ambition is to make structured, engaging player development accessible to coaches
              and young players around the world.
            </p>
            <p className={`mt-4 ${body}`}>
              From a single coach to a national federation, TOF provides a shared foundation that can
              adapt to different sports, languages and coaching cultures.
            </p>
          </div>
          <PhotoFrame
            asset={ABOUT_IMAGES.vision}
            caption="The international vision of TOF Sports"
          />
        </div>
      </SectionShell>

      {/* 11 — Final CTA */}
      <section className="scroll-mt-24 bg-tof-yellow py-12 md:py-14">
        <div className="container mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className={eyebrow}>GROW WITH TOF</p>
          <h2 className={`mt-3 ${heading}`}>
            Together, let&apos;s develop the next generation.
          </h2>
          <p className={`mt-4 ${body}`}>
            Discover how TOF can support your players, coaching team or organisation.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/licenses"
              className="inline-flex items-center justify-center rounded-full bg-tof-indigo px-6 py-3 text-sm font-semibold text-tof-yellow transition hover:bg-tof-indigo/90 md:px-7 md:py-3.5 md:text-base"
              data-cta="final-solutions"
            >
              Explore TOF solutions
            </a>
            <a href="/methodology" className={outlineButton} data-cta="final-methodology">
              Discover our methodology →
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

export default AboutPage;
