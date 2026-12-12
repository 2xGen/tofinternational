import dynamic from 'next/dynamic';
import { START } from '@/data/pricing';

const CoachesPage = dynamic(() => import('@/views/CoachesPage'));

const title = 'TOF Coach | Tennis Coaching App & Player Development Tools';
const description = `Coach smarter with the TOF Matrix, coaching videos and player development tools — all in one digital coaching platform. Individual TOF coaching licence for ${START.priceLabel}.`;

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
