'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { CrmProvider } from '@/components/admin-crm/CrmProvider';
import { InventoryProvider } from '@/components/admin-crm/InventoryProvider';
import CrmShell from '@/components/admin-crm/CrmShell';

export default function AdminCrmFrame({ children }) {
  const pathname = usePathname();

  if (pathname === '/admin-crm/login') {
    return children;
  }

  return (
    <CrmProvider>
      <InventoryProvider>
        <CrmShell>{children}</CrmShell>
      </InventoryProvider>
    </CrmProvider>
  );
}
