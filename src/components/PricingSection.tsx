'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

function AnimatedPrice({ annual, monthlyPrice, annualPrice }: { annual: boolean, monthlyPrice: number, annualPrice: number }) {
  const count = useMotionValue(annual ? annualPrice : monthlyPrice);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const formatted = useTransform(rounded, (latest) => `₹${latest.toLocaleString()}`);

  useEffect(() => {
    const controls = animate(count, annual ? annualPrice : monthlyPrice, { duration: 1.6, ease: "easeOut" });
    return controls.stop;
  }, [annual, monthlyPrice, annualPrice, count]);

  return <motion.span>{formatted}</motion.span>;
}

const plans = [
  {
    name: 'Starter Growth',
    price: '₹7,999',
    features: ['Instagram & Facebook handling', '12 static posts/month', '8 custom stories', 'Content calendar', 'Monthly report', 'WhatsApp support'],
    featured: false,
  },
  {
    name: 'Growth Plus',
    price: '₹17,999',
    features: ['IG & FB management', '2 premium production reels', '3 mobile reels', '12 posts & 12 stories/month', 'Content calendar', 'Monthly report', 'WhatsApp support'],
    featured: false,
  },
  {
    name: 'Business Growth',
    price: '₹29,999',
    features: ['IG & FB management', '4 premium production reels', '4 mobile reels', '12 posts & 16 stories', 'Meta ads setup', 'Monthly strategy call'],
    featured: true,
  },
  {
    name: 'Brand Authority',
    price: '₹49,999',
    features: ['IG & FB management', '8 premium production reels', '8 mobile reels', '16 posts & 20 stories', 'Advanced calendar', 'Meta ads setup', 'Dedicated manager'],
    featured: false,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  return (
    <section className="pricing">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="label" style={{ marginBottom: '16px' }}>Pricing</div>
            <h2 className="section-title">
              Simple &amp; Affordable<br />
              <em>Plans</em>
            </h2>
          </div>
          <p className="section-desc">
            Pick the plan that fits your team. Upgrade or cancel anytime.
          </p>
        </div>

        {/* Toggle */}
        <div className="pricing-toggle">
          <span className="pricing-toggle-label">Monthly</span>
          <div
            className="pricing-toggle-track"
            onClick={() => setAnnual(!annual)}
            style={{ cursor: 'pointer' }}
          >
            <div
              className="pricing-toggle-thumb"
              style={{ transform: annual ? 'translateX(22px)' : 'translateX(0)' }}
            />
          </div>
          <span className="pricing-toggle-label">Annual</span>
          <span
            className="pricing-badge"
            style={{
              background: annual ? '#34d399' : '#ef4444', // emerald-400 for green, red-500 for red
              color: 'white',
              transition: 'background-color 0.3s ease',
            }}
          >
            Save {annual ? '30%' : '0%'}
          </span>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              onClick={() => setFlippedCard(flippedCard === plan.name ? null : plan.name)}
              className={`pricing-card ${plan.featured ? 'featured' : ''} ${flippedCard === plan.name ? 'flipped' : ''}`}
            >
              <div className="pricing-card-inner">
                {/* Front Side */}
                <div className="pricing-card-front">
                  <div className="pricing-plan">{plan.name}</div>
                  <div className="pricing-price">
                    <AnimatedPrice
                      annual={annual}
                      monthlyPrice={parseInt(plan.price.replace(/,/g, '').slice(1))}
                      annualPrice={Math.round(parseInt(plan.price.replace(/,/g, '').slice(1)) * 0.7)}
                    />
                  </div>
                  <div className="pricing-period">per month{annual ? ', billed annually' : ''}</div>

                  <div style={{ marginTop: 'auto', paddingTop: '40px', textAlign: 'center', opacity: 0.5, fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '18px' }}>
                    Tap or hover to view features ⤻
                  </div>
                </div>

                {/* Back Side */}
                <div className="pricing-card-back">
                  <div className="pricing-plan" style={{ marginBottom: '24px' }}>{plan.name}</div>
                  <ul className="pricing-features">
                    {plan.features.map((f) => (
                      <li key={f} className="pricing-feature">
                        <span className="pricing-feature-check">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`btn pricing-cta ${plan.featured ? 'btn-white' : 'btn-dark'}`}
                    style={{ marginTop: 'auto' }}
                  >
                    Get Started →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center' }}>
          <Link href="/pricing" className="btn btn-outline">
            Compare All Growth Plans →
          </Link>
        </div>
      </div>
    </section>
  );
}
