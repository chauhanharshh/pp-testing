import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    absolute: 'Best Digital Marketing Agency in Haridwar | PromoPartners',
  },
  description:
    'Looking for the best digital marketing agency in Haridwar? PromoPartners Marketing offers social media marketing, Meta ads, SEO, branding and web design.',
  alternates: {
    canonical: '/digital-marketing-agency-haridwar',
  },
  openGraph: {
    title: 'Best Digital Marketing Agency in Haridwar | PromoPartners',
    description:
      'PromoPartners Marketing is a Haridwar digital marketing agency delivering social media marketing, Meta ads, SEO, branding and web design across India.',
    url: '/digital-marketing-agency-haridwar',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const haridwarFaqs = [
  {
    q: 'Why is PromoPartners Marketing considered one of the best digital marketing agencies in Haridwar?',
    a: 'PromoPartners Marketing combines local market understanding in Haridwar and Uttarakhand with performance-driven Meta ads, high-retention social media reels, local SEO, and custom Next.js web design focused on measurable leads and sales.',
  },
  {
    q: 'What digital marketing services do you offer in Haridwar?',
    a: 'We provide Instagram and Facebook management, Meta Ads and lead generation, Local SEO and Google Business Profile optimization, brand identity design, custom website development, and ongoing creative retainers.',
  },
  {
    q: 'How much do digital marketing packages cost in Haridwar?',
    a: 'Our monthly social media and growth plans start at ₹7,999/month for Starter Growth and scale up to ₹49,999/month for full-service Brand Authority with reels production, Meta ads, and a dedicated manager.',
  },
  {
    q: 'Do you work with local businesses in Kankhal, SIDCUL, and nearby cities?',
    a: 'Yes. Based in Kankhal, Haridwar, we work closely with clinics, hotels, restaurants, schools, real estate brands, and SIDCUL manufacturers across Haridwar, Rishikesh, Roorkee, Dehradun, and pan-India.',
  },
  {
    q: 'How soon can I see results from Meta Ads and SEO?',
    a: 'Meta Ads and paid lead generation campaigns typically start generating inquiries within the first 7 to 14 days, while organic Local SEO and Google ranking improvements build steadily over 6 to 12 weeks.',
  },
];

const haridwarSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Digital Marketing Services in Haridwar',
    serviceType: 'Digital Marketing, Social Media Marketing, Meta Ads & Local SEO',
    provider: {
      '@type': ['Organization', 'ProfessionalService'],
      name: 'PromoPartners Marketing',
      url: 'https://www.promopartnersmarketing.com',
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
    },
    areaServed: ['Haridwar', 'Kankhal', 'Roorkee', 'Rishikesh', 'Uttarakhand', 'India'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: haridwarFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  },
];

const haridwarServices = [
  {
    num: '01',
    title: 'Social Media Marketing',
    desc: 'End-to-end Instagram and Facebook management with engaging reels, story sequences, and content calendars tailored to Haridwar and Indian audiences.',
    href: '/services',
    linkLabel: 'Explore social media services',
  },
  {
    num: '02',
    title: 'Meta Ads & Lead Generation',
    desc: 'Targeted Facebook and Instagram ad campaigns engineered to lower cost per lead, drive footfall, and generate qualified inquiries for local and D2C brands.',
    href: '/services',
    linkLabel: 'View performance marketing',
  },
  {
    num: '03',
    title: 'Local SEO & Google Ranking',
    desc: 'Google Business Profile optimization, local citations, and technical on-page SEO to help your business rank on Google Search and Maps in Haridwar.',
    href: '/services',
    linkLabel: 'See SEO capabilities',
  },
  {
    num: '04',
    title: 'Branding & Website Design',
    desc: 'Bespoke logos, brand guidelines, and fast Next.js websites built to convert visitors into paying customers from day one.',
    href: '/services',
    linkLabel: 'View web design & branding',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Audit & Discovery',
    desc: 'We review your current brand presence, local competitors in Haridwar, target audience, and revenue goals.',
  },
  {
    step: '02',
    title: 'Strategy & Creatives',
    desc: 'Our team builds a tailored content calendar, ad funnel, or website architecture with custom visuals and copy.',
  },
  {
    step: '03',
    title: 'Launch & Optimize',
    desc: 'We publish campaigns, monitor Meta Ads and SEO signals daily, and refine creatives based on real conversion data.',
  },
  {
    step: '04',
    title: 'Scale & Report',
    desc: 'You receive clear monthly performance reports tracking reach, leads, and ROI as we scale what works.',
  },
];

const whyChooseItems = [
  {
    title: 'Local Haridwar Expertise, National Standards',
    desc: 'Headquartered in Kankhal, Haridwar, we understand Uttarakhand consumer behavior while delivering agency-grade design and performance.',
  },
  {
    title: 'ROI & Lead-First Execution',
    desc: 'We focus on real business outcomes — qualified calls, store visits, and online inquiries — rather than vanity impressions.',
  },
  {
    title: '100% Custom Creative Craft',
    desc: 'Zero recycled templates. Every reel, ad creative, brand identity, and Next.js webpage is crafted specifically for your business.',
  },
  {
    title: 'Transparent Pricing & Direct Support',
    desc: 'Clear monthly packages with no hidden fees, plus direct communication via WhatsApp and scheduled strategy calls.',
  },
];

