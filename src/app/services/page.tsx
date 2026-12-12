import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';

export const metadata: Metadata = {
  title: 'Services',
  description: 'PromoPartners Marketing in Haridwar offers branding, UI/UX design, Next.js web development, and performance marketing services across India.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services | PromoPartners Haridwar',
    description: 'PromoPartners Marketing in Haridwar offers branding, UI/UX design, Next.js web development, and performance marketing services across India.',
    url: '/services',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const services = [
  {
    number: '01',
    icon: '◈',
    title: 'Branding & Identity',
    contactService: 'Branding & Identity',
    subtitle: 'Build an iconic brand that people remember.',
    tags: ['Logo Design', 'Visual Identity', 'Brand Guidelines', 'Typography System', 'Packaging Design'],
    desc: 'Our branding services shape strong, memorable identities for ambitious businesses. We craft custom logos, visual systems, and comprehensive brand guidelines that resonate with your target audience and stand the test of time. Every design choice — from palette to typography — is intentional.',
    features: [
      'Bespoke logo & wordmark systems',
      'Complete visual identity architecture',
      'Curated typography & color hierarchy',
      'Comprehensive brand guidelines document',
      'Stationery & marketing collateral kit',
      'Social media launch toolkit',
    ],
    image: '/images/promo-branding.jpg',
  },
  {
    number: '02',
    icon: '◎',
    title: 'UI/UX & Web Design',
    contactService: 'UI/UX Design',
    subtitle: 'Interfaces engineered for emotion and conversion.',
    tags: ['Web Design', 'Mobile Apps', 'UX Research', 'Interactive Prototypes', 'Design Systems'],
    desc: 'We design intuitive, visually striking digital interfaces that delight users and drive real business outcomes. From in-depth user research and wireframing to high-fidelity Figma prototypes, we ensure every screen tells a compelling story and converts visitors into loyal customers.',
    features: [
      'Customer journey mapping & wireframes',
      'High-fidelity responsive UI design',
      'Interactive Figma prototypes',
      'Scalable design component systems',
      'Usability testing & CRO optimization',
      'Developer-ready asset handoff',
    ],
    image: '/images/promo-web-design.jpg',
  },
  {
    number: '03',
    icon: '⬡',
    title: 'Web Development',
    contactService: 'Web Development',
    subtitle: 'High-performance Next.js architectures built to scale.',
    tags: ['Next.js', 'React', 'TypeScript', 'Animation', 'SEO Ready', 'Fast CDN'],
    desc: 'We develop ultra-fast, modern web applications built for speed, responsiveness, and top search engine rankings. Utilizing the latest Next.js 14 stack, our code is semantic, accessible, mobile-first, and engineered for high traffic and rapid growth.',
    features: [
      'Custom Next.js & React architecture',
      'Mobile-responsive fluid layouts',
      'Sub-second page loading speeds',
      'Technical SEO & Schema.org integration',
      'Micro-animations & interactive physics',
      'Secure hosting & CDN deployment',
    ],
    image: '/images/promo-development.jpg',
  },
  {
    number: '04',
    icon: '✦',
    title: 'Growth Marketing',
    contactService: 'Marketing & Growth',
    subtitle: 'Data-driven campaigns that capture market share.',
    tags: ['Meta Ads', 'Social Media', 'Performance Marketing', 'Reels Production', 'SEO'],
    desc: 'We engineer growth campaigns that connect with your audience and turn impressions into revenue. From high-converting ad creatives and organic social media handling to end-to-end performance marketing, we help brands scale predictably.',
    features: [
      'Full social media management (IG & FB)',
      'High-converting static & reel ad creatives',
      'Audience targeting & Meta ads setup',
      'Content calendar & hashtag optimization',
      'Monthly analytics & performance reporting',
      'Ongoing CRO & campaign iteration',
    ],
    image: '/images/promo-marketing.jpg',
  },
  {
    number: '05',
    icon: '◇',
    title: 'Design Support Retainers',
    contactService: 'Design Support Retainer',
    subtitle: 'Consistent, senior creative support — on demand.',
    tags: ['Creative Retainer', 'Motion Video', 'Ad Creatives', 'Pitch Decks', 'Dedicated Support'],
    desc: 'Our design support retainers provide ongoing, high-velocity creative capacity for scaling companies. Whether you need daily marketing assets, pitch deck polish, or motion graphics, our senior designers act as your dedicated in-house creative department.',
    features: [
      'Priority monthly creative retainers',
      'Fast turnaround on marketing collateral',
      'Motion graphics & animated assets',
      'Investor pitch decks & presentations',
      'Direct WhatsApp & Slack communication',
      'Flexible month-to-month bandwidth',
    ],
    image: '/images/promo-support.jpg',
  },
  {
    number: '06',
    icon: '◎',
    title: 'Social Media Marketing',
    contactService: 'Marketing & Growth',
    subtitle: 'Consistent brand storytelling that builds loyal audiences.',
    tags: ['Social Media Marketing in Haridwar', 'Instagram & Facebook', 'Reels Production', 'Content Calendar'],
    desc: 'From social media marketing in Haridwar to nationwide brand campaigns, we manage your Instagram and Facebook channels end-to-end with high-retention reels, custom graphics, and consistent community growth.',
    features: [
      'Complete Instagram & Facebook management',
      'High-converting reels & short-form video scripts',
      'Monthly content calendar & trend strategy',
      'Consistent brand voice & visual grid',
      'Audience engagement & growth tracking',
      'Monthly analytics & performance insights',
    ],
    image: '/images/promo-marketing.jpg',
  },
  {
    number: '07',
    icon: '✦',
    title: 'Meta Ads & Performance Marketing',
    contactService: 'Marketing & Growth',
    subtitle: 'ROI-driven paid campaigns built for qualified leads.',
    tags: ['Meta Ads', 'Performance Marketing', 'Lead Generation', 'ROAS Optimization', 'Retargeting'],
    desc: 'We design, launch, and optimize high-converting Meta Ads campaigns that turn ad spend into measurable revenue. Every funnel is backed by A/B tested creatives, precise audience targeting, and clear conversion tracking.',
    features: [
      'Full Meta Ads (Facebook & Instagram) campaign setup',
      'High-converting ad creatives & copywriting',
      'Pixel, Conversion API & funnel tracking',
      'A/B creative testing & budget scaling',
      'Retargeting & lookalike audience architecture',
      'Transparent CPL & ROAS reporting',
    ],
    image: '/images/promo-agency-showcase.jpg',
  },
  {
    number: '08',
    icon: '◈',
    title: 'SEO & Local Search',
    contactService: 'Web Development',
    subtitle: 'Rank higher on Google and capture high-intent traffic.',
    tags: ['Local SEO Haridwar', 'Technical SEO', 'On-Page Optimization', 'Schema Markup', 'Google Business Profile'],
    desc: 'Our SEO services help businesses in Haridwar and across India rank for high-intent keywords. We combine clean Next.js technical SEO, structured data, and local search optimization to drive sustainable organic leads.',
    features: [
      'Local SEO & Google Business Profile optimization',
      'Technical site speed & crawlability audits',
      'On-page metadata, headings & internal linking',
      'Structured data (JSON-LD) implementation',
      'Keyword research & competitor gap analysis',
      'Monthly ranking & organic traffic reporting',
    ],
    image: '/images/promo-development.jpg',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg-primary, #f2f2f0)', minHeight: '100vh', paddingTop: '110px' }}>
        {/* Page Hero */}
        <section style={{ padding: '40px 0 60px' }}>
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
              01 / OUR SERVICES
            </div>

            <h1
              style={{
                fontSize: 'clamp(40px, 6.5vw, 84px)',
                lineHeight: 1.05,
                fontWeight: 700,
                color: 'var(--text-black)',
                letterSpacing: '-0.03em',
                maxWidth: '920px',
                marginBottom: '20px',
              }}
            >
              Creative services <br />
              <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--text-muted)' }}>
                that drive measurable growth.
              </em>
            </h1>

            <p
              style={{
                fontSize: '18px',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                maxWidth: '620px',
                marginBottom: '32px',
              }}
            >
              From brand identity systems to custom Next.js development and data-driven marketing — we deliver full-funnel creative solutions tailored to ambitious businesses.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-dark">Start a Project →</Link>
              <Link href="/pricing" className="btn btn-outline">View Growth Plans</Link>
              <Link href="/digital-marketing-agency-haridwar" className="btn btn-outline">Digital Marketing Agency in Haridwar →</Link>
            </div>
          </div>
        </section>

        {/* Services Detail List */}
        <section style={{ padding: '40px 0 90px', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '90px' }}>
              {services.map((service, i) => (
                <FadeIn key={service.number} delay={0.1}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: i % 2 === 0 ? '1.15fr 0.85fr' : '0.85fr 1.15fr',
                      gap: '64px',
                      alignItems: 'center',
                    }}
                    className="service-detail-row"
                  >
                    {/* Text Details Side */}
                    <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <span className="label" style={{ padding: '4px 10px', borderRadius: '4px' }}>
                          {service.number}
                        </span>
                        <span style={{ width: '28px', height: '1px', background: 'var(--border-medium, rgba(0,0,0,0.15))' }} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                          {service.title}
                        </span>
                      </div>

                      <h2
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 'clamp(30px, 3.8vw, 48px)',
                          fontStyle: 'italic',
                          color: 'var(--text-black)',
                          letterSpacing: '-0.02em',
                          lineHeight: '1.12',
                          marginBottom: '18px',
                        }}
                      >
                        {service.subtitle}
                      </h2>

                      <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '24px' }}>
                        {service.desc}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              letterSpacing: '0.04em',
                              padding: '6px 12px',
                              borderRadius: '999px',
                              background: 'var(--bg-white, #ffffff)',
                              border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                              color: 'var(--text-black)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px', padding: 0 }}>
                        {service.features.map((f) => (
                          <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'var(--text-black)' }}>
                            <span
                              style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: 'var(--text-black)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '11px',
                                flexShrink: 0,
                                fontWeight: 700,
                              }}
                            >
                              ✓
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/contact?service=${encodeURIComponent(service.contactService || service.title)}`}
                        className="btn btn-dark"
                      >
                        Get Started with {service.title} →
                      </Link>
                    </div>

                    {/* Accurate Generated Image Card Side */}
                    <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                      <div
                        style={{
                          position: 'relative',
                          borderRadius: '24px',
                          aspectRatio: '4/3',
                          overflow: 'hidden',
                          border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                          boxShadow: '0 8px 30px rgba(0,0,0,0.05)',
                        }}
                      >
                        <Image
                          src={service.image}
                          alt={`PromoPartners ${service.title} Service Showcase`}
                          fill
                          style={{ objectFit: 'cover' }}
                          quality={90}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)',
                            pointerEvents: 'none',
                          }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '20px',
                            left: '20px',
                            right: '20px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            color: '#ffffff',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              background: 'rgba(0,0,0,0.5)',
                              backdropFilter: 'blur(8px)',
                              padding: '5px 14px',
                              borderRadius: '999px',
                              border: '1px solid rgba(255,255,255,0.15)',
                            }}
                          >
                            {service.number} / {service.title}
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              opacity: 0.85,
                            }}
                          >
                            PromoPartners ®
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Scroll Section */}
        <WhyChooseUsSection />

        {/* CTA Band */}
        <section className="cta-band">
          <div className="container" style={{ maxWidth: '900px' }}>
            <h2 className="cta-band-title">
              Ready to get started<br />
              <em>on your project?</em>
            </h2>
            <div className="cta-band-actions" style={{ marginTop: '28px' }}>
              <Link href="/contact" className="btn btn-white">Book a Free Call →</Link>
              <Link href="/pricing" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' }}>
                See Pricing Plans
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
