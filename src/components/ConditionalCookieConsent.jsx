'use client';

import { usePathname } from 'next/navigation';
import CookieConsent from './CookieConsent';

const HIDE_COOKIES = new Set(['/commercial-roadmap-2027']);

export default function ConditionalCookieConsent() {
  const pathname = usePathname();
  if (HIDE_COOKIES.has(pathname) || pathname.startsWith('/admin-crm')) return null;
  return <CookieConsent />;
}
