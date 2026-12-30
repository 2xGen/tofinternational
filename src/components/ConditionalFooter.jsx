'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

const HIDE_FOOTER = new Set(['/test', '/commercial-roadmap-2027']);

export default function ConditionalFooter() {
  const pathname = usePathname();
  if (HIDE_FOOTER.has(pathname) || pathname.startsWith('/admin-crm')) return null;
  return <Footer />;
}
