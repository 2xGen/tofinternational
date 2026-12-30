import dynamic from 'next/dynamic';
import { START } from '@/data/pricing';

const CoachesPage = dynamic(() => import('@/views/CoachesPage'));

const title = 'Tennis Coaching App for Youth Tennis Development | TOF Coach';
const description = `Coach smarter with the TOF Matrix, tennis coaching videos and player development tools — all in one digital tennis coaching platform. Individual tennis coaching licence for ${START.priceLabel}.`;

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/coaches',
  },
  openGraph: {
    title,
    description,
    url: '/coaches',
    type: 'website',
    images: [
      {
        url: '/platform/swirl.png',
        width: 1200,
        height: 630,
        alt: 'TOF Sports coaching platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/platform/swirl.png'],
  },
};

export default function Page() {
  return <CoachesPage />;
}
