import dynamic from 'next/dynamic';

const AdminCrmPaidAccountsPage = dynamic(() => import('@/views/AdminCrmPaidAccountsPage'), {
  ssr: false,
});

export const metadata = {
  title: 'Betaalde accounts | TOF Sports CRM',
  robots: { index: false, follow: false, nocache: true, noarchive: true },
};

export default function Page() {
  return <AdminCrmPaidAccountsPage />;
}
