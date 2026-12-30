import { Suspense } from 'react';
import AdminCrmLoginPage from '@/views/AdminCrmLoginPage';

export const metadata = {
  title: 'CRM inloggen | TOF Sports (intern)',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-tof-indigo" />}>
      <AdminCrmLoginPage />
    </Suspense>
  );
}
