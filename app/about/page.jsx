import dynamic from 'next/dynamic';

const AboutPage = dynamic(() => import('@/views/AboutPage'));

const title = 'About TOF Sports | Developing the Next Generation of Players';
const description =
  'Discover the mission behind TOF Sports, an official KNLTB Youth Partner combining structured youth development, playful coaching and digital innovation.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title,
    description,
    url: '/about',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return <AboutPage />;
}
