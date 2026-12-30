'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

const HIDE_NAVBAR = new Set(['/test', '/commercial-roadmap-2027']);

export default function ConditionalNavbar() {
  const pathname = usePathname();
  if (HIDE_NAVBAR.has(pathname) || pathname.startsWith('/admin-crm')) return null;
  return <Navbar />;
}

