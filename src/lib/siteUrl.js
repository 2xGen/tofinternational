export function getPublicSiteUrl() {
  const cleaned = String(process.env.NEXT_PUBLIC_SITE_URL || 'https://tofsports.com')
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\/$/, '');
  return cleaned || 'https://tofsports.com';
}
