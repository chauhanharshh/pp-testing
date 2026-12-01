import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Building a Strong Brand Online: The Complete 2025 Guide',
  description: 'Learn how to craft a compelling digital presence that resonates with your audience and drives lasting brand loyalty. From visual identity to tone of voice.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/blog/post',
  },
  openGraph: {
    title: 'Building a Strong Brand Online: The Complete 2025 Guide | PromoPartners',
    description: 'Learn how to craft a compelling digital presence that resonates with your audience and drives lasting brand loyalty.',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function BlogPostPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg-white)', minHeight: '100vh', paddingTop: '100px' }}>
        <article className="container" style={{ maxWidth: '820px', paddingBottom: '100px' }}>
          {/* Breadcrumb / Back Link */}
          <div style={{ marginBottom: '32px' }}>
            <Link
              href="/blog"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              ← Back to all articles
            </Link>
          </div>

          {/* Article Header */}
          <header style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <span className="label" style={{ background: '#f0ece7', padding: '4px 10px', borderRadius: '4px' }}>
                Branding Strategy
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
                8 min read · June 12, 2025
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                lineHeight: 1.15,
                fontWeight: 700,
                color: 'var(--text-black)',
                letterSpacing: '-0.03em',
                marginBottom: '24px',
              }}
            >
              Building a Strong Brand Online: The Complete 2025 Guide
            </h1>

            {/* Author Byline */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                paddingTop: '20px',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'var(--bg-dark)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                PP
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-black)' }}>
                  PromoPartners Editorial Team
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                  Creative Strategy & Brand Architecture
                </div>
              </div>
            </div>
          </header>

          {/* Article Hero Image */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16/9',
              borderRadius: '16px',
              overflow: 'hidden',
              marginBottom: '48px',
              boxShadow: '0 12px 36px rgba(0,0,0,0.06)',
            }}
          >
            <Image
              src="/images/promo-agency-showcase.jpg"
              alt="Building a Strong Brand Online"
              fill
              sizes="(max-width: 820px) 100vw, 820px"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>

          {/* Article Content */}
          <div
            style={{
              fontSize: '17px',
              lineHeight: 1.8,
              color: 'var(--text-primary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <p>
              In today’s hyper-saturated digital landscape, attention is the rarest currency. Building a brand
              isn’t merely about an eye-catching logo or a polished colour palette; it is about architectural consistency,
              memorable storytelling, and creating an emotional signature across every digital touchpoint.
            </p>

            <h2 style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-black)', marginTop: '20px' }}>
              1. Define Your Purpose Before Designing
            </h2>
            <p>
              Great design begins with brutal clarity. Before opening Figma or writing a single line of copy, ask yourself:
              <em> What friction does our company eliminate for the consumer?</em> When your purpose is well-articulated,
              it dictates typography choices, photography styles, and interaction patterns naturally.
            </p>

            <h2 style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-black)', marginTop: '20px' }}>
              2. Design Systems That Scale
            </h2>
            <p>
              A brand without a robust design system fractures quickly as the team grows. Consistent spacing tokens,
              type scales, and modular components ensure that whether someone views your mobile landing page, an email
              campaign, or a billboard, the brand experience feels undeniably unified.
            </p>

            <h2 style={{ fontSize: '26px', fontWeight: 700, color: 'var(--text-black)', marginTop: '20px' }}>
              3. Conversions Follow Conviction
            </h2>
            <p>
              Clean visual design builds trust, and trust drives conversions. When users sense that every pixel has been
              thoughtfully considered, their cognitive hesitation melts away. That is why our agency prioritises performance,
              semantic HTML, and rapid load times just as much as aesthetic beauty.
            </p>

            {/* Bottom Callout */}
            <div
              style={{
                marginTop: '40px',
                padding: '36px',
                borderRadius: '16px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <h3 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)' }}>
                Want to elevate your brand presence?
              </h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '15px' }}>
                Let PromoPartners help you build a distinctive identity and a high-converting digital platform tailored to your growth goals.
              </p>
              <div>
                <Link href="/contact" className="btn btn-dark" style={{ display: 'inline-block' }}>
                  Start a Conversation →
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
