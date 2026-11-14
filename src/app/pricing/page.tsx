'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter Growth',
    desc: 'Perfect for businesses looking to build a strong online presence without investing in video production.',
    price: '7,999',
    featured: false,
    cta: 'Get Started',
    bestFor: 'Cafes, restaurants, salons, gyms, clothing stores, clinics, real estate agents, startups.',
    features: [
      { text: 'Instagram & Facebook handling', included: true },
      { text: '12 static posts/month', included: true },
      { text: '8 custom stories', included: true },
      { text: 'Content calendar & hashtag research', included: true },
      { text: 'Professional captions & CTAs', included: true },
      { text: 'Monthly performance report', included: true },
      { text: 'WhatsApp support', included: true },
      { text: 'Reels & video shoots', included: false },
      { text: 'Meta ads setup', included: false },
    ],
  },
  {
    name: 'Growth Plus',
    desc: 'The perfect balance of premium content production and consistent social media growth.',
    price: '17,999',
    featured: false,
    cta: 'Start Growing',
    bestFor: 'Restaurants, cafes, salons, clinics, real estate, educational institutes, growing brands.',
    badge: '🥈',
    features: [
      { text: 'IG & FB management', included: true },
      { text: '2 premium production reels (cameraman + model)', included: true },
      { text: '3 mobile reels', included: true },
      { text: '12 posts & 12 stories/month', included: true },
      { text: 'Content calendar & hashtag research', included: true },
      { text: 'Monthly performance report', included: true },
      { text: 'WhatsApp support', included: true },
      { text: 'Meta ads setup', included: false },
    ],
  },
  {
    name: 'Business Growth',
    desc: 'A complete growth-focused package for businesses looking to scale online presence.',
    price: '29,999',
    featured: true,
    cta: 'Let\'s Scale',
    badge: '🥇 Most Popular',
    bestFor: 'Brands looking for aggressive growth with high-quality video content.',
    features: [
      { text: 'IG & FB management', included: true },
      { text: '4 premium production reels (cameraman + model)', included: true },
      { text: '4 mobile reels', included: true },
      { text: '12 posts & 16 stories', included: true },
      { text: 'Monthly content calendar', included: true },
      { text: 'Meta ads setup & monitoring', included: true },
      { text: 'Monthly performance report + strategy call', included: true },
      { text: 'Priority WhatsApp support', included: true },
    ],
  },
  {
    name: 'Brand Authority',
    desc: 'Premium package for max visibility, high-quality content & consistent growth.',
    price: '49,999',
    featured: false,
    cta: 'Become an Authority',
    badge: '💎 Premium',
    bestFor: 'Top-tier brands wanting maximum reach, authority, and dedicated management.',
    features: [
      { text: 'IG & FB management', included: true },
      { text: '8 premium production reels (cameraman + model)', included: true },
      { text: '8 mobile reels', included: true },
      { text: '16 posts & 20 stories', included: true },
      { text: 'Advanced content calendar', included: true },
      { text: 'Meta ads setup & monitoring', included: true },
      { text: 'Detailed monthly report & strategy meeting', included: true },
      { text: 'Dedicated account manager & priority support', included: true },
    ],
  },
];

