import dynamic from 'next/dynamic';
import MaintenancePage from '@/views/MaintenancePage';
import { MAINTENANCE_MODE } from '@/config/site';
import { getPublicSiteUrl } from '@/lib/siteUrl';

const HomePage = MAINTENANCE_MODE
  ? null
  : dynamic(() => import('@/views/HomePage'));

const BASE_URL = getPublicSiteUrl();

export const metadata = MAINTENANCE_MODE
  ? {
      title: 'TOF Sports International',
      description:
        'Youth tennis development tools, structured tennis methodology and practical coaching resources for tennis coaches, clubs and federations.',
    }
  : {
      title: 'Youth Tennis Development Methodology | TOF Sports',
      description:
        'TOF Sports supports youth tennis development with a structured tennis methodology, practical coaching videos and digital tools for tennis coaches, clubs and federations.',
    };

export default function Page() {
  if (MAINTENANCE_MODE) {
    return <MaintenancePage />;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'TOF Sports International',
        url: BASE_URL,
        description:
          'Youth tennis development methodology, tennis coaching videos and digital tools for tennis coaches, clubs and federations.',
      },
      {
        '@type': 'WebSite',
        name: 'TOF Sports',
        url: BASE_URL,
        description:
          'Structured youth tennis development, tennis coaching methodology and practical tennis coaching resources.',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePage />
    </>
  );
}
