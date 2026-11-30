'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const stats = [
  { value: '50+', label: 'Projects Shipped', desc: 'Across tech, retail, and consumer brands' },
  { value: '100%', label: 'Bespoke Craft', desc: 'Zero templates. Every pixel hand-crafted' },
  { value: '99%', label: 'Client Retention', desc: 'Long-term partnerships and retainer support' },
  { value: '24h', label: 'Response Time', desc: 'Direct access to senior creative leads' },
];

const pillars = [
  {
    num: '01',
    title: 'Mission',
    heading: 'Make It Matter',
    desc: 'We partner with ambitious founders to engineer thoughtful, high-conversion digital experiences that actually drive business growth. Our mission is to bridge the chasm between artistic visual design and measurable commercial strategy.',
  },
  {
    num: '02',
    title: 'Vision',
    heading: 'Build What Lasts',
    desc: 'In an era of disposable digital trends, we design brand identities and web platforms built to endure. We imagine a digital landscape where every interaction feels intentional, confident, and unmistakably distinct.',
  },
  {
    num: '03',
    title: 'Values',
    heading: 'Radical Clarity',
    desc: 'We believe in clear thinking, clean systems, and honest collaboration. No agency bureaucracy, no inflated fluff — just direct communication, meticulous craft, and relentless execution from concept to launch.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Market Immersion',
    desc: 'We dissect your business model, customer psychology, and competitors to uncover your brand’s unfair competitive advantage.',
  },
  {
    step: '02',
    title: 'Brand Strategy & Visual Architecture',
    desc: 'Defining core brand positioning, typographic personality, design tokens, and modular visual language.',
  },
  {
    step: '03',
    title: 'High-Fidelity UI/UX & Prototyping',
    desc: 'Translating strategy into seamless, intuitive interfaces designed for frictionless customer journeys and maximum conversion.',
  },
  {
    step: '04',
    title: 'Modern Engineering & Motion',
    desc: 'Developing on ultra-fast modern frameworks (Next.js, React) with micro-interactions, responsive fluidity, and rigorous SEO.',
  },
  {
    step: '05',
    title: 'Launch, Measurement & Growth',
    desc: 'Flawless deployment followed by active performance monitoring, CRO iteration, and ongoing creative retainer support.',
  },
];

export default function AboutPage() {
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
              01 / ABOUT PROMOPARTNERS
            </div>

            <h1
              style={{
                fontSize: 'clamp(40px, 6.5vw, 84px)',
                lineHeight: 1.05,
                fontWeight: 700,
                color: 'var(--text-black)',
                letterSpacing: '-0.03em',
                maxWidth: '960px',
                marginBottom: '24px',
              }}
            >
              Designing Experiences That <br />
              <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--text-muted)' }}>
                Inspire, Endure & Transform.
              </em>
            </h1>

            <p
              style={{
                fontSize: '19px',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                maxWidth: '680px',
                marginBottom: '36px',
              }}
            >
              PromoPartners is an independent digital design, brand strategy, and creative engineering studio.
              Headquartered in Haridwar, India, we partner with forward-thinking companies worldwide to build identities
              and digital platforms that stand out in crowded markets.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-dark">
                Work With Us →
              </Link>
              <Link href="/pricing" className="btn btn-outline">
                View Growth Plans
              </Link>
            </div>
          </div>
        </section>

        {/* Agency Stats Bar */}
        <section style={{ padding: '40px 0 60px', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '28px',
              }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    padding: '28px',
                    borderRadius: '20px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '44px',
                      fontStyle: 'italic',
                      fontWeight: 700,
                      color: 'var(--text-black)',
                      lineHeight: 1,
                      marginBottom: '8px',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-black)', marginBottom: '4px' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {stat.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Brand Image Banner */}
        <section style={{ padding: '0 0 80px' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 'clamp(280px, 45vw, 520px)',
                borderRadius: '28px',
                overflow: 'hidden',
                border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
              }}
            >
              <Image
                src="/images/promo-agency-showcase.jpg"
                alt="PromoPartners Creative Design Agency Showcase"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '28px',
                  left: '28px',
                  right: '28px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  color: '#ffffff',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8 }}>
                    STUDIO PHILOSOPHY
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(20px, 3vw, 32px)', fontStyle: 'italic', fontWeight: 600 }}>
                    Crafting brands that define categories.
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', opacity: 0.8 }}>
                  Haridwar, India · EST. 2025
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars (Mission, Vision, Values) */}
        <section style={{ padding: '40px 0 80px', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ marginBottom: '40px' }}>
              <div className="label" style={{ marginBottom: '14px' }}>OUR PHILOSOPHY</div>
              <h2 className="section-title">
                What drives our <em>conviction</em>
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '32px',
              }}
            >
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  style={{
                    background: 'var(--bg-white, #ffffff)',
                    padding: 'clamp(28px, 4vw, 40px)',
                    borderRadius: '24px',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                        marginBottom: '16px',
                      }}
                    >
                      {pillar.num} / {pillar.title}
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '32px',
                        fontStyle: 'italic',
                        color: 'var(--text-black)',
                        marginBottom: '16px',
                      }}
                    >
                      {pillar.heading}
                    </h3>

                    <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7, margin: 0 }}>
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5-Step Process Section */}
        <section style={{ padding: '40px 0 100px', borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))' }}>
          <div className="container" style={{ maxWidth: '1240px' }}>
            <div style={{ marginBottom: '40px' }}>
              <div className="label" style={{ marginBottom: '14px' }}>EXECUTION FRAMEWORK</div>
              <h2 className="section-title">
                Our Process from <em>Vision</em> to <em>Execution</em>
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {processSteps.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '28px',
                    padding: '24px 32px',
                    background: 'var(--bg-white, #ffffff)',
                    border: '1px solid var(--border-light, rgba(0,0,0,0.08))',
                    borderRadius: '20px',
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                  }}
                  className="about-process-row"
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.06em',
                      minWidth: '28px',
                    }}
                  >
                    {item.step}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4
                      style={{
                        fontSize: '22px',
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        color: 'var(--text-black)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.title}
                    </h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="cta-band">
          <div className="container" style={{ maxWidth: '900px' }}>
            <h2 className="cta-band-title">
              Ready to elevate your brand<br />
              <em>into something iconic?</em>
            </h2>
            <div className="cta-band-actions" style={{ marginTop: '28px' }}>
              <Link href="/contact" className="btn btn-white">
                Start a Project →
              </Link>
              <Link href="/pricing" className="btn btn-outline" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' }}>
                Explore Growth Plans
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
