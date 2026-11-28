'use client';

import { useRef, useEffect, useState } from 'react';

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'FOUNDER & CEO, LUMINA',
    emoji: 'AM',
    text: 'Promo Partners completely overhauled our brand identity and rebuilt our web storefront. Within 45 days of launch, our inbound conversion rate jumped by 68%. Their brutalist visual precision is unlike anything in the market.',
  },
  {
    name: 'Rohan Kapoor',
    role: 'HEAD OF GROWTH, NOVAPAY',
    emoji: 'RK',
    text: 'Finding an agency that truly masters both high-end design and performance marketing is rare. Promo Partners delivered our entire launch campaign and paid creative pipeline — 3.8x ROAS in month two.',
  },
  {
    name: 'Ananya Sharma',
    role: 'CREATIVE DIRECTOR, STUDIO VERVE',
    emoji: 'AS',
    text: 'Having Promo Partners on a monthly design retainer has been a game-changer for our studio. They handle our production reels, landing page sprints, and marketing collateral with lightning turnaround and zero compromises.',
  },
  {
    name: 'Devika Singhania',
    role: 'CHIEF MARKETING OFFICER, KESTREL',
    emoji: 'DS',
    text: 'The Promo Partners team doesn’t just design pretty interfaces — they solve real business bottlenecks. Their strategic repositioning and modern UI transformed how institutional clients perceive our brand.',
  },
];

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const winHeight = window.innerHeight;
      
      if (top <= 0) {
        const maxScroll = height - winHeight;
        const currentScroll = -top;
        const progress = Math.min(Math.max(currentScroll / maxScroll, 0), 1);
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getCardStyle = (index: number) => {
    // Space targets out so cards appear sequentially
    const target = 0.15 + (index * 0.2); 
    const diff = scrollProgress - target;
    
    // Cards move continuously upwards. 
    // If diff < 0, it's lower. If diff > 0, it's higher.
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const speed = vh * 3; 
    let translateY = -diff * speed;

    // Fade in when entering from bottom, fade out when leaving from top
    let opacity = 1;
    
    // translateY is relative to its base position
    if (translateY > vh * 0.6) {
       opacity = 1 - (translateY - vh * 0.6) / (vh * 0.3); // fade in over bottom 30%
    } else if (translateY < -vh * 0.8) {
       opacity = 1 - (-translateY - vh * 0.8) / (vh * 0.3); // fade out over top 30%
    }
    opacity = Math.max(0, Math.min(1, opacity));

    // Optimization to avoid rendering far off-screen elements
    if (translateY > vh * 1.5 || translateY < -vh * 1.5) {
      opacity = 0;
    }

    return {
      transform: `translateY(${translateY}px)`,
      opacity: opacity,
      zIndex: 10 - index, 
    };
  };

  return (
    <section 
      ref={containerRef}
      style={{ 
        height: '600vh', 
        position: 'relative', 
        background: 'var(--bg-primary)' 
      }}
    >
      <div 
        style={{ 
          position: 'sticky', 
          top: 0, 
          height: '100vh', 
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 'clamp(80px, 10vh, 120px)'
        }}
      >
        <div style={{ textAlign: 'center', zIndex: 0, filter: `blur(${Math.min(scrollProgress * 20, 10)}px)`, transition: 'filter 0.1s' }}>
          <div className="label" style={{ marginBottom: '16px', color: '#d95d39' }}>[ TESTIMONIALS ]</div>
          <h2 className="section-title" style={{ margin: '0 auto', fontSize: 'clamp(36px, 6vw, 64px)' }}>
            What Our Clients<br />
            <em style={{ fontWeight: 400 }}>Say About Us</em>
          </h2>
        </div>
          
        {/* Circular Graphic */}
        <div style={{ 
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '260px', 
          height: '260px', 
          zIndex: 1
        }}>
          <svg width="260" height="260" viewBox="0 0 260 260" style={{ animation: 'spin 20s linear infinite' }}>
            <path id="circlePath" d="M 130, 130 m -100, 0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0" fill="none" />
            <text style={{ fontSize: '18px', fill: '#d95d39', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              <textPath href="#circlePath" startOffset="0%">
                [ TESTIMONIALS ] BY [ TESTIMONIALS ] BY 
              </textPath>
            </text>
          </svg>
          <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            fontSize: '120px',
            fontFamily: 'var(--font-serif)',
            color: '#d95d39',
            lineHeight: 0,
            marginTop: '40px'
          }}>
            “
          </div>
        </div>

        {/* Stacked Cards Area */}
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '0',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          perspective: '1000px', // adds depth if we want 3d transforms
        }}>
          {testimonials.map((t, idx) => {
            // Strictly alternate left and right sides
            const positions = [
              { top: '50%', left: '5%', right: 'auto' },
              { top: '50%', left: 'auto', right: '5%' },
              { top: '50%', left: '5%', right: 'auto' },
              { top: '50%', left: 'auto', right: '5%' },
            ];
            
            return (
            <div 
              key={t.name}
              className="testimonial-overlay-card"
              style={{
                position: 'absolute',
                ...positions[idx % 4],
                width: '90%',
                maxWidth: '450px',
                aspectRatio: '1 / 1', // Make it a proper square
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                willChange: 'transform, filter, opacity',
                transition: 'transform 0.1s ease-out, filter 0.1s ease-out, opacity 0.1s ease-out',
                zIndex: idx + 1, // higher index = on top
                ...getCardStyle(idx)
              }}
            >
              <div className="testimonial-quote-text" style={{ fontSize: '26px', marginBottom: '32px', fontFamily: 'var(--font-serif)', letterSpacing: '-0.02em', lineHeight: 1.3 }}>
                &ldquo;{t.text}&rdquo;
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  {t.emoji}
                </div>
                <div>
                  <div style={{ fontWeight: 400, fontSize: '15px' }}>{t.name}</div>
                  <div style={{ opacity: 0.6, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>{t.role}</div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
