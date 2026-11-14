"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function Page404Page() {
  return (
    <main style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      color: '#ecece9',
      fontFamily: "'Inter', sans-serif"
    }}>
      
      {/* SVG Filter for Melting Effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="melt-effect">
          {/* Vertical blur to stretch the pixels downwards */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.5 12" result="blur" />
          {/* Offset the blur downwards */}
          <feOffset in="blur" dx="0" dy="25" result="offsetBlur" />
          {/* Strengthen the opacity of the blurred melt */}
          <feColorMatrix in="offsetBlur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 3 0" result="strongBlur" />
          {/* Merge the melt effect behind the original text */}
          <feMerge>
            <feMergeNode in="strongBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </svg>

      <div style={{
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 24px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 404 removed, only Page Not Found with melting effect */}
          <h1 style={{
            fontSize: 'clamp(60px, 12vw, 140px)',
            fontWeight: 'normal',
            lineHeight: 1,
            letterSpacing: '-0.02em',
            color: '#ffffff',
            fontFamily: "'Instrument Serif', serif",
            marginBottom: '30px',
            filter: 'url(#melt-effect)' // Applying the melt SVG filter
          }}>
            Page Not Found
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <p style={{
            color: '#9f9e9c',
            fontSize: '18px',
            marginBottom: '40px',
            maxWidth: '400px',
            lineHeight: 1.6
          }}>
            Sorry, the page you are looking for doesn't exist or has been moved. 
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              backgroundColor: '#ffffff',
              color: '#000000',
              borderRadius: '100px',
              fontWeight: 500,
              fontSize: '14px',
              textDecoration: 'none',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            Back to Home
          </Link>
        </motion.div>
      </div>

      {/* Subtle decorative background glows */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        pointerEvents: 'none'
      }} />
    </main>
  );
}
