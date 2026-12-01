import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com').trim();
  const baseUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/framer/images/'],
      disallow: ['/api/', '/_next/', '/404', '/works', '/framer/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
