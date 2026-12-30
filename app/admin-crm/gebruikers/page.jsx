import dynamic from 'next/dynamic';

const AdminCrmUsersPage = dynamic(() => import('@/views/AdminCrmUsersPage'), { ssr: false });

export const metadata = {
  title: 'Gebruikers | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmUsersPage />;
}
