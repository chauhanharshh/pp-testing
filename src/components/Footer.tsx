import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-new">
      {/* Top Bar */}
      <div className="footer-topbar">
        <div className="footer-topbar-left">
          <span>© {new Date().getFullYear()} PromoPartners Marketing</span>
          <span>All Rights Reserved</span>
        </div>

        <div className="footer-topbar-center">
          <a
            href="https://www.instagram.com/promopartnersindia/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn"
            aria-label="Instagram"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
          </a>
        </div>

        <div className="footer-topbar-right">
          <span>
            Developed by{' '}
            <a href="https://www.avaialable.com" target="_blank" rel="nofollow noopener noreferrer">
              <strong>avaialable.com</strong>
            </a>
          </span>
          <span>
            Designed by{' '}
            <a href="https://www.avaialable.com" target="_blank" rel="nofollow noopener noreferrer">
              <strong>avaialable.com</strong>
            </a>
          </span>
        </div>
      </div>

      {/* Main Contact Info */}
      <div className="footer-main">
        <div className="footer-studio-label">Studio Info</div>
        <a href="mailto:hello@promopartnersmarketing.com" className="footer-email">
          hello@promopartnersmarketing.com
        </a>
        <div className="footer-contact-row">
          <a href="tel:+917668191106" className="footer-phone">+91 7668191106</a>
          <span className="footer-divider">·</span>
          <span className="footer-address">Haridwar, India</span>
        </div>

        {/* Compact Horizontal Internal Navigation Links */}
        <nav aria-label="Footer Navigation" className="footer-links-row">
          <Link href="/" className="footer-inline-link">Home</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/about" className="footer-inline-link">About</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/services" className="footer-inline-link">Services</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/digital-marketing-agency-haridwar" className="footer-inline-link">Haridwar Agency</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/pricing" className="footer-inline-link">Pricing</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/blog" className="footer-inline-link">Blog</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/contact" className="footer-inline-link">Contact</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/terms" className="footer-inline-link">Terms</Link>
          <span className="footer-inline-dot">/</span>
          <Link href="/privacy" className="footer-inline-link">Privacy</Link>
        </nav>
      </div>

      {/* Giant Brand Name */}
      <div className="footer-brand-wrapper">
        <div className="footer-brand-giant">
          PromoPartners
        </div>
      </div>
    </footer>
  );
}
