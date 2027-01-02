import { getPublicSiteUrl } from '@/lib/siteUrl';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin-crm', '/admin-crm/'],
    },
    sitemap: `${getPublicSiteUrl()}/sitemap.xml`,
  };
}
