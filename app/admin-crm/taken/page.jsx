import dynamic from 'next/dynamic';

const AdminCrmTasksPage = dynamic(() => import('@/views/AdminCrmTasksPage'), { ssr: false });

export const metadata = {
  title: 'Taken | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmTasksPage />;
}
