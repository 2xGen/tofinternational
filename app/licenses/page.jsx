import dynamic from 'next/dynamic';

const LicensesPage = dynamic(() => import('@/views/LicensesPage'));

export const metadata = {
  title: 'Tennis Coaching Licenses | TOF Sports',
  description:
    'START, GROW and LEAD tennis licenses for tennis coaches, clubs, academies and national tennis federations.',
};

export default function Page() {
  return <LicensesPage />;
}
