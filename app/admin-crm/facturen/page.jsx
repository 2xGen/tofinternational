import dynamic from 'next/dynamic';

const AdminCrmInvoicesPage = dynamic(() => import('@/views/AdminCrmInvoicesPage'), { ssr: false });

export const metadata = {
  title: 'Facturen | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmInvoicesPage />;
}
