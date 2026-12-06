import { NextResponse } from 'next/server';

export async function GET() {
  const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com').trim();
  const baseUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;

  const serverCard = {
    schemaVersion: '2025-03-26',
    name: 'PromoPartners',
    version: '1.0.0',
    description:
      'Official MCP Server Card for PromoPartners — Creative Branding, Web Design & Digital Growth Agency in Haridwar, India.',
    url: baseUrl,
    endpoint: `${baseUrl}/api/contact`,
    transport: {
      type: 'http',
      url: `${baseUrl}/api/contact`,
    },
    documentationUrl: `${baseUrl}/llms.txt`,
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
    },
    tools: [
      {
        name: 'submit_project_inquiry',
        description:
          'Submit a client project inquiry (name, email, phone, company, selected services, budget, and project brief) to PromoPartners.',
        endpoint: `${baseUrl}/api/contact`,
        method: 'POST',
      },
    ],
    resources: [
      {
        name: 'llms.txt',
        uri: `${baseUrl}/llms.txt`,
        mimeType: 'text/plain',
      },
      {
        name: 'sitemap',
        uri: `${baseUrl}/sitemap.xml`,
        mimeType: 'application/xml',
      },
    ],
  };

  return NextResponse.json(serverCard, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
