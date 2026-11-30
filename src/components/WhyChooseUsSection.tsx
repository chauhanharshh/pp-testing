'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const reasons = [
  {
    num: '01',
    title: 'Highlight Strengths',
    desc: 'We emphasize your unique strengths to always create impactful, memorable solutions.',
  },
  {
    num: '02',
    title: 'Quality & Innovation',
    desc: 'We drive quality and innovation in every project to deliver outstanding results.',
  },
  {
    num: '03',
    title: 'Client-Centric',
    desc: 'We put clients first by crafting thoughtful, tailored solutions that truly meet their needs.',
  },
  {
    num: '04',
    title: 'Proven Track Record',
    desc: 'We demonstrate a proven history of consistent success across diverse and complex projects.',
  },
];

function ReasonCard({
  reason,
  scrollYProgress,
  start,
}: {
  reason: typeof reasons[0];
  scrollYProgress: MotionValue<number>;
  start: number;
}) {
  // Scroll-based reveal: card is invisible (opacity: 0, translateY: 30) before the scroll reaches it
  // Once the scroll reaches start, it becomes 100% visible and STAYS 100% visible forever
  const opacity = useTransform(
    scrollYProgress,
    start === 0 ? [0, 1] : [Math.max(0, start - 0.06), start, 1],
    start === 0 ? [1, 1] : [0, 1, 1],
    { clamp: true }
  );

  const y = useTransform(
    scrollYProgress,
    start === 0 ? [0, 1] : [Math.max(0, start - 0.06), start, 1],
    start === 0 ? [0, 0] : [32, 0, 0],
    { clamp: true }
  );

  const circleBg = useTransform(
    scrollYProgress,
    start === 0 ? [0, 1] : [Math.max(0, start - 0.06), start, 1],
    start === 0 ? ['#0a0a0a', '#0a0a0a'] : ['#f2f2f0', '#0a0a0a', '#0a0a0a'],
    { clamp: true }
  );

  const circleColor = useTransform(
    scrollYProgress,
    start === 0 ? [0, 1] : [Math.max(0, start - 0.06), start, 1],
    start === 0 ? ['#ffffff', '#ffffff'] : ['#888888', '#ffffff', '#ffffff'],
    { clamp: true }
  );

  return (
    <motion.div
      style={{
        opacity,
        y,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
      }}
    >
      {/* Step Marker */}
      <motion.div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: circleBg,
          color: circleColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '13px',
          fontWeight: 700,
          marginBottom: '36px',
          border: '4px solid var(--bg-primary, #f2f2f0)',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.15)',
          zIndex: 2,
        }}
      >
        {reason.num}
      </motion.div>

      {/* Content Card with Sharp Edges (borderRadius: 0px) */}
      <div
        style={{
          background: 'var(--bg-white, #ffffff)',
          border: '1px solid rgba(0,0,0,0.12)',
          boxShadow: '0 6px 24px rgba(0,0,0,0.04)',
          borderRadius: '0px', // Proper sharp edges requested by user
          padding: '36px 28px',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          textAlign: 'left',
          position: 'relative',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-muted, #888888)',
            marginBottom: '12px',
          }}
        >
          STEP {reason.num}
        </span>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '22px',
            fontWeight: 800,
            fontStyle: 'italic',
            color: 'var(--text-black, #0a0a0a)',
            marginBottom: '14px',
            lineHeight: 1.25,
          }}
        >
          {reason.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            lineHeight: 1.65,
            textTransform: 'uppercase',
            color: 'var(--text-primary, #3f3b38)',
            margin: 0,
            letterSpacing: '0.02em',
          }}
        >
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
    offset: ['start start', 'end end'],
  });

  // Animated progress line connects 01 to 04 as user scrolls (reaches 100% by scroll 0.60, then stays pinned at 100%)
  const lineWidth = useTransform(
    scrollYProgress,
    [0, 0.20, 0.40, 0.60, 1.0],
    ['0%', '25%', '50%', '75%', '75%'],
    { clamp: true }
  );

  return (
    <section
      ref={containerRef}
      className="why-choose-us-section"
      style={{
        height: '240vh',
        position: 'relative',
        background: 'var(--bg-primary, #f2f2f0)',
        borderTop: '1px solid var(--border-light, rgba(0,0,0,0.08))',
      }}
    >
      <div
        className="why-choose-us-sticky"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ width: '100%', maxWidth: '1240px' }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div
              className="label"
              style={{
                display: 'inline-block',
                marginBottom: '14px',
                padding: '4px 14px',
                borderRadius: '0px',
                background: 'rgba(0,0,0,0.05)',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted, #666666)',
              }}
            >
              [ WHY CHOOSE US ]
            </div>
            <h2
              style={{
                fontSize: 'clamp(32px, 4.5vw, 60px)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                color: 'var(--text-black, #0a0a0a)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Choose Us With Confidence
            </h2>
          </div>

          {/* Cards & Timeline Container */}
          <div style={{ position: 'relative', paddingTop: '20px' }}>
            {/* The dotted background line */}
            <div
              className="why-choose-dotted-line"
              style={{
                position: 'absolute',
                top: '42px',
                left: '12.5%',
                width: '75%',
                height: '1px',
                borderTop: '2px dotted rgba(0,0,0,0.2)',
                zIndex: 0,
              }}
            />

            {/* The solid animated progress line */}
            <motion.div
              className="why-choose-solid-line"
              style={{
                position: 'absolute',
                top: '42px',
                left: '12.5%',
                height: '2px',
                background: 'var(--text-black, #0a0a0a)',
                zIndex: 1,
                width: lineWidth,
              }}
            />

            {/* 4 Cards Grid */}
            <div
              className="why-choose-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '24px',
                position: 'relative',
                zIndex: 2,
              }}
            >
              {reasons.map((reason, i) => (
                <ReasonCard
                  key={reason.num}
                  reason={reason}
                  scrollYProgress={scrollYProgress}
                  start={i === 0 ? 0 : i * 0.20}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
