import dynamic from 'next/dynamic';

const AdminCrmDashboard = dynamic(() => import('@/views/AdminCrmDashboard'), { ssr: false });

export const metadata = {
  title: 'Dashboard | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmDashboard />;
}
