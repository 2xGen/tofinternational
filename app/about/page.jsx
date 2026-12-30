import dynamic from 'next/dynamic';

const AboutPage = dynamic(() => import('@/views/AboutPage'));

const title = 'About TOF Sports | Youth Tennis Development';
const description =
  'Discover the mission behind TOF Sports: structured youth tennis development, playful tennis coaching and digital tools trusted by KNLTB and the Danish Tennis Federation.';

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
