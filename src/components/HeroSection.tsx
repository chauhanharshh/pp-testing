'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const heroServices = [
  {
    id: 'web-design',
    name: 'Web design',
    title: 'Promo Partners',
    category: '01 / Web Design',
    desc: 'High-conversion digital web experiences engineered for modern brands.',
    image: '/images/promo-web-design.jpg',
  },
  {
    id: 'branding',
    name: 'Branding',
    title: 'Promo Partners',
    category: '02 / Branding',
    desc: 'Distinctive identity systems, typography, and visual brand language.',
    image: '/images/promo-branding.jpg',
  },
  {
    id: 'development',
    name: 'Development',
    title: 'Promo Partners',
    category: '03 / Development',
    desc: 'High-performance Next.js architectures built for scale and velocity.',
    image: '/images/promo-development.jpg',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    title: 'Promo Partners',
    category: '04 / Marketing',
    desc: 'Data-driven growth campaigns that capture attention and drive revenue.',
    image: '/images/promo-marketing.jpg',
  },
  {
    id: 'support',
    name: 'Support',
    title: 'Promo Partners',
    category: '05 / Support',
    desc: 'Ongoing design optimization, priority retainers, and technical support.',
    image: '/images/promo-support.jpg',
  },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1); // default to Branding
  const [isPaused, setIsPaused] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroServices.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused]);

  const currentService = heroServices[activeIndex];

  return (
    <div className="hero-wrapper">
      <section className="hero-sticky">

        {/* Huge Bottom Text (Behind the 3D shape) */}
        <div className="hero-title-wrap">
          <h1 className="hero-title-text">
            PROMO
            <span className="sr-only">Partners — Best Digital Marketing &amp; Creative Growth Agency in Haridwar</span>
          </h1>
        </div>

        {/* Main Center Image (The 3D shape) */}
        <div className="hero-bg-image">
           <Image 
              src="/images/hero-3d.jpg" 
              alt="Promo Partners 3D Metallic Architectural Hero Sculpture" 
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
            {/* Mockup Image Box (Dynamic with auto-shuffle) */}
            <div 
              className="hero-mockup-box" 
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              style={{
                width: '160px',
                height: '180px',
                backgroundColor: '#f5f5f5',
                color: 'black',
                padding: '0.875rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                boxSizing: 'border-box',
                borderRadius: '2px',
                position: 'relative'
              }}
            >
               <div style={{ 
                 fontWeight: 'bold', 
                 fontSize: '10px', 
                 letterSpacing: '-0.025em', 
                 borderBottom: '1px solid rgba(0,0,0,0.1)', 
                 paddingBottom: '0.25rem', 
                 marginBottom: '0.25rem',
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center'
               }}>
                 <span>{currentService.title} <sup style={{ fontSize: '7px' }}>®</sup></span>
                 <span style={{ fontSize: '7.5px', color: '#6b7280', fontWeight: 600 }}>{currentService.category}</span>
               </div>

               <div style={{ 
                 flex: 1, 
                 position: 'relative', 
                 width: '100%', 
                 margin: '0.25rem 0', 
                 overflow: 'hidden', 
                 borderRadius: '2px',
                 backgroundColor: '#e5e7eb'
               }}>
                 <Image 
                   key={currentService.id}
                   src={currentService.image} 
                   alt={`Promo Partners ${currentService.name} - ${currentService.desc}`}
                   fill
                   style={{ 
                     objectFit: 'cover',
                     transition: 'opacity 0.3s ease, transform 0.3s ease'
                   }}
                   sizes="160px"
                 />
               </div>

               <div style={{ 
                 fontSize: '6.5px', 
                 lineHeight: 1.35, 
                 color: '#6b7280', 
                 marginTop: '0.25rem', 
                 borderTop: '1px solid rgba(0,0,0,0.1)', 
                 paddingTop: '0.25rem' 
               }}>
                  {currentService.desc}
               </div>
            </div>

            {/* Mobile-only Brand Guidelines Booklet Mockup (matching mobile layout) */}
            <div className="hero-mobile-booklet">
              <Image 
                key={currentService.id}
                src={currentService.image}
                alt={`Promo Partners ${currentService.name} Service Booklet`}
                width={130}
                height={140}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                priority
              />
            </div>
            
            <ul 
              className="hero-services-menu" 
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              style={{
                fontSize: '0.875rem',
                fontWeight: 500,
                lineHeight: 1.8,
                color: '#6b7280',
                letterSpacing: '-0.025em',
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}
            >
              {heroServices.map((service, index) => {
                const isActive = activeIndex === index;
                return (
                  <li 
                    key={service.id}
                    className={`service-item ${isActive ? 'active-service' : ''}`} 
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    style={{ 
                      cursor: 'pointer', 
                      transition: 'all 0.25s ease',
                      color: isActive ? '#ffffff' : '#6b7280',
                      fontWeight: isActive ? 700 : 500,
                      transform: isActive ? 'translateX(4px)' : 'none',
                      userSelect: 'none'
                    }}
                  >
                    {service.name}
                  </li>
                );
              })}
            </ul>
          </div>
          
          {/* Right column */}
          <div className="hero-col-right">
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '-0.025em' }}>
                Promo Partners <sup style={{ fontSize: '9px' }}>®</sup>
              </div>
              <div style={{ color: '#9ca3af', fontSize: '0.75rem', marginTop: '0.125rem' }}>Full-Service Creative Agency</div>
              <div style={{ width: '100%', height: '1px', backgroundColor: '#1f2937', marginTop: '0.75rem' }}></div>
            </div>
            
            {/* Mockup Image Box */}
            <div style={{
              width: '100%',
              aspectRatio: '4/3',
              backgroundColor: '#111827',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
              borderRadius: '2px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)'
            }}>
              <Image 
                src="/images/promo-agency-showcase.jpg" 
                alt="Promo Partners Creative Design Studio Showcase Plaque"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 320px"
                priority
              />
            </div>
            
            <p style={{ fontSize: '11px', color: '#9ca3af', lineHeight: 1.625, letterSpacing: '0.025em', margin: 0 }}>
              We create digital designs that help brands move faster and convert better. Your business deserves more than just a website.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
