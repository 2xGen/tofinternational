import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const FederationsPage = dynamic(() => import('@/views/FederationsPage'));

const title = 'White-Label Tennis Federation & Player Development Platform | TOF';
const description =
  'Build your own white-label player development platform with TOF. Custom branding, localised coaching resources, dedicated environments and strategic implementation for sports federations.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/federations',
  },
  openGraph: {
    title,
    description,
    url: '/federations',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <FederationsPage />
    </Suspense>
  );
}
