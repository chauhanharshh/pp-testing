import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact Us & Start a Project',
  description: 'Ready to build something extraordinary? Connect with PromoPartners for custom website design, brand transformations, and digital marketing strategies.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | PromoPartners',
    description: 'Connect with PromoPartners to schedule a discovery call or discuss your next digital project.',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
