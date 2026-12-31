'use client';

import React from 'react';
import Image from 'next/image';

const isDev = process.env.NODE_ENV !== 'production';

const aspectClass = {
  '16/10': 'aspect-[16/10]',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
};

/**
 * Photography / illustration frame for About page.
 * Shows a labeled placeholder when `src` is missing (dev-only drop path).
 */
export default function PhotoFrame({
  asset,
  caption,
  priority = false,
  className = '',
  rounded = true,
}) {
  const src = asset?.src || null;
  const alt = asset?.alt || caption || 'TOF Sports';
  const label = asset?.label || caption || 'TOF Sports';
  const filename = asset?.filename;
  const folder = asset?.basePath || `images/${asset?.folder || 'about'}`;
  const aspect = aspectClass[asset?.aspect] || aspectClass['16/10'];

  if (!src) return null;

  return (
    <figure className={className}>
      <div
        className={`overflow-hidden bg-[#F3F3F5] ${rounded ? 'rounded-xl' : ''} ${
          src ? '' : 'ring-1 ring-tof-indigo/8'
        }`}
      >
        {src ? (
          <div className={`relative w-full ${aspect}`}>
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 720px"
            />
          </div>
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EEF0F8] via-[#F7F7F9] to-[#E8ECF6] px-6 text-center ${aspect}`}
          >
            <p className="font-heading text-lg font-semibold text-tof-indigo md:text-xl">{label}</p>
            {isDev ? (
              <p className="max-w-sm text-sm text-tof-indigo/55">
                Landscape photo placeholder
                {filename ? (
                  <>
                    {' '}
                    · drop <span className="font-mono text-tof-indigo/70">{filename}</span> into{' '}
                    <span className="font-mono text-tof-indigo/70">public/{folder}/</span>
                  </>
                ) : null}
              </p>
            ) : (
              <p className="max-w-sm text-sm text-tof-indigo/55">TOF Sports</p>
            )}
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm font-semibold text-tof-indigo/70">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
