import dynamic from 'next/dynamic';

const ContactPage = dynamic(() => import('@/views/ContactPage'));

export const metadata = {
  title: 'Contact TOF Sports International | Get in Touch',
  description:
    'Contact TOF Sports International to learn more about youth tennis development, tennis coaching licenses and international tennis partnerships.',
};

export default function Page() {
  return <ContactPage />;
}
