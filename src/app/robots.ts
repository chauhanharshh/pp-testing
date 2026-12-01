import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com';

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/framer/images/'],
      disallow: ['/api/', '/_next/', '/404', '/works', '/framer/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
