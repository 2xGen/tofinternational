import dynamic from 'next/dynamic';

const CommercialRoadmapPage = dynamic(() => import('@/views/CommercialRoadmapPage'), {
  ssr: false,
});

export const metadata = {
  title: 'Commercial Roadmap 2027 | TOF Sports (intern)',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CommercialRoadmapPage />;
}
