'use client';

import React, { useEffect, useId, useState } from 'react';
import Image from 'next/image';

const frameShell =
  'overflow-hidden rounded-xl border border-tof-indigo/10 bg-white shadow-[0_18px_50px_rgba(30,20,70,0.12)]';

const BrowserChrome = () => (
  <div className="flex items-center gap-2 border-b border-tof-indigo/8 bg-[#F7F7F9] px-3 py-2.5">
    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
    <div className="ml-2 h-5 flex-1 rounded-md bg-white/80 ring-1 ring-tof-indigo/8" />
  </div>
);

const isDev = process.env.NODE_ENV !== 'production';

const Placeholder = ({ label, filename, folder = 'coaches' }) => (
  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EEF0F8] via-[#F7F7F9] to-[#E8ECF6] px-6 text-center">
    <p className="font-heading text-lg font-semibold text-tof-indigo md:text-xl">{label}</p>
    {isDev ? (
      <p className="max-w-sm text-sm text-tof-indigo/55">
        Horizontal screenshot placeholder
        {filename ? (
          <>
            {' '}
            · drop <span className="font-mono text-tof-indigo/70">{filename}</span> into{' '}
            <span className="font-mono text-tof-indigo/70">public/screenshots/{folder}/</span>
          </>
        ) : null}
      </p>
    ) : (
      <p className="max-w-sm text-sm text-tof-indigo/55">TOF Sports platform</p>
    )}
  </div>
);

/**
 * Browser-framed product screenshot with optional enlarge modal.
 * Uses a labeled horizontal placeholder when `src` is missing.
 */
export const ProductScreenshot = ({
  asset,
  caption,
  priority = false,
  className = '',
  enlarge = true,
}) => {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const src = asset?.src || null;
  const alt = asset?.alt || caption || 'TOF Sports platform screenshot';
  const label = asset?.label || caption || 'Product screenshot';
  const folder = asset?.folder || 'coaches';
  const imgWidth = asset?.width || 1024;
  const imgHeight = asset?.height || 442;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!src) return null;

  const body = src ? (
    <div className="relative w-full bg-white">
      <Image
        src={src}
        alt={alt}
        width={imgWidth}
        height={imgHeight}
        priority={priority}
        className="h-auto w-full object-contain"
        sizes="(max-width: 1024px) 100vw, 720px"
      />
    </div>
  ) : (
    <Placeholder label={label} filename={asset?.filename} folder={folder} />
  );

  return (
    <figure className={className}>
      <div className={frameShell}>
        <BrowserChrome />
        {enlarge ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-tof-yellow focus-visible:ring-offset-2"
            aria-label={`Enlarge screenshot: ${label}`}
          >
            {body}
          </button>
        ) : (
          body
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm font-semibold text-tof-indigo/70">
          {caption}
        </figcaption>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-tof-indigo/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p id={titleId} className="font-heading text-lg font-semibold text-white">
                {label}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
              >
                Close
              </button>
            </div>
            <div className={frameShell}>
              <BrowserChrome />
              {src ? (
                <div className="relative w-full bg-white">
                  <Image
                    src={src}
                    alt={alt}
                    width={imgWidth}
                    height={imgHeight}
                    className="h-auto w-full object-contain"
                    sizes="90vw"
                  />
                </div>
              ) : (
                <Placeholder label={label} filename={asset?.filename} folder={folder} />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </figure>
  );
};

/** Tabbed screenshot switcher for Swirl / list view etc. */
export const ScreenshotTabs = ({ tabs, initialId, className = '' }) => {
  const visibleTabs = tabs.filter((tab) => tab.asset?.src);
  const fallbackId = visibleTabs.some((tab) => tab.id === initialId)
    ? initialId
    : visibleTabs[0]?.id;
  const [active, setActive] = useState(fallbackId);
  const current = visibleTabs.find((t) => t.id === active) || visibleTabs[0];

  if (!visibleTabs.length) return null;

  return (
    <div className={className}>
      <div
        className="mb-4 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Platform views"
      >
        {visibleTabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? 'bg-tof-indigo text-tof-yellow'
                  : 'bg-tof-indigo/5 text-tof-indigo hover:bg-tof-indigo/10'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel">
        <ProductScreenshot asset={current.asset} caption={current.caption} />
      </div>
    </div>
  );
};

export default ProductScreenshot;
