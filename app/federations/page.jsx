import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const FederationsPage = dynamic(() => import('@/views/FederationsPage'));

const title = 'White-Label Tennis Federation Development Platform | TOF';
const description =
  'Build your own white-label tennis development platform with TOF. Custom branding, localised tennis coaching resources, dedicated environments and strategic implementation for tennis federations.';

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
