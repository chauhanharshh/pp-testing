'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'What services does PromoPartners provide?',
    a: 'We offer a full suite of creative services including branding, UI/UX design, web development, motion video, and ongoing design support. Whether you need a complete brand identity or just help maintaining consistency, we have you covered.',
  },
  {
    q: 'How long does a project usually take?',
    a: 'Project timelines vary based on scope and complexity, but most projects take between two and six weeks, depending on research, revisions, client feedback, and overall project requirements.',
  },
  {
    q: 'Do you offer custom design solutions?',
    a: 'Absolutely. Every project we take on is fully customized to your brand, goals, and audience. We don\'t use templates — everything is crafted from scratch with your unique vision in mind.',
  },
  {
    q: 'How can I start a project with PromoPartners?',
    a: 'Simply reach out via our Contact page or book a free 30-minute discovery call. We\'ll discuss your needs, timeline, and budget, then propose the best path forward.',
  },
  {
    q: 'Do you provide support after project completion?',
    a: 'Yes! We offer ongoing design support packages to ensure your brand stays consistent and your digital presence keeps evolving. Ask us about our retainer options.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <div className="faq-inner">
          <div>
            <div className="label" style={{ marginBottom: '16px' }}>FAQ</div>
            <h2 className="section-title">
              Frequently Asked<br />
              <em>Questions</em>
            </h2>
            <p style={{ marginTop: '20px', fontSize: '15px', lineHeight: '1.7', color: 'var(--text-muted)' }}>
              Can&apos;t find what you&apos;re looking for? <br />
              <a href="/contact" style={{ color: 'var(--text-black)', textDecoration: 'underline' }}>Contact us directly →</a>
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  {faq.q}
                  <span className="faq-icon">+</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
