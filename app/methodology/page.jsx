import dynamic from 'next/dynamic';

const MethodologyPage = dynamic(() => import('@/views/MethodologyPage'));

const title = 'Youth Tennis Methodology | TOF Sports';
const description =
  'Discover the TOF youth tennis methodology, a structured approach to tennis development connecting skill levels, learning objectives and purposeful tennis coaching activities.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/methodology',
  },
  openGraph: {
    title,
    description,
    url: '/methodology',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return <MethodologyPage />;
}
