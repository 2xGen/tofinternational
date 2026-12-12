'use client';

import React, { useEffect, useId, useRef } from 'react';
import { STAGE_COLORS, vimeoEmbedUrl } from '@/data/coachingVideos';

export default function VideoPlayerModal({ video, open, onClose }) {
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
    if (typeof window !== 'undefined' && window.dataLayer && video) {
      window.dataLayer.push({
        event: 'coaching_video_play',
        video_id: video.id,
        stage: video.stage,
        access: 'free',
      });
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, onClose, video]);

  if (!open || !video?.vimeoId) return null;

  const embed = vimeoEmbedUrl(video.vimeoId);
  const stage = STAGE_COLORS[video.stage];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-tof-indigo/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-4xl flex-col overflow-hidden bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-tof-indigo/8 px-5 py-4 sm:px-6">
          <div>
            {stage ? (
              <p className={`text-xs font-semibold tracking-[0.16em] ${stage.text}`}>
                {stage.label}
              </p>
            ) : null}
            <h2 id={titleId} className="mt-1 font-heading text-xl font-semibold text-tof-indigo md:text-2xl">
              {video.title}
            </h2>
            {video.phase && video.level ? (
              <p className="mt-1 text-sm font-semibold text-tof-indigo/60">
                Phase {video.phase} · Level {video.level}
              </p>
            ) : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-tof-indigo/5 px-3 py-2 text-sm font-semibold text-tof-indigo hover:bg-tof-indigo/10"
            aria-label="Close video"
          >
            Close
          </button>
        </div>
        <div className="aspect-video w-full bg-tof-indigo">
          <iframe
            src={`${embed}?autoplay=1&title=0&byline=0&portrait=0`}
            title={video.title}
            className="h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        {video.description ? (
          <p className="px-5 py-4 text-sm leading-relaxed text-tof-indigo/75 sm:px-6">
            {video.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
