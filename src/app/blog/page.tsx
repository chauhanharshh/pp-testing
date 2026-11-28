import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Explore insights on branding, UI/UX design, digital marketing, and creative strategy from the PromoPartners team.',
  alternates: {
    canonical: '/blog',
  },
};

const featured = {
  category: 'Branding',
  title: 'Building a Strong Brand Online: The Complete 2025 Guide',
  excerpt: 'Learn how to craft a compelling digital presence that resonates with your audience and drives lasting brand loyalty. From visual identity to tone of voice — everything you need to build a brand that lasts.',
  author: 'Michael Johnson',
  role: 'Founder & Creative Director',
  date: 'June 12, 2025',
  readTime: '8 min read',
  color: '#e8e0d5',
};

const posts = [
  {
    category: 'Productivity',
    title: 'Maximizing Remote Productivity for Creative Teams',
    excerpt: 'Practical tips to keep your distributed design team performing at its best — from async workflows to the tools that actually matter.',
    date: 'May 28, 2025',
    readTime: '5 min read',
    color: '#d5e0e8',
    author: 'Ryan Thompson',
  },
  {
    category: 'Leadership',
    title: 'Effective Leadership in Modern Creative Studios',
    excerpt: 'From market trends to founder insights, discover how to lead with clarity, build a strong culture, and scale your studio smarter.',
    date: 'May 14, 2025',
    readTime: '6 min read',
    color: '#e8d5e0',
    author: 'James Carter',
  },
  {
    category: 'UI/UX Design',
    title: 'Why Micro-Interactions Make or Break Your App',
    excerpt: 'The small moments of delight that keep users engaged — how to design animations, transitions, and feedback states that feel premium.',
    date: 'Apr 30, 2025',
    readTime: '4 min read',
    color: '#d5e8e0',
    author: 'David Wilson',
  },
  {
    category: 'Marketing',
    title: 'The Power of Consistent Brand Messaging Across Channels',
    excerpt: 'Consistency builds trust. Here\'s how top brands maintain a unified voice across social media, email, ads, and their website.',
    date: 'Apr 17, 2025',
    readTime: '7 min read',
    color: '#e8e8d5',
    author: 'Andrew Parker',
  },
  {
    category: 'Web Development',
    title: 'Next.js in 2025: Why It\'s Still the Best Choice',
    excerpt: 'A deep dive into what makes Next.js the go-to framework for modern marketing websites — performance, SEO, and developer experience.',
    date: 'Apr 3, 2025',
    readTime: '9 min read',
    color: '#ddd5e8',
    author: 'Ryan Thompson',
  },
  {
    category: 'Branding',
    title: 'Logo Design Trends That Will Define 2025',
    excerpt: 'From bold wordmarks to minimal icons — the visual identity trends shaping the most successful brands this year.',
    date: 'Mar 20, 2025',
    readTime: '5 min read',
    color: '#e8d5d5',
    author: 'David Wilson',
  },
];

