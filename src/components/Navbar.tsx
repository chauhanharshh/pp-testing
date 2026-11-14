'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hideOnHome, setHideOnHome] = useState(true);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    
    // Initial check
    onScroll();
    
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav style={{ 
        position: 'fixed',
        top: 0,
        zIndex: 9999,
        background: 'transparent', 
        border: 'none',
        mixBlendMode: 'difference',
        color: '#ffffff',
        transition: 'opacity 0.5s ease', 
        width: '100%',
        pointerEvents: 'none' /* allows clicking through the empty space */
      }}>
        <div className="navbar-inner">
          {/* Left: Brand Name */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
            <Link href="/" style={{ fontWeight: 'bold', fontSize: '1.125rem', letterSpacing: '-0.025em', textDecoration: 'none', color: 'inherit', whiteSpace: 'nowrap' }}>
              Promo Partners <sup style={{ fontSize: '10px' }}>®</sup>
            </Link>
          </div>

          {/* Center: Time */}
          <div className="navbar-time" style={{ flex: 1, justifyContent: 'center', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.025em' }}>
            <div>
               New York <span style={{ marginLeft: '0.5rem', color: 'inherit' }}>08:05 PM</span>
            </div>
          </div>

          {/* Right: Menu + Theme */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.025em',
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                padding: '0.25rem 0'
              }}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu-overlay">
          {['/', '/about', '/services', '/blog', '/pricing', '/contact'].map((href, i) => {
            const labels = ['Home', 'About', 'Services', 'Blog', 'Pricing', 'Contact'];
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="mobile-menu-link"
              >
                {labels[i]}
              </Link>
            );
          })}
          
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            right: '0',
            pointerEvents: 'none',
            overflow: 'hidden',
          }}>
            <div className="footer-brand-giant">
              PromoPartners
            </div>
          </div>
        </div>
      )}
    </>
  );
}
