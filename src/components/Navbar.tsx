'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

function getCountryFromTimezone(tz: string): string {
  if (!tz) return 'India';

  const tzMap: Record<string, string> = {
    'Asia/Kolkata': 'India',
    'Asia/Calcutta': 'India',
    'America/New_York': 'United States',
    'America/Chicago': 'United States',
    'America/Denver': 'United States',
    'America/Los_Angeles': 'United States',
    'America/Phoenix': 'United States',
    'America/Anchorage': 'United States',
    'Pacific/Honolulu': 'United States',
    'America/Toronto': 'Canada',
    'America/Vancouver': 'Canada',
    'America/Montreal': 'Canada',
    'America/Edmonton': 'Canada',
    'America/Winnipeg': 'Canada',
    'America/Halifax': 'Canada',
    'Europe/London': 'United Kingdom',
    'Europe/Paris': 'France',
    'Europe/Berlin': 'Germany',
    'Europe/Rome': 'Italy',
    'Europe/Madrid': 'Spain',
    'Europe/Amsterdam': 'Netherlands',
    'Europe/Brussels': 'Belgium',
    'Europe/Zurich': 'Switzerland',
    'Europe/Vienna': 'Austria',
    'Europe/Stockholm': 'Sweden',
    'Europe/Oslo': 'Norway',
    'Europe/Copenhagen': 'Denmark',
    'Europe/Helsinki': 'Finland',
    'Europe/Dublin': 'Ireland',
    'Europe/Warsaw': 'Poland',
    'Europe/Prague': 'Czechia',
    'Europe/Lisbon': 'Portugal',
    'Europe/Athens': 'Greece',
    'Europe/Bucharest': 'Romania',
    'Europe/Budapest': 'Hungary',
    'Asia/Dubai': 'United Arab Emirates',
    'Asia/Riyadh': 'Saudi Arabia',
    'Asia/Qatar': 'Qatar',
    'Asia/Kuwait': 'Kuwait',
    'Asia/Bahrain': 'Bahrain',
    'Asia/Muscat': 'Oman',
    'Asia/Singapore': 'Singapore',
    'Asia/Tokyo': 'Japan',
    'Asia/Seoul': 'South Korea',
    'Asia/Hong_Kong': 'Hong Kong',
    'Asia/Shanghai': 'China',
    'Asia/Taipei': 'Taiwan',
    'Asia/Bangkok': 'Thailand',
    'Asia/Jakarta': 'Indonesia',
    'Asia/Kuala_Lumpur': 'Malaysia',
    'Asia/Manila': 'Philippines',
    'Asia/Ho_Chi_Minh': 'Vietnam',
    'Asia/Karachi': 'Pakistan',
    'Asia/Dhaka': 'Bangladesh',
    'Asia/Colombo': 'Sri Lanka',
    'Asia/Kathmandu': 'Nepal',
    'Australia/Sydney': 'Australia',
    'Australia/Melbourne': 'Australia',
    'Australia/Brisbane': 'Australia',
    'Australia/Perth': 'Australia',
    'Australia/Adelaide': 'Australia',
    'Pacific/Auckland': 'New Zealand',
    'Africa/Cairo': 'Egypt',
    'Africa/Johannesburg': 'South Africa',
    'Africa/Lagos': 'Nigeria',
    'Africa/Nairobi': 'Kenya',
    'America/Sao_Paulo': 'Brazil',
    'America/Buenos_Aires': 'Argentina',
    'America/Mexico_City': 'Mexico',
    'America/Bogota': 'Colombia',
    'America/Santiago': 'Chile',
    'America/Lima': 'Peru'
  };

  if (tzMap[tz]) {
    return tzMap[tz];
  }

  const parts = tz.split('/');
  const city = parts[parts.length - 1]?.replace(/_/g, ' ');
  return city || 'India';
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);

  const [brandHidden, setBrandHidden] = useState(false);
  const [timeHidden, setTimeHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState('India');
  const [time, setTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolidNav = !isHome || scrolled;

  useEffect(() => {
    setMounted(true);

    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Initial instant detection using timezone
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const initialCountry = getCountryFromTimezone(tz);
      setCountry(initialCountry);
    } catch {
      // fallback stays India
    }

    // Dynamic IP lookup for real-time visitor country
    fetch('https://api.country.is')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country) {
          try {
            const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
            const countryName = regionNames.of(data.country);
            if (countryName) {
              setCountry(countryName);
            }
          } catch {
            // fallback stays active
          }
        }
      })
      .catch(() => {
        // network unavailable / blocked: fallback stays active
      });

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const checkCollisions = () => {
      if (!brandRef.current && !timeRef.current) return;

      const brandRect = brandRef.current?.getBoundingClientRect();
      const timeRect = timeRef.current?.getBoundingClientRect();

      let brandOverlapped = false;
      let timeOverlapped = false;

      const headerHeight = 70;

      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            if (!node.nodeValue || !node.nodeValue.trim()) {
              return NodeFilter.FILTER_REJECT;
            }
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;

            // Ignore elements inside the navbar
            if (navRef.current?.contains(parent)) {
              return NodeFilter.FILTER_REJECT;
            }

            const tag = parent.tagName.toLowerCase();
            if (tag === 'script' || tag === 'style' || tag === 'noscript') {
              return NodeFilter.FILTER_REJECT;
            }

            // Quick coarse check: is parent near the header?
            const rect = parent.getBoundingClientRect();
            if (rect.bottom <= 0 || rect.top >= headerHeight) {
              return NodeFilter.FILTER_REJECT;
            }

            return NodeFilter.FILTER_ACCEPT;
          },
        }
      );

      const range = document.createRange();
      let node: Node | null;

      while ((node = walker.nextNode())) {
        try {
          range.selectNode(node);
          const rects = range.getClientRects();

          for (let i = 0; i < rects.length; i++) {
            const textRect = rects[i];
            if (textRect.width === 0 || textRect.height === 0) continue;
            if (textRect.bottom <= 0 || textRect.top >= headerHeight) continue;

            // Check collision with Brand (left)
            if (
              brandRect &&
              !brandOverlapped &&
              !(
                textRect.right < brandRect.left - 6 ||
                textRect.left > brandRect.right + 6 ||
                textRect.bottom < brandRect.top - 4 ||
                textRect.top > brandRect.bottom + 4
              )
            ) {
              brandOverlapped = true;
            }

            // Check collision with Time (center)
            if (
              timeRect &&
              !timeOverlapped &&
              !(
                textRect.right < timeRect.left - 8 ||
                textRect.left > timeRect.right + 8 ||
                textRect.bottom < timeRect.top - 4 ||
                textRect.top > timeRect.bottom + 4
              )
            ) {
              timeOverlapped = true;
            }

            if (brandOverlapped && timeOverlapped) break;
          }

          if (brandOverlapped && timeOverlapped) break;
        } catch {
          // ignore
        }
      }

      setBrandHidden(brandOverlapped);
      setTimeHidden(timeOverlapped);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        checkCollisions();
        rafId = null;
      });
    };

    // Initial check
    onScrollOrResize();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  // Lock body scroll and handle Escape key when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    if (menuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const showBrand = isSolidNav || !brandHidden;
  const showTime = isSolidNav || !timeHidden;

  return (
    <>
      <nav 
        ref={navRef}
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          background: isSolidNav ? 'var(--bg-primary, #f2f2f0)' : 'transparent', 
          backdropFilter: isSolidNav ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: isSolidNav ? 'blur(16px)' : 'none',
          borderBottom: isSolidNav ? '1px solid var(--border-light, rgba(0, 0, 0, 0.08))' : '1px solid transparent',
          mixBlendMode: isSolidNav ? 'normal' : 'difference',
          color: isSolidNav ? 'var(--text-black, #0a0a0a)' : '#ffffff',
          transition: 'background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease', 
          width: '100%',
          pointerEvents: 'auto',
        }}
      >
        <div className="navbar-inner">
          {/* Left: Brand Name */}
          <div 
            ref={brandRef}
            style={{ 
              flex: 1, 
              display: 'flex', 
              justifyContent: 'flex-start',
              opacity: showBrand ? 1 : 0,
              visibility: showBrand ? 'visible' : 'hidden',
              pointerEvents: showBrand ? 'auto' : 'none',
              transition: 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.25s'
            }}
          >
            <Link href="/" style={{ fontWeight: 'bold', fontSize: '1.125rem', letterSpacing: '-0.025em', textDecoration: 'none', color: 'inherit', whiteSpace: 'nowrap' }}>
              Promo Partners <sup style={{ fontSize: '10px' }}>®</sup>
            </Link>
          </div>

          {/* Center: Country & Local Time */}
          <div 
            ref={timeRef}
            className="navbar-time" 
            style={{ 
              flex: 1, 
              justifyContent: 'center', 
              fontSize: '0.875rem', 
              fontWeight: 500, 
              letterSpacing: '0.025em',
              opacity: showTime ? 1 : 0,
              visibility: showTime ? 'visible' : 'hidden',
              pointerEvents: showTime ? 'auto' : 'none',
              transition: 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.25s'
            }}
          >
            <div suppressHydrationWarning style={{ minHeight: '1.25rem' }}>
              {mounted && (
                <>
                  {country} <span style={{ marginLeft: '0.5rem', color: 'inherit' }}>{time}</span>
                </>
              )}
            </div>
          </div>

          {/* Right: Desktop Links + Menu */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1.75rem' }}>
            <div className="navbar-desktop-links" aria-label="Primary Navigation">
              <Link href="/about" className="navbar-desktop-link">About</Link>
              <Link href="/services" className="navbar-desktop-link">Services</Link>
              <Link href="/pricing" className="navbar-desktop-link">Pricing</Link>
              <Link href="/blog" className="navbar-desktop-link">Blog</Link>
              <Link href="/contact" className="navbar-desktop-link">Contact</Link>
            </div>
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

      {/* Premium Fullscreen Agency Menu with Smooth Animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="agency-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="agency-menu-overlay"
            role="dialog"
            aria-modal="true"
          >
            {/* Menu Top Bar */}
            <div className="agency-menu-header">
              <Link href="/" onClick={() => setMenuOpen(false)} className="agency-menu-brand">
                Promo Partners <sup>®</sup>
              </Link>

              <div className="agency-menu-meta">
                <span className="agency-meta-loc">{country}</span>
                <span className="agency-meta-dot">·</span>
                <span className="agency-meta-time">{time}</span>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="agency-menu-close-btn"
                aria-label="Close menu"
              >
                <span>Close</span>
                <span className="agency-close-cross">✕</span>
              </button>
            </div>

            {/* Menu Inner Body */}
            <div className="agency-menu-body">
              <div className="agency-menu-grid">
                {/* Left Column: Big Navigation Links */}
                <nav className="agency-nav-list" aria-label="Main Navigation">
                  {[
                    { href: '/', label: 'Home', num: '01' },
                    { href: '/about', label: 'About', num: '02' },
                    { href: '/services', label: 'Services', num: '03' },
                    { href: '/pricing', label: 'Pricing', num: '04' },
                    { href: '/blog', label: 'Blog', num: '05' },
                    { href: '/contact', label: 'Contact', num: '06' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.035, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="agency-nav-link-row"
                      >
                        <span className="agency-nav-index">{item.num}</span>
                        <span className="agency-nav-title">{item.label}</span>
                        <span className="agency-nav-arrow">↗</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Right Column: Studio Info, Contact & CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="agency-menu-sidebar"
                >
                  <div className="agency-side-card">
                    <div className="agency-side-tag">Studio & Headquarters</div>
                    <div className="agency-side-value">Haridwar, Uttarakhand, India</div>
                    <div className="agency-side-time">Mon – Sat: 9:00 AM – 7:00 PM IST</div>
                  </div>

                  <div className="agency-side-card">
                    <div className="agency-side-tag">Direct Lines</div>
                    <a href="mailto:hello@promopartners.com" className="agency-side-contact-link">
                      hello@promopartners.com
                    </a>
                    <a href="tel:+917668191106" className="agency-side-contact-link">
                      +91 7668191106
                    </a>
                  </div>

                  <div className="agency-side-card">
                    <div className="agency-side-tag">Follow Our Journey</div>
                    <div className="agency-side-social-links">
                      <a
                        href="https://www.instagram.com/promopartnersindia/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Instagram ↗
                      </a>
                    </div>
                  </div>

                  <div className="agency-side-action">
                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="btn btn-dark agency-cta-btn"
                    >
                      Start a Project →
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
