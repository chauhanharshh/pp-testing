'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-label label">Contact Us</div>
            <h1 className="page-hero-title">
              Let&apos;s build something<br />
              <em>incredible together</em>
            </h1>
            <p className="page-hero-desc">
              Have a project in mind or just want to say hi? Drop us a message below and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section style={{ padding: '60px 0 80px', background: 'var(--bg-white)' }}>
          <div className="container">
            <div className="contact-grid">
              
              {/* Form Side */}
              <div className="contact-form-card">
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontStyle: 'italic',
                  color: 'var(--text-black)',
                  marginBottom: '32px'
                }}>Send us a message</h3>
                
                <form className="contact-form" onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="contact-name-grid">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label htmlFor="firstName" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>First Name</label>
                      <input type="text" id="firstName" placeholder="John" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label htmlFor="lastName" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>Last Name</label>
                      <input type="text" id="lastName" placeholder="Doe" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none' }} />
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="email" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>Email Address</label>
                    <input type="email" id="email" placeholder="john@company.com" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none' }} />
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="company" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>Company / Organization (Optional)</label>
                    <input type="text" id="company" placeholder="Acme Inc." style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="interest" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>What are you interested in?</label>
                    <select id="interest" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none', appearance: 'none', color: 'var(--text-muted)' }}>
                      <option value="">Select a service...</option>
                      <option value="branding">Branding & Identity</option>
                      <option value="uiux">UI/UX Design</option>
                      <option value="webdev">Web Development</option>
                      <option value="support">Design Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label htmlFor="message" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-black)', fontWeight: 600 }}>Message</label>
                    <textarea id="message" placeholder="Tell us a bit about your project..." rows={5} style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-medium)', background: 'var(--bg-white)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none', resize: 'vertical' }}></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-dark" style={{ marginTop: '12px', padding: '16px', justifyContent: 'center' }}>
                    Send Message →
                  </button>
                </form>
              </div>

              {/* Info Side */}
              <div style={{ padding: '24px 0' }}>
                
                <div style={{ marginBottom: '60px' }}>
                  <div className="label" style={{ marginBottom: '16px' }}>Direct Contact</div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontStyle: 'italic', color: 'var(--text-black)', marginBottom: '16px' }}>
                    Prefer to email?
                  </h3>
                  <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '24px' }}>
                    Skip the form and email us directly. We check our inbox constantly and will reply promptly.
                  </p>
                  <a href="mailto:hello@promopartners.com" style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '18px', 
                    color: 'var(--text-black)', 
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontWeight: 500
                  }}>
                    hello@promopartners.com
                    <span style={{ fontSize: '16px' }}>↗</span>
                  </a>
                </div>

                <div style={{ marginBottom: '60px' }}>
                  <div className="label" style={{ marginBottom: '16px' }}>Visit Us</div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontStyle: 'italic', color: 'var(--text-black)', marginBottom: '16px' }}>
                    Our Studio
                  </h3>
                  <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '24px' }}>
                    100 Creative Avenue, Suite 400<br />
                    San Francisco, CA 94107
                  </p>
                  <div style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '12px', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.06em', 
                    color: 'var(--text-black)' 
                  }}>
                    Monday – Friday: 9am to 6pm PST
                  </div>
                </div>
                
                <div>
                  <div className="label" style={{ marginBottom: '16px' }}>Social</div>
                  <div style={{ display: 'flex', gap: '24px' }}>
                    {['Twitter', 'Instagram', 'LinkedIn', 'Dribbble'].map((social) => (
                      <a key={social} href="#" className="social-link" style={{ 
                        fontFamily: 'var(--font-sans)', 
                        fontSize: '15px', 
                        textDecoration: 'none',
                        transition: 'color 0.2s ease'
                      }}>
                        {social}
                      </a>
                    ))}
                  </div>
                </div>

              </div>
              
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
