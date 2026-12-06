import { NextResponse } from 'next/server';

export async function GET() {
  const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com').trim();
  const baseUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;

  const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Allow: /framer/images/
Disallow: /api/
Disallow: /_next/
Disallow: /404
Disallow: /works
Disallow: /framer/

Sitemap: ${baseUrl}/sitemap.xml
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
