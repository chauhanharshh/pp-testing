'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Hero */}
        <section className="hero" style={{ paddingBottom: '60px' }}>
          <div className="container">
            <h1 className="hero-title" style={{ maxWidth: '800px' }}>
              Designing Experiences That <em>Inspire</em> and <em>Transform</em>
            </h1>
            <p className="hero-desc" style={{ maxWidth: '600px', fontSize: '18px' }}>
              We partner with brands to create thoughtful, impactful digital experiences that actually drive growth—not just look good. Our mission is to bridge the gap between design and strategy.
            </p>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="section" style={{ background: 'var(--bg-white)', borderTop: '1px solid var(--border-light)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
              {[
                { title: 'Mission', heading: 'Make It Matter', desc: 'We partner with brands to create thoughtful, impactful digital experiences that actually drive growth—not just look good. Our mission is to bridge the gap between design and functionality.' },
                { title: 'Vision', heading: 'Build What Lasts', desc: 'We imagine a digital world where every interaction feels intentional. Our vision is to help every brand—big or small—show up with purpose, clarity, and lasting confidence everywhere.' },
                { title: 'Values', heading: 'Keep It Real', desc: 'We believe in clear thinking, clean design, and honest collaboration. Whether it’s a quick project or a long-term partnership, we stay grounded in the right way through every step.' }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                >
                  <div className="label" style={{ marginBottom: '16px' }}>0{i+1} / {item.title}</div>
                  <h3 style={{ fontSize: '32px', marginBottom: '24px', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>{item.heading}</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </section>

        {/* Work Process */}
        <section className="section" style={{ borderTop: '1px solid var(--border-light)' }}>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Our Process from <em>Vision</em> to <em>Execution</em></h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { step: '01', title: 'Research & Insights', desc: 'Understanding your brand, audience, and market landscape.' },
                { step: '02', title: 'Strategy & Concept', desc: 'Defining the roadmap and visual direction for the project.' },
                { step: '03', title: 'Wireframes & Prototypes', desc: 'Structuring the user experience and interface flow.' },
                { step: '04', title: 'Design & Development', desc: 'Bringing the vision to life with pixel-perfect precision.' },
                { step: '05', title: 'Launch & Growth', desc: 'Deploying the final product and optimizing for success.' }
              ].map((item, i) => (
                <motion.div 
                  key={item.step} 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '40px',
                    padding: '30px', 
                    background: 'var(--bg-white)', 
                    border: '1px solid var(--border-light)',
                    borderRadius: '16px'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--text-muted)' }}>{item.step}</div>
                  <div>
                    <h4 style={{ fontSize: '24px', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginBottom: '8px' }}>{item.title}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
