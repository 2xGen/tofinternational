import dynamic from 'next/dynamic';

const CoachCheckoutPage = dynamic(() => import('@/views/CoachCheckoutPage'));

export const metadata = {
  title: 'TOF Coach Early Registration | International Platform Launch',
  description:
    'Register your interest for TOF Coach early access. Leave your contact details and we will send everything you need to activate your license as soon as registration opens.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CoachCheckoutPage />;
}
