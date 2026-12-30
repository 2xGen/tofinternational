'use client';

import React from 'react';
import Image from 'next/image';
import { START, GROW } from '@/data/pricing';

const yellowButton =
  'inline-flex items-center justify-center rounded-full bg-tof-yellow px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90 md:px-7 md:py-3.5 md:text-base';
const outlineButton =
  'inline-flex items-center justify-center rounded-full border-2 border-tof-indigo px-6 py-3 text-sm font-semibold text-tof-indigo transition hover:bg-tof-indigo hover:text-tof-yellow md:px-7 md:py-3.5 md:text-base';

const AmbassadorRubenPage = () => {
  return (
    <div className="bg-white pt-20 text-tof-indigo">
      <section className="py-16 md:py-24">
        <div className="container mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[280px] overflow-hidden bg-[#F3F3F5]">
            <Image
              src="/portraits/ruben-neyens.jpg"
              alt="Ruben Neyens, TOF Sports Ambassador"
              fill
              className="object-cover object-top"
              sizes="280px"
              priority
            />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/70">
              TOF SPORTS AMBASSADOR
            </p>
            <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-tof-indigo md:text-5xl">
              Ruben Neyens
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-tof-indigo/80">
              Supporting the international development of TOF Sports and its approach to purposeful
              player development.
            </p>
            <p className="mt-4 text-base leading-relaxed text-tof-indigo/75">
              Ruben contributes expertise and credibility to the international growth of TOF.
            </p>
            <p className="mt-4 text-sm font-semibold text-tof-indigo/55">
              Individual TOF Coach subscribers do not receive personal consultations with Ruben.
              Specialist implementation guidance is part of the TOF Club proposition, subject to the
              final commercial agreement.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={START.href} className={yellowButton}>
                {START.ctaLabel}
              </a>
              <a href={GROW.href} className={outlineButton}>
                Explore TOF for Clubs
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AmbassadorRubenPage;
