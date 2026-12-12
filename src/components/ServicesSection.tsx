'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  { 
    number: '01', 
    title: 'Branding',
    subTags: ['LOGO DESIGN', 'GRAPHIC'],
    desc: 'OUR BRANDING SERVICES ARE DESIGNED TO SHAPE A STRONG AND MEMORABLE IDENTITY FOR YOUR BUSINESS. WE CRAFT LOGOS AND VISUAL SYSTEMS',
    image: '/framer/images/e851XiBgqX0v5iMKSUeNun5rkE8817.png'
  },
  { 
    number: '02', 
    title: 'UI/UX Design',
    subTags: ['WEB & APP DESIGN', 'UX RESEARCH'],
    desc: 'OUR UI/UX DESIGN SERVICES FOCUS ON CREATING INTUITIVE AND ENGAGING DIGITAL EXPERIENCES. WE CRAFT INTERFACES, INTERACTIONS, AND FLOWS THAT DELIGHT USERS AND DRIVE RESULTS.',
    image: '/framer/images/gLvlKb6qkmOwLV6G2FDLeYVmWY8817.png'
  },
  { 
    number: '03', 
    title: 'Websites',
    subTags: ['WEB DEVELOPMENT', 'UI/UX DESIGN'],
    desc: 'OUR WEBSITE DEVELOPMENT SERVICES ARE DESIGNED TO BUILD RESPONSIVE AND ENGAGING SITES FOR YOUR BUSINESS. WE CREATE LAYOUTS, VISUALS, AND FUNCTIONALITY THAT DRIVE RESULTS.',
    image: '/framer/images/Pi59aIUfHFmKyqKpQmlwWVWf2U8817.png'
  },
  { 
    number: '04', 
    title: 'Design Support',
    subTags: ['MOTION VIDEO', 'INTERACTIVE'],
    desc: 'OUR DESIGN SUPPORT SERVICES HELP MAINTAIN CONSISTENCY AND QUALITY ACROSS ALL YOUR PROJECTS. WE ASSIST WITH VISUALS, LAYOUTS, AND BRAND ELEMENTS TO ENSURE COHESIVE RESULTS.',
    image: '/framer/images/aG62tfTGP74a32gjBhjNVPtOI8817.png'
  },
  { 
    number: '05', 
    title: 'E-Commerce',
    subTags: ['STORE DESIGN', 'CHECKOUT FLOWS'],
    desc: 'OUR E-COMMERCE SOLUTIONS ARE BUILT TO HELP YOUR BUSINESS GROW ONLINE. WE DESIGN AND OPTIMIZE STORES, PRODUCT PAGES, AND CHECKOUT FLOWS FOR SEAMLESS SHOPPING EXPERIENCES.',
    image: '/framer/images/4i660nh96acd8cfUWnq8leCV0Y7657.png'
  },
  { 
    number: '06', 
    title: 'Social Media Marketing',
    subTags: ['INSTAGRAM & FACEBOOK', 'REELS & CONTENT'],
    desc: 'RESULT-FOCUSED SOCIAL MEDIA MARKETING IN HARIDWAR AND ACROSS INDIA. WE MANAGE YOUR INSTAGRAM AND FACEBOOK PRESENCE WITH CONSISTENT REELS, STORIES, AND ENGAGING CAMPAIGNS.',
    image: '/images/promo-marketing.jpg'
  },
  { 
    number: '07', 
    title: 'Meta Ads & Performance Marketing',
    subTags: ['PAID SOCIAL', 'LEAD GENERATION'],
    desc: 'DATA-DRIVEN META ADS AND PERFORMANCE MARKETING CAMPAIGNS ENGINEERED TO LOWER COST PER LEAD, INCREASE CONVERSIONS, AND SCALE YOUR REVENUE PREDICTABLY.',
    image: '/images/promo-agency-showcase.jpg'
  },
  { 
    number: '08', 
    title: 'SEO',
    subTags: ['LOCAL SEO HARIDWAR', 'TECHNICAL SEO'],
    desc: 'STRATEGIC SEARCH ENGINE OPTIMIZATION TO RANK YOUR BUSINESS HIGHER ON GOOGLE. FROM LOCAL SEO IN HARIDWAR TO TECHNICAL ON-PAGE ARCHITECTURE, WE DRIVE ORGANIC TRAFFIC THAT CONVERTS.',
    image: '/images/promo-development.jpg'
  },
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="services-section">
      <div style={{ width: '100%', maxWidth: '1440px', margin: '0 auto' }}>
        {/* Header */}
        <div className="services-header" style={{ marginBottom: '60px' }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            marginBottom: '8px',
            textTransform: 'uppercase',
            color: 'var(--text-muted)'
          }}>
            [ 02 ] - WHAT WE OFFER
          </p>
          <h2 style={{
            fontSize: 'clamp(44px, 7vw, 92px)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: 'var(--text-black)'
          }}>
            Services
          </h2>
        </div>

        {/* Services List */}
        <div 
          className="services-rows-container"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            
            return (
              <div 
                key={service.number}
                className={`service-card-row ${isHovered ? 'is-active' : ''} ${index >= 3 ? 'is-bottom-item' : ''}`}
                onMouseEnter={() => {
                  if (typeof window !== 'undefined' && window.innerWidth > 980) {
                    setHoveredIndex(index);
                  }
                }}
                onMouseLeave={() => {
                  if (typeof window !== 'undefined' && window.innerWidth > 980) {
                    setHoveredIndex(null);
                  }
                }}
                onClick={() => {
                  if (typeof window !== 'undefined' && window.innerWidth > 980) {
                    setHoveredIndex(isHovered ? null : index);
                  }
                }}
              >
                {/* Left Side: Title, Number, Sub-tags */}
                <div className="service-left-box">
                  <div className="service-title-num-line">
                    <h3 className="service-main-title">
                      {service.title}
                    </h3>
                    <span className="service-num-badge">
                      [ {service.number} ]
                    </span>
                  </div>

                  <div className="service-subtags-list">
                    {service.subTags.map((tag) => (
                      <span key={tag} className="service-subtag-item">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Side: Description */}
                <div className="service-right-desc-box">
                  <p className="service-caps-desc">
                    {service.desc}
                  </p>
                </div>

                {/* Floating Preview Image (Overhanging into row below) */}
                <div className="service-hover-image-box">
                  <div className="service-image-inner">
                    <Image 
                      src={service.image} 
                      alt={`PromoPartners Marketing ${service.title} - ${service.desc}`}
                      width={300}
                      height={300}
                      sizes="300px"
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        aspectRatio: '1 / 1', 
                        objectFit: 'cover',
                        display: 'block' 
                      }}
                      priority={index < 2}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center' }}>
          <Link href="/services" className="btn btn-outline">
            Explore All Creative Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
