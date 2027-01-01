import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const CoachCheckoutSuccessPage = dynamic(() => import('@/views/CoachCheckoutSuccessPage'));

export const metadata = {
  title: 'TOF Coach payment received',
  description: 'Your TOF Coach payment was received.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CoachCheckoutSuccessPage />
    </Suspense>
  );
}
