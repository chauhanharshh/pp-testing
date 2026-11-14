'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="hero-wrapper">
      <section className="hero-sticky">

        {/* Huge Bottom Text (Behind the 3D shape) */}
        <div className="hero-title-wrap">
          <h1 className="hero-title-text">
            PROMO
          </h1>
        </div>

        {/* Main Center Image (The 3D shape) */}
        <div className="hero-bg-image">
           <Image 
              src="/images/hero-3d.jpg" 
              alt="3D Metal Shape" 
              fill
              style={{ objectFit: "cover", mixBlendMode: "lighten" }}
              priority
              quality={100}
           />
        </div>
        
        {/* Positioned Left & Right Content */}
        <div className="hero-columns">
          {/* Left column */}
          <div className="hero-col-left">
            {/* Mockup Image Box */}
            <div className="hero-mockup-box" style={{
              width: '160px',
              height: '180px',
              backgroundColor: '#f5f5f5',
              color: 'black',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              boxSizing: 'border-box'
            }}>
               <div style={{ fontWeight: 'bold', fontSize: '10px', letterSpacing: '-0.025em', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '0.25rem', marginBottom: '0.25rem' }}>
                 Neue Haus
               </div>
               <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                   <div style={{ width: '4rem', height: '2.5rem', backgroundColor: '#d1d5db', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', transform: 'rotate(15deg)', marginLeft: '-1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6px', fontFamily: 'serif' }}>design</div>
                   <div style={{ width: '4rem', height: '2.5rem', backgroundColor: '#222', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', transform: 'rotate(-5deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '6px', fontFamily: 'serif' }}>build</div>
               </div>
               <div style={{ fontSize: '5px', lineHeight: 1.25, color: '#6b7280', marginTop: '0.5rem', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '0.25rem' }}>
                  Visual-first brand storytelling and digital experiences.
               </div>
            </div>

            {/* Mobile-only Brand Guidelines Booklet Mockup (matching mobile layout) */}
            <div className="hero-mobile-booklet">
              <Image 
                src="/images/hero-brand-book.png"
                alt="Brand Guidelines"
                width={130}
                height={140}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                priority
              />
            </div>
            
            <ul className="hero-services-menu" style={{
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: 1.8,
              color: '#6b7280',
              letterSpacing: '-0.025em',
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li className="service-item" style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Web design</li>
              <li className="service-item active-service" style={{ color: 'white', cursor: 'default', fontWeight: 700 }}>Branding</li>
              <li className="service-item" style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Development</li>
              <li className="service-item" style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Marketing</li>
              <li className="service-item" style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Support</li>
            </ul>
          </div>
          
          {/* Right column */}
          <div className="hero-col-right">
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem' }}>Bloom</div>
              <div style={{ color: '#9ca3af', fontSize: '0.75rem', marginTop: '0.125rem' }}>Branding, Web design</div>
              <div style={{ width: '100%', height: '1px', backgroundColor: '#1f2937', marginTop: '0.75rem' }}></div>
            </div>
            
            {/* Mockup Image Box */}
            <div style={{
              width: '100%',
              aspectRatio: '4/3',
              backgroundColor: '#e4e4e4',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}>
               <div style={{
                 width: '100%',
                 display: 'flex',
                 flexDirection: 'column',
                 gap: '0.75rem',
                 transform: 'rotate(-12deg) scale(1.15)'
               }}>
                  <div style={{ backgroundColor: 'white', padding: '0.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', borderRadius: '0.125rem', width: '85%', margin: '0 auto', height: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'black', fontSize: '1.5rem', fontStyle: 'italic', letterSpacing: '-0.05em', filter: 'blur(0.3px)', opacity: 0.9 }}>bloom</div>
                  <div style={{ backgroundColor: '#1a1a1a', padding: '0.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', borderRadius: '0.125rem', width: '85%', margin: '0 auto', height: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', fontSize: '1.5rem', fontStyle: 'italic', letterSpacing: '-0.05em', filter: 'blur(0.3px)', marginLeft: '2.5rem' }}>bloom</div>
               </div>
            </div>
            
            <p style={{ fontSize: '11px', color: '#9ca3af', lineHeight: 1.625, letterSpacing: '0.025em', margin: 0 }}>
              We create digital designs that help brands move faster and convert better. Your business deserves more than just a website.
            </p>
            
            <div style={{ alignSelf: 'flex-end', marginTop: '0.25rem' }}>
               <div style={{
                 backgroundColor: 'white',
                 color: 'black',
                 fontSize: '10px',
                 fontWeight: 'bold',
                 padding: '0.375rem 0.75rem',
                 borderRadius: '0.25rem',
                 display: 'flex',
                 alignItems: 'center',
                 gap: '0.375rem',
                 cursor: 'pointer',
                 transition: 'background-color 0.2s'
               }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor='#e5e7eb'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor='white'}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 22l10-10 10 10L12 2z"/></svg>
                  Made in Framer
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
