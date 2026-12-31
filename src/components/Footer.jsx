'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { START } from '@/data/pricing';
import PartnerLogos, { PARTNER_TRUST_LINE } from '@/components/PartnerLogos';

const footerLinkClass = 'text-sm text-white/80 transition-colors hover:text-tof-yellow';

const Footer = () => {
  return (
    <footer className="bg-tof-indigo text-white">
      <div className="container mx-auto px-4 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-3xl bg-tof-yellow p-5 transition hover:bg-tof-yellow/90 md:p-6"
            >
              <Image
                src="/tof-logo-blauw.png"
                alt="TOF Sports"
                width={280}
                height={160}
                className="h-24 w-auto md:h-28"
              />
            </a>
            <p className="mt-6 text-sm font-semibold tracking-wide text-white">
              TOF Sports International
            </p>
            <p className="mt-2 text-sm text-white/70">Youth tennis development. Engaging coaching.</p>
            <PartnerLogos align="start" className="mt-4" logoClassName="h-12" />
            <p className="mt-3 text-sm text-white/70">
              {PARTNER_TRUST_LINE}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Quick links</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/coaches" className={footerLinkClass}>
                  For Coaches
                </Link>
              </li>
              <li>
                <Link href="/clubs" className={footerLinkClass}>
                  For Clubs
                </Link>
              </li>
              <li>
                <Link href="/federations" className={footerLinkClass}>
                  For Federations
                </Link>
              </li>
              <li>
                <Link href="/methodology" className={footerLinkClass}>
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/platform" className={footerLinkClass}>
                  Platform
                </Link>
              </li>
              <li>
                <Link href="/coaching-videos" className={footerLinkClass}>
                  Coaching Videos
                </Link>
              </li>
              <li>
                <Link href="/licenses" className={footerLinkClass}>
                  Licenses
                </Link>
              </li>
              <li>
                <Link href="/about" className={footerLinkClass}>
                  About TOF
                </Link>
              </li>
              <li>
                <Link href="/contact" className={footerLinkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Legal</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/privacy" className={footerLinkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={footerLinkClass}>
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && window.openCookieSettings) {
                      window.openCookieSettings();
                    }
                  }}
                  className={footerLinkClass}
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
            <Link
              href={START.href}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo transition hover:bg-tof-yellow/90"
            >
              {START.ctaLabel}
            </Link>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">Contact</h3>
            <div className="space-y-1 text-sm text-white/80">
              <p>M. van Nispenstraat 16</p>
              <p>3201 KC Spijkenisse, The Netherlands</p>
              <p>
                <a href="tel:+31613252559" className="transition-colors hover:text-tof-yellow">
                  +31 6 13 25 25 59
                </a>
              </p>
              <p>
                <a href="mailto:info@tofsports.nl" className="transition-colors hover:text-tof-yellow">
                  info@tofsports.nl
                </a>
              </p>
            </div>

            <h3 className="mb-3 mt-8 text-base font-semibold text-white">Company information</h3>
            <div className="space-y-1 text-sm text-white/80">
              <p>TOFSports B.V.</p>
              <p>KVK: 42245814</p>
              <p>VAT: NL870379434B01</p>
              <p>IBAN: NL02BUNQ2223949584</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center">
          <PartnerLogos logoClassName="h-10" />
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Professional, playful tools for youth tennis development and tennis coaching programmes.
          </p>
          <p className="mt-3 text-sm text-white/70">
            © TOF Sports 2018–2026. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
