'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const reasons = [
  {
    num: '01',
    title: 'Highlight Strengths',
    desc: 'We emphasize your unique strengths to always create impactful, memorable solutions.'
  },
  {
    num: '02',
    title: 'Quality & Innovation',
    desc: 'We drive quality and innovation in every project to deliver outstanding results.'
  },
  {
    num: '03',
    title: 'Client-Centric',
    desc: 'We put clients first by crafting thoughtful, tailored solutions that truly meet their needs.'
  },
  {
    num: '04',
    title: 'Proven Track Record',
    desc: 'We demonstrate a proven history of consistent success across diverse and complex projects.'
  }
];

function ReasonCard({
  reason,
  scrollYProgress,
  start,
  end
}: {
  reason: typeof reasons[0];
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}) {
  // Snap opacity and Y instantly over a very short scroll distance (0.05) so they don't look faded
  const opacity = useTransform(scrollYProgress, [start, start + 0.05], [0, 1]);
  const y = useTransform(scrollYProgress, [start, start + 0.05], [40, 0]);

  return (
    <motion.div style={{ opacity, y, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Circular marker */}
      <div style={{
        width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-card)', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, color: 'var(--text-black)',
        marginBottom: '40px', border: '4px solid var(--bg-white)',
        boxShadow: '0 0 0 1px var(--border-medium)' // subtle outline
      }}>
        {reason.num}
      </div>

      {/* Content Card */}
      <div style={{
        background: 'var(--bg-card)',
        padding: '32px 24px',
        width: '100%',
        height: '100%',
        textAlign: 'left'
      }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 900, color: 'var(--text-black)', marginBottom: '16px' }}>
          {reason.title}
        </h3>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', lineHeight: 1.6, textTransform: 'uppercase', color: 'var(--text-primary)' }}>
          {reason.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Line progress from 0 to 75% over the entire scroll range
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '75%']);

  return (
    <section ref={containerRef} style={{ height: '300vh', position: 'relative', background: 'var(--bg-white)' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div className="container" style={{ width: '100%' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent-red)', letterSpacing: '0.1em', marginBottom: '16px' }}>
              [ WHY CHOOSE US ]
            </div>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontFamily: 'var(--font-serif)', fontWeight: 900, color: 'var(--text-black)' }}>
              Choose Us With Confidence
            </h2>
          </div>

          <div style={{ position: 'relative', paddingTop: '40px' }}>
            {/* The dotted background line spans exactly from 1st to 4th card center (12.5% to 87.5% = 75% width) */}
            <div style={{ position: 'absolute', top: '60px', left: '12.5%', width: '75%', height: '1px', borderTop: '2px dotted var(--border-medium)', zIndex: 0 }} />
            
            {/* The solid animated line */}
            <motion.div style={{ position: 'absolute', top: '60px', left: '12.5%', height: '2px', background: 'var(--text-black)', zIndex: 1, width: lineWidth }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', position: 'relative', zIndex: 2 }}>
              {reasons.map((reason, i) => (
                <ReasonCard 
                  key={reason.num}
                  reason={reason}
                  scrollYProgress={scrollYProgress}
                  start={i * 0.25}
                  end={(i * 0.25) + 0.25}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
