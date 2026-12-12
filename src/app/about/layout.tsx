import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about PromoPartners — a multidisciplinary design and growth studio engineering transformative brand identities, digital platforms, and campaigns.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | PromoPartners Marketing',
    description: 'Learn about PromoPartners Marketing — our mission, vision, and the Haridwar creative team driving digital excellence.',
    url: '/about',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
