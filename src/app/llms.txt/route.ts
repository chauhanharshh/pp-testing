import { NextResponse } from 'next/server';

export async function GET() {
  const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com').trim();
  const baseUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;

  const body = `# PromoPartners

> PromoPartners is a full-service creative branding, web design, Next.js development, and digital marketing agency based in Haridwar, Uttarakhand, India.

## Core Pages

- [Home](${baseUrl}/): Agency overview, featured creative services, pricing plans, and FAQs.
- [About Us](${baseUrl}/about): Studio mission, team principles, and agency track record.
- [Services](${baseUrl}/services): Branding & identity, UI/UX & web design, Next.js web development, growth marketing, and design support retainers.
- [Digital Marketing Agency in Haridwar](${baseUrl}/digital-marketing-agency-haridwar): Local digital marketing, social media marketing, Meta ads, SEO, and pricing overview for Haridwar businesses.
- [Pricing](${baseUrl}/pricing): Monthly growth retainers, Meta ads packages, and custom web/branding tiers.
- [Blog](${baseUrl}/blog): Insights on branding, UI/UX design, web development, and marketing strategy.
- [Contact](${baseUrl}/contact): Project inquiry form, Haridwar studio address, phone, and email.

## Legal & Policies

- [Terms of Service](${baseUrl}/terms): Terms and conditions governing PromoPartners services and website usage.
- [Privacy Policy](${baseUrl}/privacy): Data collection, inquiry handling, and privacy commitments.

## Contact Details

- Email: hello@promopartnersmarketing.com
- Phone: +91 7668191106
- Location: House.No- 189 Street, Himgiri Colony, 162, Gyan Lok Colony, Kankhal, Haridwar, Uttarakhand 249408, India
- Instagram: https://www.instagram.com/promopartnersindia/
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
