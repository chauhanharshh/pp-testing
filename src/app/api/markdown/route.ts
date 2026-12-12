import { NextRequest, NextResponse } from 'next/server';

const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promopartnersmarketing.com').trim();
const baseUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;

const pagesMarkdown: Record<string, string> = {
  '/': `# PromoPartners — Best Digital Marketing & Branding Agency in Haridwar

> Full-service creative branding, UI/UX design, Next.js web development, and ROI-driven digital marketing agency in Haridwar, Uttarakhand, India.

## About PromoPartners

Promo Partners is a full-service marketing and design agency based in Haridwar, Uttarakhand, building standout brands and high-converting digital experiences across India.

- [About Us](${baseUrl}/about)
- [Our Services](${baseUrl}/services)
- [Pricing & Growth Plans](${baseUrl}/pricing)
- [Blog](${baseUrl}/blog)
- [Contact Us](${baseUrl}/contact)
- [Terms of Service](${baseUrl}/terms)
- [Privacy Policy](${baseUrl}/privacy)

## Services Offered

1. **Branding & Identity** — Bespoke logos, visual identity systems, typography, and brand guidelines.
2. **UI/UX & Web Design** — Customer journey mapping, responsive interfaces, Figma prototypes, and design systems.
3. **Web Development** — High-performance Next.js & React architectures, technical SEO, and fast CDN deployment.
4. **Growth Marketing** — Social media management, Meta ads, reels production, and performance marketing.
5. **Design Support Retainers** — Dedicated ongoing creative support, pitch decks, and motion assets.

## Contact

- Email: hello@promopartnersmarketing.com
- Phone: +91 7668191106
- Location: House.No- 189 Street, Himgiri Colony, 162, Gyan Lok Colony, Kankhal, Haridwar, Uttarakhand 249408, India
- Instagram: https://www.instagram.com/promopartnersindia/
`,

  '/about': `# About PromoPartners

> Multidisciplinary design and growth studio in Haridwar, India engineering transformative brand identities, digital platforms, and campaigns.

- **Projects Shipped:** 50+ across tech, retail, and consumer brands
- **Bespoke Craft:** 100% hand-crafted, zero templates
- **Client Retention:** 99% long-term partnerships
- **Response Time:** Within 24 hours

[Start a Project](${baseUrl}/contact) | [Explore Services](${baseUrl}/services)
`,

  '/services': `# Creative & Marketing Services — PromoPartners

> Branding, UI/UX design, Next.js web development, growth marketing, and dedicated design support retainers.

1. **Branding & Identity** — Logo design, visual identity, brand guidelines, typography systems, packaging.
2. **UI/UX & Web Design** — Web design, mobile apps, UX research, interactive Figma prototypes, design systems.
3. **Web Development** — Next.js, React, TypeScript, technical SEO, and fast CDN deployment.
4. **Growth Marketing** — Meta ads, social media management, performance marketing, reels production, and SEO.
5. **Design Support Retainers** — Monthly creative retainers, motion video, ad creatives, and pitch decks.

[Get Started](${baseUrl}/contact) | [View Growth Plans](${baseUrl}/pricing)
`,

  '/pricing': `# Pricing & Growth Plans — PromoPartners

> Transparent packages for social media management, content production, Meta ads, and brand growth.

- **Starter Growth** (₹7,999/month) — Instagram & Facebook handling, 12 static posts, 8 custom stories, content calendar, monthly report.
- **Scale & Performance** — Reels & video production, Meta ads setup & optimization, dedicated growth strategy.
- **Custom Web & Branding** — Tailored scope for Next.js websites and complete brand identity systems.

[Book a Discovery Call](${baseUrl}/contact)
`,

  '/blog': `# PromoPartners Blog

> Actionable insights on branding, UI/UX design, Next.js web development, and digital marketing strategy.

- Building a Strong Brand Online: The Complete 2025 Guide
- Maximizing Remote Productivity for Creative Teams
- Effective Leadership in Modern Creative Studios
- Why Micro-Interactions Make or Break Your App
- The Power of Consistent Brand Messaging Across Channels
- Next.js in 2025: Why It's Still the Best Choice
- Logo Design Trends That Will Define 2025
`,

  '/contact': `# Contact PromoPartners

> Connect with PromoPartners in Haridwar, India for custom web design, branding, and digital marketing.

- **Email:** hello@promopartnersmarketing.com
- **Phone:** +91 7668191106
- **Studio:** House.No- 189 Street, Himgiri Colony, 162, Gyan Lok Colony, Kankhal, Haridwar, Uttarakhand 249408, India (Serving India, USA, UK, UAE)
- **Hours:** Mon – Sat, 9:00 AM – 7:00 PM IST
`,

  '/terms': `# Terms of Service — PromoPartners

Terms and conditions governing the use of www.promopartnersmarketing.com and PromoPartners Marketing services. Contact hello@promopartnersmarketing.com for inquiries.
`,

  '/privacy': `# Privacy Policy — PromoPartners

PromoPartners Marketing collects inquiry data solely to respond to project requests and deliver services. We never sell client data. Contact hello@promopartnersmarketing.com for data requests.
`,

  '/digital-marketing-agency-haridwar': `# Best Digital Marketing Agency in Haridwar — PromoPartners Marketing

> PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, SEO, branding and web design across India.

## Services in Haridwar
- Social Media Marketing (Instagram & Facebook, Reels)
- Meta Ads & Lead Generation
- Local SEO & Google Business Profile Optimization
- Branding & Custom Next.js Web Design

## Monthly Plans
- Starter Growth: ₹7,999/mo
- Growth Plus: ₹17,999/mo
- Business Growth: ₹29,999/mo
- Brand Authority: ₹49,999/mo

[Contact Us](${baseUrl}/contact) | [View Pricing](${baseUrl}/pricing) | [All Services](${baseUrl}/services)
`,
};

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('path') || '/';
  const normalized = path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path;
  const markdown = pagesMarkdown[normalized];

  if (!markdown) {
    return new NextResponse('# 404 Not Found\n\nThe requested page does not exist.\n', {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
      },
    });
  }

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
