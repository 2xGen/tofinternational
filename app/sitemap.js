import { getPublicSiteUrl } from '@/lib/siteUrl';

const BASE_URL = getPublicSiteUrl();

export default function sitemap() {
  const lastModified = new Date('2026-12-08');
  return [
    { url: BASE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/coaches`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/clubs`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/federations`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/methodology`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/platform`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/coaching-videos`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/licenses`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/ambassadors/ruben-neyens`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