const categories = ['All', 'Branding', 'UI/UX Design', 'Web Development', 'Marketing', 'Leadership', 'Productivity'];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-label label">Our Blog</div>
            <h1 className="page-hero-title">
              Insights &amp; ideas<br />
              <em>from our studio</em>
            </h1>
            <p className="page-hero-desc">
              Explore ideas at the intersection of design, branding, and business. From trends to founder tips — our team shares insights to help you grow smarter.
            </p>
          </div>
        </section>

        {/* Categories Filter */}
        <div style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-white)' }}>
          <div className="container">
            <div style={{ display: 'flex', gap: '4px', padding: '16px 0', overflowX: 'auto' }}>
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '8px 16px',
                    borderRadius: '100px',
                    border: '1px solid var(--border-light)',
                    background: i === 0 ? 'var(--text-black)' : 'transparent',
                    color: i === 0 ? 'white' : 'var(--text-muted)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Post */}
        <section style={{ padding: '80px 0', background: 'var(--bg-white)' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center',
              background: 'var(--bg-primary)',
              borderRadius: '24px',
              overflow: 'hidden',
            }}>
              {/* Image */}
              <div style={{
                background: featured.color,
                aspectRatio: '4/3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(36px, 5vw, 64px)',
                  fontStyle: 'italic',
                  color: 'rgba(0,0,0,0.15)',
                  padding: '24px',
                  textAlign: 'center',
                  lineHeight: '1.2',
                }}>
                  {featured.title.split(':')[0]}
                </span>
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(8px)',
                  padding: '6px 12px',
                  borderRadius: '100px',
                  color: 'var(--text-black)',
                }}>
                  ★ Featured
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '48px 48px 48px 0' }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '16px',
                }}>
                  {featured.category} · {featured.date} · {featured.readTime}
                </div>

                <h2 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(24px, 3vw, 36px)',
                  fontStyle: 'italic',
                  color: 'var(--text-black)',
                  lineHeight: '1.2',
                  letterSpacing: '-0.01em',
                  marginBottom: '16px',
                }}>
                  {featured.title}
                </h2>

                <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '28px' }}>
                  {featured.excerpt}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: featured.color, display: 'flex',
                      alignItems: 'center', justifyContent: 'center', fontSize: '16px',
                    }}>👤</div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-black)' }}>{featured.author}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.06em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{featured.role}</div>
                    </div>
                  </div>

                  <Link href="/blog/post" className="btn btn-dark" style={{ fontSize: '13px', padding: '10px 20px' }}>
                    Read Article →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All Posts Grid */}
        <section style={{ padding: '0 0 100px', background: 'var(--bg-white)' }}>
          <div className="container">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '40px',
            }}>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '28px',
                fontStyle: 'italic',
                color: 'var(--text-black)',
              }}>Latest Articles</h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
                {posts.length} articles
              </span>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
            }}>
              {posts.map((post) => (
                <Link key={post.title} href="/blog/post" style={{ textDecoration: 'none' }}>
                  <article className="blog-card" style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-light)',
                    background: 'var(--bg-primary)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer',
                  }}>
                    {/* Card Image */}
                    <div style={{
                      background: post.color,
                      aspectRatio: '16/9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: '22px',
                        color: 'rgba(0,0,0,0.18)',
                        padding: '16px',
                        textAlign: 'center',
                        lineHeight: '1.3',
                      }}>
                        {post.title}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: '28px' }}>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        marginBottom: '12px',
                      }}>
                        {post.category}
                      </div>

                      <h3 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '20px',
                        fontStyle: 'italic',
                        color: 'var(--text-black)',
                        lineHeight: '1.3',
                        marginBottom: '10px',
                        letterSpacing: '-0.01em',
                      }}>
                        {post.title}
                      </h3>

                      <p style={{ fontSize: '13px', lineHeight: '1.65', color: 'var(--text-muted)', marginBottom: '20px' }}>
                        {post.excerpt}
                      </p>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderTop: '1px solid var(--border-light)',
                        paddingTop: '16px',
                      }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-black)' }}>{post.author}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                            {post.date} · {post.readTime}
                          </div>
                        </div>
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: 'var(--text-black)',
                        }}>
                          Read →
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section style={{ padding: '80px 0', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-light)' }}>
          <div className="container">
            <div style={{
              background: 'var(--bg-dark)',
              borderRadius: '24px',
              padding: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '40px',
              flexWrap: 'wrap',
            }}>
              <div>
                <div className="label-dark" style={{ marginBottom: '12px' }}>Newsletter</div>
                <h2 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(28px, 4vw, 44px)',
                  fontStyle: 'italic',
                  color: 'white',
                  letterSpacing: '-0.02em',
                  lineHeight: '1.1',
                }}>
                  Get insights delivered<br />
                  <em style={{ color: 'rgba(255,255,255,0.45)' }}>to your inbox</em>
                </h2>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={{
                    padding: '14px 20px',
                    borderRadius: '100px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(255,255,255,0.08)',
                    color: 'white',
                    fontSize: '14px',
                    fontFamily: 'var(--font-sans)',
                    outline: 'none',
                    minWidth: '240px',
                  }}
                />
                <button className="btn btn-white">
                  Subscribe →
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
