import dynamic from 'next/dynamic';

const MethodologyPage = dynamic(() => import('@/views/MethodologyPage'));

const title = 'TOF Methodology | Skill-Based Tennis & Player Development';
const description =
  'Discover the TOF methodology, a structured approach to player development connecting skill levels, learning objectives and purposeful coaching activities.';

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
