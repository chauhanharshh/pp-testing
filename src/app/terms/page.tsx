import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions governing the use of PromoPartners Marketing website, branding, web design, and digital marketing services.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Service | PromoPartners',
    description: 'Terms and conditions governing the use of PromoPartners Marketing services and website.',
    url: '/terms',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg-primary, #f2f2f0)', minHeight: '100vh', paddingTop: '110px', paddingBottom: '90px' }}>
        <article className="container" style={{ maxWidth: '860px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>
            LEGAL / TERMS OF SERVICE
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 5vw, 56px)', lineHeight: 1.08, fontWeight: 700, color: 'var(--text-black)', letterSpacing: '-0.03em', marginBottom: '24px' }}>
            Terms of Service
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '40px', fontFamily: 'var(--font-mono)' }}>
            Effective Date: January 1, 2025 · PromoPartners Marketing, Haridwar, India
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-primary)' }}>
            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the PromoPartners Marketing website (www.promopartnersmarketing.com) or engaging our branding, UI/UX design, web development, or digital marketing services, you agree to be bound by these Terms of Service.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>2. Services & Project Scope</h2>
              <p>
                All creative, development, and marketing deliverables are governed by a mutually agreed project proposal or retainer schedule outlining timelines, milestones, revisions, and fees.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>3. Intellectual Property</h2>
              <p>
                Upon full payment of agreed invoices, final approved deliverables are transferred to the client as specified in the project agreement. PromoPartners retains the right to showcase completed work in its portfolio unless restricted by a written NDA.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>4. Contact</h2>
              <p>
                For questions regarding these terms, contact us at{' '}
                <a href="mailto:hello@promopartnersmarketing.com" style={{ color: 'var(--text-black)', textDecoration: 'underline' }}>
                  hello@promopartnersmarketing.com
                </a>{' '}
                or visit our <Link href="/contact" style={{ color: 'var(--text-black)', textDecoration: 'underline' }}>Contact page</Link>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
