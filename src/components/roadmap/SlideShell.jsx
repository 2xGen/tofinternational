'use client';

import { useRoadmapState } from './useRoadmapState';

export function SlideFrame({ theme = 'light', children, className = '' }) {
  const themes = {
    light: 'bg-[#F3F3F5] text-tof-indigo',
    white: 'bg-white text-tof-indigo',
    dark: 'bg-tof-indigo text-white',
    yellow: 'bg-tof-yellow text-tof-indigo',
    split: 'bg-white text-tof-indigo',
  };
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden ${themes[theme] || themes.light} ${className}`}
    >
      {children}
    </div>
  );
}

export function SlidePad({ children, className = '' }) {
  return <div className={`flex h-full w-full flex-col px-[4%] py-[3.5%] ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-[0.2em] ${
        dark ? 'text-tof-yellow' : 'text-tof-indigo/55'
      }`}
    >
      {children}
    </p>
  );
}

export function Title({ children, dark = false, className = '' }) {
  return (
    <h2
      className={`font-heading text-[2.6rem] font-semibold leading-[1.12] tracking-tight lg:text-[3.1rem] ${
        dark ? 'text-white' : 'text-tof-indigo'
      } ${className}`}
    >
      {children}
    </h2>
  );
}

export function Subtitle({ children, dark = false, className = '' }) {
  return (
    <p
      className={`mt-2 max-w-4xl text-xl leading-relaxed ${
        dark ? 'text-white/80' : 'text-tof-indigo/75'
      } ${className}`}
    >
      {children}
    </p>
  );
}

export function Badge({ children, tone = 'concept' }) {
  const tones = {
    concept: 'bg-tof-indigo/10 text-tof-indigo',
    indicatief: 'bg-tof-yellow text-tof-indigo',
    voorstel: 'border border-tof-indigo/25 text-tof-indigo/80',
    dark: 'bg-tof-yellow text-tof-indigo',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
        tones[tone] || tones.concept
      }`}
    >
      {children}
    </span>
  );
}

export function NoteField({ slideId, placeholder = 'Notitie bij deze slide…' }) {
  const { state, setNote } = useRoadmapState();
  return (
    <textarea
      value={state.notes[slideId] || ''}
      onChange={(e) => setNote(slideId, e.target.value)}
      placeholder={placeholder}
      rows={2}
      className="mt-auto w-full resize-none rounded-lg border border-tof-indigo/15 bg-white/80 px-3 py-2 text-sm text-tof-indigo placeholder:text-tof-indigo/35 outline-none focus:border-tof-indigo/40"
      onKeyDown={(e) => e.stopPropagation()}
    />
  );
}
