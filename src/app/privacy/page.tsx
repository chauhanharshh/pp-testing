import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how PromoPartners Marketing collects, uses, and protects your contact details and project inquiry information.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | PromoPartners',
    description: 'How PromoPartners Marketing collects, uses, and protects your inquiry data.',
    url: '/privacy',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg-primary, #f2f2f0)', minHeight: '100vh', paddingTop: '110px', paddingBottom: '90px' }}>
        <article className="container" style={{ maxWidth: '860px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>
            LEGAL / PRIVACY POLICY
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 5vw, 56px)', lineHeight: 1.08, fontWeight: 700, color: 'var(--text-black)', letterSpacing: '-0.03em', marginBottom: '24px' }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '40px', fontFamily: 'var(--font-mono)' }}>
            Effective Date: January 1, 2025 · PromoPartners Marketing, Haridwar, India
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontSize: '16px', lineHeight: 1.75, color: 'var(--text-primary)' }}>
            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>1. Information We Collect</h2>
              <p>
                When you submit a project inquiry through our website, we collect the details you voluntarily provide — including your name, work email, phone number, company or brand name, selected services, approximate budget, and project brief.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>2. How We Use Your Data</h2>
              <p>
                We use your submitted information strictly to evaluate your project requirements, communicate with you regarding proposals or discovery calls, and deliver requested services. We never sell or rent your personal data to third parties.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>3. Data Security & Retention</h2>
              <p>
                Inquiry transmissions are encrypted in transit via TLS/HTTPS. You may request deletion or correction of your contact records at any time by emailing{' '}
                <a href="mailto:hello@promopartnersmarketing.com" style={{ color: 'var(--text-black)', textDecoration: 'underline' }}>
                  hello@promopartnersmarketing.com
                </a>.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-black)', marginBottom: '10px' }}>4. Questions</h2>
              <p>
                Need more information? Reach out via our{' '}
                <Link href="/contact" style={{ color: 'var(--text-black)', textDecoration: 'underline' }}>Contact page</Link>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
