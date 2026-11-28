'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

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
  const pathname = usePathname();
  const isHome = pathname === '/';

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

  return (
    <>
      <nav 
        ref={navRef}
        style={{ 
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
              opacity: brandHidden ? 0 : 1,
              visibility: brandHidden ? 'hidden' : 'visible',
              pointerEvents: brandHidden ? 'none' : 'auto',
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
              opacity: timeHidden ? 0 : 1,
              visibility: timeHidden ? 'hidden' : 'visible',
              pointerEvents: timeHidden ? 'none' : 'auto',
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
          {['/', '/about', '/services', '/works', '/blog', '/pricing', '/contact'].map((href, i) => {
            const labels = ['Home', 'About', 'Services', 'Works', 'Blog', 'Pricing', 'Contact'];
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
