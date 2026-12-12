'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { START, GROW, LEAD } from '@/data/pricing';

const links = [
  { href: '/coaches', label: 'For Coaches' },
  { href: '/clubs', label: 'For Clubs' },
  { href: '/federations', label: 'For Federations' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/platform', label: 'Platform' },
  { href: '/coaching-videos', label: 'Coaching Videos' },
  { href: '/about', label: 'About TOF' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const onCoaches = pathname.startsWith('/coaches');
  const onClubs = pathname.startsWith('/clubs');
  const onFederations = pathname.startsWith('/federations');
  const onCoachingVideos = pathname.startsWith('/coaching-videos');
  const cta = onFederations
    ? { href: LEAD.partnershipHref, label: LEAD.ctaShort }
    : onClubs
      ? { href: GROW.demoHref, label: GROW.ctaShort }
      : onCoaches || onCoachingVideos
        ? { href: START.checkoutHref, label: START.ctaShort }
        : { href: '/coaches', label: 'Get started' };

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const closeMobile = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-tof-indigo">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-4">
          <a href="/" className="flex shrink-0 items-center transition-opacity hover:opacity-90">
            <Image
              src="https://toftennis.nl/wp-content/uploads/2024/04/TOF-logo.svg"
              alt="TOF Sports"
              width={200}
              height={60}
              className="h-10 w-auto object-contain brightness-0 invert md:h-12"
              priority
              quality={90}
            />
          </a>

          <nav className="hidden flex-1 justify-center xl:flex" aria-label="Main">
            <div className="flex items-center gap-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-white ${
                    pathname.startsWith(link.href) ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href={cta.href}
              className="hidden rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo transition-all hover:bg-tof-yellow/90 sm:block"
            >
              {cta.label}
            </a>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href="https://www.instagram.com/toftennis/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 transition-colors hover:text-tof-yellow"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/toftennis/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 transition-colors hover:text-tof-yellow"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/80 transition-colors hover:text-white xl:hidden"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-white/10 bg-tof-indigo xl:hidden">
            <div className="px-4 py-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    className="rounded-lg px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/licenses"
                  onClick={closeMobile}
                  className="rounded-lg px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                >
                  Licenses
                </a>
                <a
                  href="/contact"
                  onClick={closeMobile}
                  className="rounded-lg px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                >
                  Contact
                </a>
                <a
                  href={cta.href}
                  onClick={closeMobile}
                  className="mt-2 rounded-full bg-tof-yellow px-5 py-3 text-center text-sm font-semibold text-tof-indigo"
                >
                  {cta.label}
                </a>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
