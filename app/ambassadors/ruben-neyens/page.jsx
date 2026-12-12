import dynamic from 'next/dynamic';

const AmbassadorRubenPage = dynamic(() => import('@/views/AmbassadorRubenPage'));

export const metadata = {
  title: 'Ruben Neyens — TOF Sports Ambassador',
  description:
    'Meet Ruben Neyens, TOF Sports ambassador supporting international player development and purposeful coaching.',
};

export default function Page() {
  return <AmbassadorRubenPage />;
}
