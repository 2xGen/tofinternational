import dynamic from 'next/dynamic';

const AdminCrmInventoryPage = dynamic(() => import('@/views/AdminCrmInventoryPage'), { ssr: false });

export const metadata = {
  title: 'Voorraad | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmInventoryPage />;
}
