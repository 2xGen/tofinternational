import dynamic from 'next/dynamic';

const AmbassadorRubenPage = dynamic(() => import('@/views/AmbassadorRubenPage'));

export const metadata = {
  title: 'Ruben Neyens — TOF Sports Ambassador',
  description:
    'Meet Ruben Neyens, TOF Sports ambassador supporting international youth tennis development and purposeful tennis coaching.',
};

export default function Page() {
  return <AmbassadorRubenPage />;
}
