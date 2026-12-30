'use client';

import React, { useState } from 'react';
import { STAGE_COLORS } from '@/data/coachingVideos';

export default function PhasePathway({ stage = 'red', phases }) {
  const colors = STAGE_COLORS[stage] || {
    label: 'Tennis',
    text: 'text-tof-indigo',
  };
  const hasLevelTopics = phases.some((item) => item.levels?.length);
  const [openPhase, setOpenPhase] = useState(hasLevelTopics ? 2 : 0);

  return (
    <div className="mx-auto mt-12 max-w-6xl">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/70 sm:text-sm">
          {stage === 'all' ? 'TENNIS PATHWAY' : `${colors.label.toUpperCase()} PATHWAY`}
        </p>
        <h3 className="mt-3 font-heading text-2xl font-semibold text-tof-indigo md:text-3xl">
          What each phase is about.
        </h3>
        <p className="mt-3 text-base leading-relaxed text-tof-indigo/80">
          Red, Orange and Green tennis use the same 10 phases. Phase 1 videos are shown above.
          {hasLevelTopics ? ' Open a phase for a short look at each level.' : ''}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {phases.map((item) => {
          const canOpen = Boolean(item.levels?.length);
          const open = canOpen && openPhase === item.phase;
          return (
            <article key={item.phase} className="overflow-hidden bg-[#F3F3F5]">
              {canOpen ? (
                <button
                  type="button"
                  onClick={() => setOpenPhase(open ? 0 : item.phase)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                >
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${colors.text}`}>
                      Phase {item.phase}
                    </p>
                    <h4 className="mt-1 font-heading text-xl font-semibold text-tof-indigo">{item.title}</h4>
                  </div>
                  <span className="mt-1 text-tof-indigo/50" aria-hidden>
                    {open ? '−' : '+'}
                  </span>
                </button>
              ) : (
                <div className="px-5 py-4">
                  <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${colors.text}`}>
                    Phase {item.phase}
                  </p>
                  <h4 className="mt-1 font-heading text-xl font-semibold text-tof-indigo">{item.title}</h4>
                </div>
              )}
              {open ? (
                <div className="grid gap-3 border-t border-tof-indigo/10 px-5 py-4 md:grid-cols-3">
                  {item.levels.map((level) => (
                    <div key={level.level} className="bg-white p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tof-indigo/50">
                        Level {level.level}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-tof-indigo/80">{level.summary}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
