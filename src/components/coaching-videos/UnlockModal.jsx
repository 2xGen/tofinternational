'use client';

import React, { useEffect, useId, useRef } from 'react';
import { START } from '@/data/pricing';
import { TOF_APP_HREF } from '@/data/coachingVideos';

export default function UnlockModal({ open, onClose }) {
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: 'coaching_unlock_modal_open', product: 'coach' });
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-tof-indigo/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      data-unlock-modal="coach"
    >
      <div
        className="w-full max-w-lg overflow-hidden bg-white text-tof-indigo shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-tof-indigo/8 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">TOF COACH</p>
            <h2 id={titleId} className="mt-1 font-heading text-2xl font-semibold md:text-3xl">
              Unlock the complete coaching library.
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-tof-indigo/5 px-3 py-2 text-sm font-semibold text-tof-indigo hover:bg-tof-indigo/10"
            aria-label="Close"
          >
            Close
          </button>
        </div>
        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <p className="text-sm leading-relaxed text-tof-indigo/75 md:text-base">
            Access instructional videos, the interactive TOF Swirl, structured learning objectives
            and player development tools with TOF Coach.
          </p>
          <div className="mt-6 flex items-end gap-2">
            <p className="font-heading text-4xl font-semibold text-tof-indigo md:text-5xl">
              {START.priceDisplay}
            </p>
            <p className="pb-1.5 text-base font-semibold text-tof-indigo/70">{START.periodLabel}</p>
          </div>
          <p className="mt-1 text-sm font-semibold text-tof-indigo/70">{START.equivalentNote}</p>
          <a
            href={START.checkoutHref}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-tof-yellow px-6 py-3.5 text-base font-semibold text-tof-indigo transition hover:bg-tof-yellow/90"
            data-cta="unlock-checkout"
            onClick={() => {
              if (typeof window !== 'undefined' && window.dataLayer) {
                window.dataLayer.push({ event: 'coaching_checkout_click', source: 'unlock_modal' });
              }
            }}
          >
            Get TOF Coach
          </a>
          <a
            href={TOF_APP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center text-sm font-semibold text-tof-indigo underline decoration-tof-yellow decoration-2 underline-offset-4"
            data-cta="unlock-open-app"
          >
            Already a TOF member? Open the app →
          </a>
        </div>
      </div>
    </div>
  );
}
