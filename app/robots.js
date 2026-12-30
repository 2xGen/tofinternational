export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin-crm', '/admin-crm/'],
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://tofsports.com'}/sitemap.xml`,
  };
}
