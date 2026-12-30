import AdminCrmFrame from '@/components/admin-crm/AdminCrmFrame';

export const metadata = {
  title: 'CRM | TOF Sports (intern)',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      nosnippet: true,
      noarchive: true,
    },
  },
};

export default function AdminCrmLayout({ children }) {
  return <AdminCrmFrame>{children}</AdminCrmFrame>;
}
