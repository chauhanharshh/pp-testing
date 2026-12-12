import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact Us & Start a Project',
  description: 'Ready to build something extraordinary? Connect with PromoPartners for custom website design, brand transformations, and digital marketing strategies.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | PromoPartners Marketing',
    description: 'Connect with PromoPartners Marketing in Haridwar to schedule a discovery call or discuss your next digital project.',
    url: '/contact',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact PromoPartners Marketing',
  url: 'https://www.promopartnersmarketing.com/contact',
  mainEntity: {
    '@type': 'ProfessionalService',
    name: 'PromoPartners Marketing',
    url: 'https://www.promopartnersmarketing.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-7668191106',
      email: 'hello@promopartnersmarketing.com',
      contactType: 'customer service',
      areaServed: ['IN', 'US', 'GB', 'AE'],
      availableLanguage: ['English', 'Hindi'],
    },
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      {children}
    </>
  );
}
