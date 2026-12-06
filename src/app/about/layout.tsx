import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about PromoPartners — a multidisciplinary design and growth studio engineering transformative brand identities, digital platforms, and campaigns.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | PromoPartners',
    description: 'Learn about PromoPartners — our mission, vision, and the team driving digital excellence.',
    url: '/about',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