const pricingSummary = [
  {
    name: 'Starter Growth',
    price: '₹7,999',
    summary: 'IG & FB handling, 12 static posts, 8 custom stories, content calendar & monthly report.',
  },
  {
    name: 'Growth Plus',
    price: '₹17,999',
    summary: '2 premium production reels, 3 mobile reels, 12 posts, 12 stories & full management.',
  },
  {
    name: 'Business Growth',
    price: '₹29,999',
    summary: '4 premium reels, 4 mobile reels, 12 posts, 16 stories, Meta ads setup & strategy calls.',
  },
  {
    name: 'Brand Authority',
    price: '₹49,999',
    summary: '8 premium reels, 8 mobile reels, 16 posts, 20 stories, Meta ads & dedicated manager.',
  },
];

export default function DigitalMarketingAgencyHaridwarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(haridwarSchemas) }}
      />
      <Navbar />
      <main style={{ background: 'var(--bg-primary, #f2f2f0)', minHeight: '100vh', paddingTop: '110px' }}>
        {/* Hero Section (Single H1) */}
        <section style={{ padding: '40px 0 70px' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '16px',
              }}
            >
              HARIDWAR, UTTARAKHAND · DIGITAL GROWTH STUDIO
            </div>

            <h1
              style={{
                fontSize: 'clamp(36px, 5.8vw, 72px)',
                lineHeight: 1.06,
                fontWeight: 700,
                color: 'var(--text-black)',
                letterSpacing: '-0.03em',
                maxWidth: '960px',
                marginBottom: '24px',
              }}
            >
              Best Digital Marketing Agency{' '}
              <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--text-muted)' }}>
                in Haridwar
              </em>
            </h1>

            <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'var(--text-muted)', maxWidth: '720px', marginBottom: '32px' }}>
              PromoPartners Marketing helps ambitious businesses in Haridwar, Uttarakhand, and across India grow faster through high-converting Meta Ads, engaging social media marketing, Local SEO, and custom website design.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-dark">
                Book a Free Strategy Call →
              </Link>
              <Link href="/pricing" className="btn btn-outline">
                View Monthly Plans
              </Link>
              <Link href="/services" className="btn btn-outline">
                All Creative Services
              </Link>
            </div>
          </div>
        </section>

        {/* H2: Services */}
        <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              01 / SERVICES IN HARIDWAR
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontStyle: 'italic',
                color: 'var(--text-black)',
                marginBottom: '40px',
              }}
            >
              Full-Funnel Digital Marketing &amp; Design
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {haridwarServices.map((item) => (
                <div
                  key={item.num}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '20px',
                    padding: '32px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
                    {item.num}
                  </span>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-black)' }}>{item.title}</h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-muted)', marginBottom: '8px' }}>
                    {item.desc}
                  </p>
                  <Link
                    href={item.href}
                    style={{
                      marginTop: 'auto',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--text-black)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '4px',
                    }}
                  >
                    {item.linkLabel} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2: Process */}
        <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              02 / OUR PROCESS
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontStyle: 'italic',
                color: 'var(--text-black)',
                marginBottom: '40px',
              }}
            >
              How We Drive Measurable Growth
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              {processSteps.map((p) => (
                <div
                  key={p.step}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '18px',
                    padding: '28px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    STEP {p.step}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '8px' }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-muted)' }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2: Why Choose PromoPartners Marketing */}
        <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              03 / WHY CHOOSE US
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontStyle: 'italic',
                color: 'var(--text-black)',
                marginBottom: '40px',
              }}
            >
              Why Choose PromoPartners Marketing
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {whyChooseItems.map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '18px',
                    padding: '28px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/about" className="btn btn-outline">
                Learn About Our Studio →
              </Link>
              <Link href="/blog" className="btn btn-outline">
                Read Marketing Insights →
              </Link>
            </div>
          </div>
        </section>

        {/* H2: Pricing Summary */}
        <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              04 / PRICING SUMMARY
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontStyle: 'italic',
                color: 'var(--text-black)',
                marginBottom: '40px',
              }}
            >
              Transparent Monthly Growth Plans
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              {pricingSummary.map((plan) => (
                <div
                  key={plan.name}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '18px',
                    padding: '28px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-black)' }}>{plan.name}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontStyle: 'italic', color: 'var(--text-black)' }}>
                    {plan.price}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontStyle: 'normal', color: 'var(--text-muted)' }}> /mo</span>
                  </div>
                  <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--text-muted)' }}>{plan.summary}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '32px' }}>
              <Link href="/pricing" className="btn btn-dark">
                Compare Full Pricing &amp; Add-ons →
              </Link>
            </div>
          </div>
        </section>

        {/* H2: FAQs */}
        <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '920px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              05 / FREQUENTLY ASKED QUESTIONS
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontStyle: 'italic',
                color: 'var(--text-black)',
                marginBottom: '36px',
              }}
            >
              Haridwar Digital Marketing FAQs
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {haridwarFaqs.map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    borderRadius: '16px',
                    padding: '24px 28px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '8px' }}>
                    {faq.q}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.65, color: 'var(--text-muted)' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="cta-band">
          <div className="container">
            <h2 className="cta-band-title">
              Ready to grow your brand<br />
              <em>in Haridwar?</em>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', maxWidth: '600px', margin: '0 auto 28px', fontSize: '15px', lineHeight: 1.6 }}>
              Visit us at House.No- 189 Street, Himgiri Colony, 162, Gyan Lok Colony, Kankhal, Haridwar, Uttarakhand 249408, or call +91 7668191106.
            </p>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-white">
                Start Your Project →
              </Link>
              <Link href="/" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.22)' }}>
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
