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
  title: 'PromoPartners Marketing | Digital Marketing Agency in Haridwar',
  description:
    'PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PromoPartners Marketing | Digital Marketing Agency in Haridwar',
    description:
      'PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.',
    url: '/',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const homeSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: 'PromoPartners Marketing',
    alternateName: 'Promo Partners',
    url: 'https://www.promopartnersmarketing.com',
    logo: 'https://www.promopartnersmarketing.com/images/promo-agency-showcase.jpg',
    image: 'https://www.promopartnersmarketing.com/images/promo-agency-showcase.jpg',
    description:
      'PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.',
    telephone: '+91-7668191106',
    email: 'hello@promopartnersmarketing.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House.No- 189 Street, Himgiri Colony, 162, Gyan Lok Colony, Kankhal',
      addressLocality: 'Haridwar',
      addressRegion: 'Uttarakhand',
      postalCode: '249408',
      addressCountry: 'IN',
    },
    areaServed: ['Haridwar', 'Uttarakhand', 'India'],
    priceRange: '$$',
    sameAs: ['https://www.instagram.com/promopartnersindia/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Digital Marketing, Social Media Marketing, Meta Ads, SEO, Branding & Web Design',
    provider: {
      '@type': 'Organization',
      name: 'PromoPartners Marketing',
      url: 'https://www.promopartnersmarketing.com',
    },
    areaServed: ['Haridwar', 'Uttarakhand', 'India'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing & Creative Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding & Identity' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UI/UX & Web Design' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Development (Next.js)' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Design Support Retainers' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-Commerce Solutions' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Marketing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Meta Ads & Performance Marketing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO (Search Engine Optimization)' } },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What services does PromoPartners Marketing provide?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We offer a full suite of digital marketing and creative services including social media marketing, Meta ads, SEO, branding, UI/UX design, web development, and ongoing design support.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does a project usually take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Project timelines vary based on scope and complexity, but most projects take between two and six weeks, depending on research, revisions, client feedback, and overall project requirements.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you offer custom design solutions?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely. Every project we take on is fully customized to your brand, goals, and audience. We do not use templates — everything is crafted from scratch with your unique vision in mind.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I start a project with PromoPartners Marketing?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Simply reach out via our Contact page or book a free 30-minute discovery call. We will discuss your needs, timeline, and budget, then propose the best path forward.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you provide support after project completion?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We offer ongoing design and marketing support packages to ensure your brand stays consistent and your digital presence keeps evolving.',
        },
      },
    ],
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
