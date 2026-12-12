'use client';

import React from 'react';
import Image from 'next/image';
import { STAGE_COLORS } from '@/data/coachingVideos';

const isDev = process.env.NODE_ENV !== 'production';

const Thumbnail = ({ video, locked }) => {
  const src = video.thumbnail?.src || null;
  const label = video.thumbnail?.alt || video.title;
  const filename = video.thumbnail?.filename;
  const stage = STAGE_COLORS[video.stage];

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#EEF0F8] via-[#F7F7F9] to-[#E8ECF6]">
      {src ? (
        <Image src={src} alt={label} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center">
          <p className="font-heading text-base font-semibold text-tof-indigo">{label}</p>
          {isDev && filename ? (
            <p className="text-xs text-tof-indigo/50">
              drop <span className="font-mono">{filename}</span>
            </p>
          ) : null}
        </div>
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-tof-indigo/25">
        {locked ? (
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-tof-indigo text-tof-yellow shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V6Zm3 9.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z" />
            </svg>
            <span className="sr-only">Locked</span>
          </span>
        ) : (
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-tof-yellow text-tof-indigo shadow-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.14v13.72L19 12 8 5.14Z" />
            </svg>
            <span className="sr-only">Play</span>
          </span>
        )}
      </div>
      {stage ? (
        <span
          className={`absolute left-3 top-3 px-2.5 py-1 text-xs font-semibold text-white ${stage.bg}`}
        >
          {stage.label}
        </span>
      ) : null}
      {video.duration ? (
        <span className="absolute bottom-3 right-3 rounded bg-tof-indigo/80 px-2 py-0.5 text-xs font-semibold text-white">
          {video.duration}
        </span>
      ) : null}
    </div>
  );
};

export default function VideoCard({ video, onSelect }) {
  const locked = video.access === 'premium';
  const stage = STAGE_COLORS[video.stage];
  const phaseLevel =
    video.phase && video.level ? `Phase ${video.phase} · Level ${video.level}` : null;

  return (
    <article className="flex h-full flex-col overflow-hidden bg-white ring-1 ring-tof-indigo/8">
      <button
        type="button"
        onClick={() => onSelect?.(video)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-tof-yellow focus-visible:ring-offset-2"
        aria-label={locked ? `Unlock ${video.title}` : `Watch ${video.title}`}
        data-cta={locked ? 'premium-video-card' : 'free-video-card'}
        data-video-id={video.id}
        data-stage={video.stage}
      >
        <Thumbnail video={video} locked={locked} />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-[0.16em] text-tof-indigo/50">
          {locked ? 'AVAILABLE IN THE APP' : 'FREE COACHING VIDEO'}
        </p>
        {stage ? (
          <p className={`mt-2 text-xs font-semibold uppercase tracking-[0.14em] ${stage.text}`}>
            {stage.label}
          </p>
        ) : null}
        <h3 className="mt-1 font-heading text-lg font-semibold text-tof-indigo">{video.title}</h3>
        {phaseLevel ? (
          <p className="mt-1 text-sm font-semibold text-tof-indigo/60">
            {phaseLevel}
            {video.category ? ` · ${video.category}` : ''}
          </p>
        ) : video.isCategoryPreview ? (
          <p className="mt-1 text-sm font-semibold text-tof-indigo/60">Category preview</p>
        ) : null}
        {video.description ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-tof-indigo/75">{video.description}</p>
        ) : null}
        <button
          type="button"
          onClick={() => onSelect?.(video)}
          className={`mt-4 inline-flex font-semibold underline decoration-2 underline-offset-4 ${
            locked
              ? 'text-tof-indigo decoration-tof-yellow'
              : 'text-tof-indigo decoration-tof-yellow'
          }`}
          data-cta={locked ? 'premium-video-cta' : 'free-video-cta'}
        >
          {locked ? 'Available in the app →' : 'Watch free video →'}
        </button>
      </div>
    </article>
  );
}
