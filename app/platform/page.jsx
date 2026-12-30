import dynamic from 'next/dynamic';

const PlatformPage = dynamic(() => import('@/views/PlatformPage'));

const title = 'Tennis Coaching Platform for Player Development | TOF Sports';
const description =
  'Explore the TOF tennis coaching platform with interactive development objectives, tennis coaching videos, player progress tracking, club management and advanced tennis development insights.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/platform',
  },
  openGraph: {
    title,
    description,
    url: '/platform',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return <PlatformPage />;
}
