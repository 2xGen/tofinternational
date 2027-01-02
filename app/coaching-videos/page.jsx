import dynamic from 'next/dynamic';
import {
  FREE_COACHING_VIDEOS,
  STAGE_COLORS,
  vimeoEmbedUrl,
  vimeoWatchUrl,
} from '@/data/coachingVideos';

import { getPublicSiteUrl } from '@/lib/siteUrl';

const CoachingVideosPage = dynamic(() => import('@/views/CoachingVideosPage'));

const BASE_URL = getPublicSiteUrl();

const title = 'Tennis Coaching Videos & Youth Tennis Drills | TOF Sports';
const description =
  'Explore free Red, Orange and Green tennis coaching videos, youth tennis drills and structured tennis exercises. Unlock the full TOF tennis coaching library for $120/year.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/coaching-videos',
  },
  openGraph: {
    title,
    description,
    url: '/coaching-videos',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

function buildVideoJsonLd() {
  return FREE_COACHING_VIDEOS.filter((v) => v.vimeoId).map((video) => {
    const stage = STAGE_COLORS[video.stage];
    return {
      '@type': 'VideoObject',
      name: video.title,
      description: video.description,
      thumbnailUrl: video.thumbnail?.src
        ? [`${BASE_URL}${video.thumbnail.src}`]
        : undefined,
      contentUrl: vimeoWatchUrl(video.vimeoId),
      embedUrl: vimeoEmbedUrl(video.vimeoId),
      publisher: {
        '@type': 'Organization',
        name: 'TOF Sports International',
      },
      genre: stage?.label || 'Tennis coaching',
    };
  });
}

export default function Page() {
  const videos = buildVideoJsonLd();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Coaching Videos',
            item: `${BASE_URL}/coaching-videos`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'TOF Coaching Video Library',
        description,
        url: `${BASE_URL}/coaching-videos`,
      },
      ...videos,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CoachingVideosPage />
    </>
  );
}
