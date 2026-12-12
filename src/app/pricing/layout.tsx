import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Pricing & Growth Plans',
  description: 'Transparent, results-oriented pricing packages for social media management, brand elevation, content production, and full-scale business growth.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: 'Pricing & Growth Plans | PromoPartners Marketing',
    description: 'Explore tailored digital marketing, Meta ads, and branding packages designed to scale your business.',
    url: '/pricing',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function PricingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
