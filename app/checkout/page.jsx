import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const CoachCheckoutPage = dynamic(() => import('@/views/CoachCheckoutPage'));

export const metadata = {
  title: 'TOF Coach Checkout | $120/year',
  description:
    'Start your TOF Coach license. Enter your details and complete the yearly payment on the secure Stripe checkout page.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CoachCheckoutPage />
    </Suspense>
  );
}
