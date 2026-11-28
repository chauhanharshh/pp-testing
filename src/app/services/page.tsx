import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';

export const metadata: Metadata = {
  title: 'Services',
  description: 'PromoPartners Marketing offers branding, UI/UX design, web development, and design support services.',
  alternates: {
    canonical: '/services',
  },
};

const services = [
  {
    number: '01',
    icon: '◈',
    title: 'Branding',
    subtitle: 'Build a brand that people remember.',
    tags: ['Logo Design', 'Visual Identity', 'Brand Guidelines', 'Graphic Design', 'Typography'],
    desc: 'Our branding services are designed to shape a strong and memorable identity for your business. We craft logos, visual systems, and brand guidelines that resonate with your audience and stand the test of time. Every element — from color palette to typography — is chosen with intention.',
    features: [
      'Logo & wordmark design',
      'Full brand identity system',
      'Color palette & typography',
      'Brand guidelines document',
      'Business card & stationery',
      'Social media kit',
    ],
    color: '#e8e0d5',
  },
  {
    number: '02',
    icon: '◎',
    title: 'UI/UX Design',
    subtitle: 'Interfaces that users love to use.',
    tags: ['Web & App Design', 'UX Research', 'Prototyping', 'Wireframing', 'User Testing'],
    desc: 'Our UI/UX design services focus on creating intuitive and engaging digital experiences. We craft interfaces, interactions, and flows that delight users and drive results. From research to high-fidelity prototypes, we ensure every screen tells a clear story.',
    features: [
      'User research & personas',
      'Wireframing & user flows',
      'High-fidelity UI design',
      'Interactive prototypes',
      'Usability testing',
      'Design handoff to developers',
    ],
    color: '#d5e0e8',
  },
  {
    number: '03',
    icon: '⬡',
    title: 'Web Development',
    subtitle: 'Fast, beautiful, conversion-focused websites.',
    tags: ['Next.js', 'React', 'CMS Integration', 'E-Commerce', 'Performance'],
    desc: 'Our website development services are designed to build responsive and engaging sites for your business. We create layouts, visuals, and functionality that drive results. Built with modern technologies, our sites are fast, accessible, and optimized for search engines.',
    features: [
      'Custom website design & build',
      'CMS setup (WordPress, Sanity)',
      'E-commerce development',
      'SEO optimization',
      'Performance optimization',
      'Ongoing maintenance',
    ],
    color: '#e8d5e0',
  },
  {
    number: '04',
    icon: '◇',
    title: 'Design Support',
    subtitle: 'Consistent, on-brand creative — always.',
    tags: ['Motion Video', 'Interactive', 'Social Media', 'Print Design', 'Retainer'],
    desc: 'Our design support services help maintain consistency and quality across all your projects. We assist with visuals, layouts, and brand elements to ensure cohesive results across every channel. Perfect for growing teams that need ongoing creative capacity.',
    features: [
      'Monthly design retainer',
      'Social media graphics',
      'Motion & animation',
      'Presentation design',
      'Print & marketing collateral',
      'Ad creatives & banners',
    ],
    color: '#d5e8e0',
  },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'We start by deeply understanding your business, goals, audience, and competitors through research and stakeholder interviews.' },
  { step: '02', title: 'Strategy', desc: 'We define the creative direction, scope, and timeline. A clear roadmap ensures we stay aligned throughout the project.' },
  { step: '03', title: 'Design', desc: 'Our designers bring concepts to life with wireframes, mockups, and prototypes — iterating with your feedback at every stage.' },
  { step: '04', title: 'Deliver', desc: 'We hand over polished final files, guide your team through the transition, and offer continued support after launch.' },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-label label">Our Services</div>
            <h1 className="page-hero-title">
              Creative services<br />
              <em>that drive results</em>
            </h1>
            <p className="page-hero-desc">
              From strategy to execution — we provide end-to-end creative services that transform your brand and grow your business.
            </p>
            <div style={{ marginTop: '36px', display: 'flex', gap: '12px' }}>
              <Link href="/contact" className="btn btn-dark">Start a Project →</Link>
              <Link href="/pricing" className="btn btn-outline">View Pricing</Link>
            </div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="section" style={{ background: 'var(--bg-white)' }}>
          <div className="container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
              {services.map((service, i) => (
                <FadeIn key={service.number} delay={0.1}>
                <div
                  className="service-detail-row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
                    gap: '80px',
                    alignItems: 'center',
                    paddingBottom: '80px',
                    borderBottom: i < services.length - 1 ? '1px solid var(--border-light)' : 'none',
                  }}
                >
                  {/* Text */}
                  <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                      <span className="label">{service.number}</span>
                      <span style={{ width: '32px', height: '1px', background: 'var(--border-medium)' }} />
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                        {service.title}
                      </span>
                    </div>

                    <h2 style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(32px, 4vw, 52px)',
                      fontStyle: 'italic',
                      color: 'var(--text-black)',
                      letterSpacing: '-0.02em',
                      lineHeight: '1.1',
                      marginBottom: '20px',
                    }}>
                      {service.subtitle}
                    </h2>

                    <p style={{ fontSize: '16px', lineHeight: '1.75', color: 'var(--text-muted)', marginBottom: '32px' }}>
                      {service.desc}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                      {service.tags.map((tag) => (
                        <span key={tag} className="service-tag">{tag}</span>
                      ))}
                    </div>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {service.features.map((f) => (
                        <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'var(--text-primary)' }}>
                          <span style={{
                            width: '18px', height: '18px', borderRadius: '50%',
                            background: 'var(--bg-primary)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                            fontSize: '10px', flexShrink: 0, fontWeight: 600,
                          }}>✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact" className="btn btn-dark" style={{ marginTop: '32px' }}>
                      Get a Quote →
                    </Link>
                  </div>

                  {/* Visual card */}
                  <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                    <div style={{
                      background: service.color,
                      borderRadius: '24px',
                      aspectRatio: '4/3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(48px, 8vw, 96px)',
                        fontStyle: 'italic',
                        color: 'rgba(0,0,0,0.12)',
                        letterSpacing: '-0.03em',
                        lineHeight: '1',
                        textAlign: 'center',
                        padding: '20px',
                      }}>
                        {service.title}
                      </span>
                      <div style={{
                        position: 'absolute',
                        bottom: '24px',
                        left: '24px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'rgba(0,0,0,0.3)',
                      }}>
                        PromoPartners — {service.number}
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

        {/* Our Process */}
        <section className="section" style={{ background: 'var(--bg-primary)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <div className="label" style={{ marginBottom: '16px' }}>How We Work</div>
              <h2 className="section-title" style={{ margin: '0 auto' }}>
                Our proven<br />
                <em>4-step process</em>
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              {process.map((p, i) => (
                <FadeIn key={p.step} delay={i * 0.15}>
                <div style={{
                  background: 'var(--bg-white)',
                  borderRadius: '16px',
                  padding: '36px 28px',
                  border: '1px solid var(--border-light)',
                  position: 'relative',
                  height: '100%',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--text-muted)',
                    marginBottom: '20px',
                  }}>
                    {p.step}
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '26px',
                    fontStyle: 'italic',
                    color: 'var(--text-black)',
                    marginBottom: '12px',
                  }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--text-muted)' }}>
                    {p.desc}
                  </p>
                  {i < process.length - 1 && (
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      right: '-13px',
                      transform: 'translateY(-50%)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '18px',
                      color: 'var(--border-medium)',
                      zIndex: 1,
                    }}>→</div>
                  )}
                </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="cta-band">
          <div className="container">
            <h2 className="cta-band-title">
              Ready to get started<br />
              <em>on your project?</em>
            </h2>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-white">Book a Free Call →</Link>
              <Link href="/pricing" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.2)' }}>
                See Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
