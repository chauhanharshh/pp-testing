import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer-new">
      {/* Top Bar */}
      <div className="footer-topbar">
        <div className="footer-topbar-left">
          <span>© 2025 PromoPartners Marketing, Ltd</span>
          <span>All Rights Reserved</span>
        </div>

        <div className="footer-topbar-center">
          <a href="#" className="footer-icon-btn" aria-label="Dribbble">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72M10.75 2a10 10 0 0 0-7.81 13.54M16.5 3.4a10 10 0 0 1 3.49 14.38M14.56 21.66a10 10 0 0 1-9.78-1.9M2.2 14.65a10 10 0 0 0 17.14 4.3"/>
            </svg>
          </a>
          <a href="#" className="footer-icon-btn" aria-label="Behance">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.5 11.5c.83 0 1.5-.67 1.5-1.5S8.33 8.5 7.5 8.5H5v3h2.5zm.5 1.5H5v3.5h3c.97 0 1.75-.78 1.75-1.75S9 13 8 13zM22 10h-5V9h5v1zM2 7v10h7.5c2.07 0 3.75-1.68 3.75-3.75 0-1.2-.57-2.26-1.44-2.94.56-.6.9-1.4.9-2.27 0-1.79-1.46-3.25-3.25-3.25H2v2zm12.75 6.75c0 1.52 1.23 2.75 2.75 2.75s2.75-1.23 2.75-2.75c0-.17-.02-.33-.05-.5h-4.14c.26-.78 1-1.34 1.89-1.34.62 0 1.18.28 1.56.73l1.44-1.01A4.24 4.24 0 0 0 17.5 10.5c-2.35 0-4.25 1.9-4.25 4.25 0 .17.01.33.03.5h1.5c-.02-.17-.03-.33-.03-.5z"/>
            </svg>
          </a>
          <a href="#" className="footer-icon-btn" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href="#" className="footer-icon-btn" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
            </svg>
          </a>
        </div>

        <div className="footer-topbar-right">
          <span>Developed by <strong>PromoPartners</strong></span>
          <span>Designed by <strong>PromoPartners Studio</strong></span>
        </div>
      </div>

      {/* Main Contact Info */}
      <div className="footer-main">
        <div className="footer-studio-label">Studio Info</div>
        <a href="mailto:hello@promopartners.com" className="footer-email">
          hello@promopartners.com
        </a>
        <div className="footer-contact-row">
          <a href="tel:+1800123456" className="footer-phone">+1 800 123 4567</a>
          <span className="footer-divider">·</span>
          <span className="footer-address">123 Creative Ave, Los Angeles, CA 90017</span>
        </div>

        {/* Navigation Links (Internal Linking for Crawlers & Users) */}
        <nav aria-label="Footer Navigation" className="footer-nav">
          <Link href="/" className="footer-nav-link">Home</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/about" className="footer-nav-link">About</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/services" className="footer-nav-link">Services</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/works" className="footer-nav-link">Works</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/pricing" className="footer-nav-link">Pricing</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/blog" className="footer-nav-link">Blog</Link>
          <span className="footer-nav-dot">·</span>
          <Link href="/contact" className="footer-nav-link">Contact</Link>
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