const faqs = [
  {
    q: 'Can I upgrade my plan later?',
    a: 'Absolutely. You can upgrade to a higher plan at any time. Our team will ensure a smooth transition with no interruption to ongoing work.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept UPI, bank transfers, and all major credit/debit cards. Invoices are generated at the start of the billing cycle.',
  },
  {
    q: 'Are ad spends included in the pricing?',
    a: 'No, the pricing covers our management, creative, and setup fees. The actual ad spend (budget) goes directly to Meta/Google and is decided by you.',
  },
  {
    q: 'What happens after I sign up?',
    a: 'After signing up, you\'ll receive an onboarding form. We\'ll schedule a kick-off call within 24 hours to plan your content strategy and timeline.',
  },
  {
    q: 'Is there a minimum contract period?',
    a: 'We recommend a minimum 3-month commitment to see tangible growth and ROI, but our services are billed month-to-month.',
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-label label">Pricing & Packages</div>
            <h1 className="page-hero-title">
              Simple, transparent<br />
              <em>growth plans</em>
            </h1>
            <p className="page-hero-desc">
              No hidden fees. No surprises. Just high-quality content production and management to scale your brand.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section style={{ padding: '0 0 100px', background: 'var(--bg-white)' }}>
          <div className="container">
            <div className="pricing-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px',
              alignItems: 'stretch',
            }}>
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  style={{
                    borderRadius: '20px',
                    padding: '36px',
                    border: plan.featured ? 'none' : '1px solid var(--border-light)',
                    background: plan.featured ? 'var(--bg-dark)' : 'var(--bg-primary)',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: plan.featured ? '0 24px 80px rgba(0,0,0,0.15)' : 'none',
                  }}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div style={{
                      position: 'absolute',
                      top: '-14px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'var(--bg-white)',
                      color: 'var(--text-black)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '6px 16px',
                      borderRadius: '100px',
                      border: '1px solid var(--border-light)',
                      whiteSpace: 'nowrap',
                    }}>
                      {plan.badge}
                    </div>
                  )}

                  {/* Plan name */}
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: plan.featured ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)',
                    marginBottom: '20px',
                  }}>
                    {plan.name}
                  </div>

                  {/* Price */}
                  <div style={{ marginBottom: '16px' }}>
                    <span style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(36px, 4vw, 48px)',
                      fontWeight: 800,
                      color: plan.featured ? 'white' : 'var(--text-black)',
                      letterSpacing: '-0.03em',
                      lineHeight: '1',
                    }}>
                      ₹{plan.price}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      color: plan.featured ? 'rgba(255,255,255,0.4)' : 'var(--text-muted)',
                      marginLeft: '6px',
                    }}>
                      / mo
                    </span>
                  </div>

                  <p style={{
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: plan.featured ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)',
                    marginBottom: '28px',
                  }}>
                    {plan.desc}
                  </p>

                  <div style={{
                    fontSize: '13px',
                    fontStyle: 'italic',
                    color: plan.featured ? 'rgba(255,255,255,0.9)' : 'var(--text-black)',
                    padding: '12px',
                    background: plan.featured ? 'rgba(255,255,255,0.1)' : 'white',
                    borderRadius: '8px',
                    marginBottom: '28px',
                  }}>
                    <span style={{ fontWeight: 600 }}>Best for:</span> {plan.bestFor}
                  </div>

                  {/* CTA */}
                  <Link
                    href="/contact"
                    className={plan.featured ? 'btn btn-white' : 'btn btn-dark'}
                    style={{ display: 'block', textAlign: 'center', marginBottom: '32px', width: '100%' }}
                  >
                    {plan.cta} →
                  </Link>

                  {/* Divider */}
                  <div style={{
                    height: '1px',
                    background: plan.featured ? 'rgba(255,255,255,0.08)' : 'var(--border-light)',
                    marginBottom: '24px',
                  }} />

                  {/* Features */}
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', flexGrow: 1 }}>
                    {plan.features.map((f) => (
                      <li key={f.text} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '13px',
                        lineHeight: '1.4',
                        color: !f.included
                          ? (plan.featured ? 'rgba(255,255,255,0.2)' : 'var(--border-medium)')
                          : (plan.featured ? 'rgba(255,255,255,0.8)' : 'var(--text-primary)'),
                        textDecoration: !f.included ? 'line-through' : 'none',
                      }}>
                        <span style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: f.included
                            ? (plan.featured ? 'rgba(255,255,255,0.12)' : 'var(--bg-card)')
                            : 'transparent',
                          border: !f.included ? `1px solid ${plan.featured ? 'rgba(255,255,255,0.1)' : 'var(--border-light)'}` : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          flexShrink: 0,
                          color: plan.featured ? 'white' : 'var(--text-black)',
                          fontWeight: 700,
                          marginTop: '2px',
                        }}>
                          {f.included ? '✓' : ''}
                        </span>
                        {f.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Add-on Services Note */}
            <div style={{
              marginTop: '60px',
              padding: '40px',
              borderRadius: '16px',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '24px'
            }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontStyle: 'italic', color: 'var(--text-black)', marginBottom: '12px' }}>
                  Custom Add-on Services
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '600px' }}>
                  Need more? We offer Extra Reels, iPhone/Drone shoots, Website Development, Landing Pages, Branding Kits, Logo Design, Google Business Profile setup, and Meta ads setup. Custom quotes available.
                </p>
              </div>
              <Link href="/contact" className="btn btn-dark">Request Add-ons</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: '100px 0', background: 'var(--bg-white)', borderTop: '1px solid var(--border-light)' }}>
          <div className="container">
            <div style={{ maxWidth: '680px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <div className="label" style={{ marginBottom: '14px' }}>FAQ</div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', color: 'var(--text-black)', letterSpacing: '-0.02em' }}>
                  Common questions
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {faqs.map((faq, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        padding: '22px 0',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: 'var(--text-black)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      {faq.q}
                      <span style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: '1px solid var(--border-medium)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        flexShrink: 0,
                        transition: 'transform 0.3s ease',
                        transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)',
                      }}>+</span>
                    </button>
                    {openFaq === i && (
                      <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--text-muted)', paddingBottom: '22px' }}>
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-band">
          <div className="container">
            <h2 className="cta-band-title">
              Ready to invest in<br />
              <em>your brand?</em>
            </h2>
            <div className="cta-band-actions">
              <Link href="/contact" className="btn btn-white">Book a Free Call →</Link>
              <Link href="/services" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.2)' }}>
                View Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
