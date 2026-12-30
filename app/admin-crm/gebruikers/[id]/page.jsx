import dynamic from 'next/dynamic';

const AdminCrmUserDetailPage = dynamic(() => import('@/views/AdminCrmUserDetailPage'), {
  ssr: false,
});

export const metadata = {
  title: 'Gebruiker | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmUserDetailPage />;
}
