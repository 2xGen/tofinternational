'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SLIDES } from './slides';
import { RoadmapStateProvider } from './useRoadmapState';

const SLIDE_W = 1920;
const SLIDE_H = 1080;
const CHROME_HIDE_MS = 2500;

function parseInitialIndex() {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const fromQuery = Number.parseInt(params.get('s') || '', 10);
  if (Number.isFinite(fromQuery) && fromQuery >= 1 && fromQuery <= SLIDES.length) {
    return fromQuery - 1;
  }
  const hash = window.location.hash || '';
  const hashMatch = hash.match(/slide-(\d+)/i);
  if (hashMatch) {
    const n = Number.parseInt(hashMatch[1], 10);
    if (Number.isFinite(n) && n >= 1 && n <= SLIDES.length) return n - 1;
  }
  return 0;
}

function syncUrl(index) {
  const n = index + 1;
  const url = new URL(window.location.href);
  url.searchParams.set('s', String(n));
  url.hash = `slide-${n}`;
  window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}#${url.hash.slice(1)}`);
}

function DeckInner() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [scale, setScale] = useState(1);
  const [transitioning, setTransitioning] = useState(false);

  const rootRef = useRef(null);
  const hideTimer = useRef(null);
  const touchStart = useRef(null);

  const total = SLIDES.length;
  const slide = SLIDES[index];
  const SlideComponent = slide.Component;

  const chapters = useMemo(() => {
    const map = new Map();
    SLIDES.forEach((s, i) => {
      if (!map.has(s.chapter)) map.set(s.chapter, []);
      map.get(s.chapter).push({ ...s, index: i });
    });
    return Array.from(map.entries());
  }, []);

  const goTo = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      if (clamped === index) return;
      if (!reduceMotion) {
        setTransitioning(true);
        window.setTimeout(() => setTransitioning(false), 220);
      }
      setIndex(clamped);
      syncUrl(clamped);
    },
    [index, reduceMotion, total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const bumpChrome = useCallback(() => {
    setChromeVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    if (document.fullscreenElement) {
      hideTimer.current = window.setTimeout(() => setChromeVisible(false), CHROME_HIDE_MS);
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = rootRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    setIndex(parseInitialIndex());
    setReady(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onMq = () => setReduceMotion(mq.matches);
    mq.addEventListener?.('change', onMq);
    return () => mq.removeEventListener?.('change', onMq);
  }, []);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setScale(Math.min(vw / SLIDE_W, vh / SLIDE_H));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    const onFs = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      bumpChrome();
    };
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, [bumpChrome]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        if (e.key === 'Escape') e.target.blur();
        return;
      }

      bumpChrome();

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(total - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false);
        else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      } else if (e.key === 'o' || e.key === 'O') {
        setOverviewOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bumpChrome, goTo, next, overviewOpen, prev, toggleFullscreen, total]);

  useEffect(() => {
    const onMove = () => bumpChrome();
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onMove);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [bumpChrome]);

  const onTouchStart = (e) => {
    const t = e.changedTouches[0];
    touchStart.current = { x: t.clientX, y: t.clientY, at: Date.now() };
  };

  const onTouchEnd = (e) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else prev();
    }
    touchStart.current = null;
  };

  const label = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const progress = ((index + 1) / total) * 100;
  const showChrome = chromeVisible || overviewOpen || !isFullscreen;

  if (!ready) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-tof-indigo text-white/60">
        Laden…
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="roadmap-deck fixed inset-0 z-[100] overflow-hidden bg-black text-tof-indigo"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{`
        .roadmap-deck { font-family: var(--font-poppins), Poppins, system-ui, sans-serif; }
        @media (prefers-reduced-motion: reduce) {
          .roadmap-slide-fade { transition: none !important; }
        }
        @media print {
          @page { size: landscape; margin: 0; }
          .roadmap-deck { position: static !important; background: white !important; overflow: visible !important; }
          .roadmap-chrome, .roadmap-overview { display: none !important; }
          .roadmap-stage { transform: none !important; width: 100% !important; height: auto !important; }
          .roadmap-print-stack { display: block !important; }
          .roadmap-print-stack > * {
            break-after: page;
            page-break-after: always;
            width: 100vw;
            height: 100vh;
            overflow: hidden;
          }
          .roadmap-live-slide { display: none !important; }
        }
        .roadmap-print-stack { display: none; }
      `}</style>

      <div className="flex h-full w-full items-center justify-center">
        <div
          className="roadmap-stage relative origin-center shadow-none"
          style={{
            width: SLIDE_W,
            height: SLIDE_H,
            transform: `scale(${scale})`,
          }}
        >
          <div
            className={`roadmap-live-slide roadmap-slide-fade h-full w-full ${
              transitioning ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ transition: reduceMotion ? 'none' : 'opacity 220ms ease' }}
          >
            <SlideComponent />
          </div>
        </div>
      </div>

      {/* Print: all slides */}
      <div className="roadmap-print-stack" aria-hidden>
        {SLIDES.map((s) => {
          const C = s.Component;
          return (
            <div key={s.id}>
              <C />
            </div>
          );
        })}
      </div>

      {/* Progress */}
      <div
        className={`roadmap-chrome pointer-events-none absolute left-0 right-0 top-0 h-1 bg-white/10 transition-opacity duration-300 ${
          showChrome ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="h-full bg-tof-yellow transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Controls */}
      <div
        className={`roadmap-chrome absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 transition-opacity duration-300 sm:px-6 ${
          showChrome ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-tof-indigo shadow-sm backdrop-blur"
          >
            Overzicht
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-tof-indigo shadow-sm backdrop-blur"
          >
            {isFullscreen ? 'Venster' : 'Fullscreen (F)'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className="rounded-full bg-tof-indigo px-4 py-2 text-xs font-semibold text-white disabled:opacity-30"
          >
            Vorige
          </button>
          <span className="min-w-[4.5rem] rounded-full bg-white/90 px-3 py-1.5 text-center text-xs font-semibold tabular-nums text-tof-indigo shadow-sm">
            {label}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={index === total - 1}
            className="rounded-full bg-tof-yellow px-4 py-2 text-xs font-semibold text-tof-indigo disabled:opacity-30"
          >
            Volgende
          </button>
        </div>

        <p className="hidden max-w-[220px] truncate text-right text-[0.7rem] text-white/70 sm:block">
          {slide.title}
        </p>
      </div>

      {/* Overview drawer */}
      {overviewOpen ? (
        <div className="roadmap-overview absolute inset-0 z-20 flex">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Sluit overzicht"
            onClick={() => setOverviewOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F3F3F5] text-tof-indigo shadow-xl">
            <div className="flex items-center justify-between border-b border-tof-indigo/10 px-5 py-4">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-tof-indigo/45">
                  Overzicht
                </p>
                <p className="font-heading text-lg font-semibold">Commercial Roadmap 2027</p>
              </div>
              <button
                type="button"
                onClick={() => setOverviewOpen(false)}
                className="rounded-full px-3 py-1 text-sm font-semibold text-tof-indigo/70 hover:bg-tof-indigo/5"
              >
                Sluiten
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-3">
              {chapters.map(([chapter, items]) => (
                <div key={chapter} className="mb-4">
                  <p className="px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-tof-indigo/40">
                    {chapter}
                  </p>
                  <ul className="space-y-0.5">
                    {items.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            goTo(item.index);
                            setOverviewOpen(false);
                          }}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition ${
                            item.index === index
                              ? 'bg-tof-indigo text-white'
                              : 'hover:bg-white'
                          }`}
                        >
                          <span className="w-8 shrink-0 tabular-nums opacity-60">
                            {String(item.index + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1 font-medium">{item.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="border-t border-tof-indigo/10 px-5 py-3 text-[0.7rem] text-tof-indigo/45">
              Toetsen: ← → Spatie · Home/End · F fullscreen · O overzicht
            </p>
          </aside>
        </div>
      ) : null}
    </div>
  );
}

export default function RoadmapPresentation() {
  return (
    <RoadmapStateProvider>
      <DeckInner />
    </RoadmapStateProvider>
  );
}
