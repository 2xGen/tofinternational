import dynamic from 'next/dynamic';

const ClubsPage = dynamic(() => import('@/views/ClubsPage'));

const title = 'Tennis Club Software for Youth Tennis Development | TOF Club';
const description =
  'Connect your tennis coaching team with TOF Club. Centralise player data, manage coaches and groups, and track measurable youth tennis development across your club or academy.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/clubs',
  },
  openGraph: {
    title,
    description,
    url: '/clubs',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return <ClubsPage />;
}
