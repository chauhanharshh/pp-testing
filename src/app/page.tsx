import IntroAnimation from '@/components/IntroAnimation';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PromoPartners — Best Digital Marketing & Branding Agency in Haridwar',
  description:
    'PromoPartners is the best digital marketing agency in Haridwar, delivering ROI-driven Meta ads, branding, web design, and growth strategies across India.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PromoPartners — Best Digital Marketing & Branding Agency in Haridwar',
    description:
      'Full-service digital marketing, creative branding, and web design agency in Haridwar helping businesses scale across India.',
    url: '/',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const homeSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PromoPartners',
    url: 'https://www.promopartnersmarketing.com',
    publisher: {
      '@type': 'Organization',
      name: 'PromoPartners',
      url: 'https://www.promopartnersmarketing.com',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PromoPartners Marketing',
    url: 'https://www.promopartnersmarketing.com',
    logo: 'https://www.promopartnersmarketing.com/images/promo-agency-showcase.jpg',
    email: 'hello@promopartnersmarketing.com',
    telephone: '+91-7668191106',
    sameAs: ['https://www.instagram.com/promopartnersindia/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Digital Marketing, Branding & Web Design',
    provider: {
      '@type': 'ProfessionalService',
      name: 'PromoPartners',
      url: 'https://www.promopartnersmarketing.com',
    },
    areaServed: ['Haridwar', 'Uttarakhand', 'India'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Creative & Growth Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding & Identity' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UI/UX & Web Design' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Development (Next.js)' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Growth & Performance Marketing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Design Support Retainers' } },
      ],
    },
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemas) }}
      />
      <IntroAnimation />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />

        {/* CTA Band */}
        <section className="cta-band">
          <div className="container">
            <h2 className="cta-band-title">
              Ready to build something<br />
              <em>extraordinary?</em>
            </h2>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-white">
                Start a Project →
              </Link>
              <Link href="/services" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.2)' }}>
                Explore Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
