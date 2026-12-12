import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Explore actionable insights on branding, UI/UX design, web development, digital marketing, and creative strategy from the PromoPartners team.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog | PromoPartners Marketing',
    description: 'Explore actionable insights on branding, UI/UX design, web development, digital marketing, and creative strategy from the PromoPartners Marketing team.',
    url: '/blog',
    images: ['/images/promo-agency-showcase.jpg'],
  },
};

const featured = {
  category: 'Branding',
  title: 'Building a Strong Brand Online: The Complete 2025 Guide',
  excerpt: 'Learn how to craft a compelling digital presence that resonates with your audience and drives lasting brand loyalty. From visual identity to tone of voice.',
  author: 'Michael Johnson',
  role: 'Founder & Creative Director',
  date: 'June 12, 2025',
  readTime: '8 min read',
  color: '#e8e0d5',
  image: '/images/promo-agency-showcase.jpg',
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
    image: '/images/promo-support.jpg',
  },
  {
    category: 'Leadership',
    title: 'Effective Leadership in Modern Creative Studios',
    excerpt: 'From market trends to founder insights, discover how to lead with clarity, build a strong culture, and scale your studio smarter.',
    date: 'May 14, 2025',
    readTime: '6 min read',
    color: '#e8d5e0',
    author: 'James Carter',
    image: '/images/nav_about.jpg',
  },
  {
    category: 'UI/UX Design',
    title: 'Why Micro-Interactions Make or Break Your App',
    excerpt: 'The small moments of delight that keep users engaged — how to design animations, transitions, and feedback states that feel premium.',
    date: 'Apr 30, 2025',
    readTime: '4 min read',
    color: '#d5e8e0',
    author: 'David Wilson',
    image: '/images/promo-web-design.jpg',
  },
  {
    category: 'Marketing',
    title: 'The Power of Consistent Brand Messaging Across Channels',
    excerpt: 'Consistency builds trust. Here\'s how top brands maintain a unified voice across social media, email, ads, and their website.',
    date: 'Apr 17, 2025',
    readTime: '7 min read',
    color: '#e8e8d5',
    author: 'Andrew Parker',
    image: '/images/promo-marketing.jpg',
  },
  {
    category: 'Web Development',
    title: 'Next.js in 2025: Why It\'s Still the Best Choice',
    excerpt: 'A deep dive into what makes Next.js the go-to framework for modern marketing websites — performance, SEO, and developer experience.',
    date: 'Apr 3, 2025',
    readTime: '9 min read',
    color: '#ddd5e8',
    author: 'Ryan Thompson',
    image: '/images/promo-development.jpg',
  },
  {
    category: 'Branding',
    title: 'Logo Design Trends That Will Define 2025',
    excerpt: 'From bold wordmarks to minimal icons — the visual identity trends shaping the most successful brands this year.',
    date: 'Mar 20, 2025',
    readTime: '5 min read',
    color: '#e8d5d5',
    author: 'David Wilson',
    image: '/images/promo-branding.jpg',
  },
];

const categories = ['All', 'Branding', 'UI/UX Design', 'Web Development', 'Marketing', 'Leadership', 'Productivity'];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg-white)', minHeight: '100vh', paddingTop: '80px' }}>
        {/* Compact Page Hero */}
        <section className="blog-hero page-hero">
          <div className="container">
            <div className="page-hero-label label">Our Blog</div>
            <h1 className="page-hero-title">
              Insights &amp; ideas<br />
              <em>from our studio</em>
            </h1>
            <p className="page-hero-desc">
              Explore ideas at the intersection of design, branding, and business.
            </p>
          </div>
        </section>

        {/* Categories Filter Pills */}
        <div className="blog-category-bar">
          <div className="container">
            <div className="blog-category-list">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`blog-category-btn ${i === 0 ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Post */}
        <section className="blog-featured-section">
          <div className="container">
            <Link href="/blog/post" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="blog-featured-card">
                {/* Visual Thumbnail */}
                <div className="blog-featured-media">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)', zIndex: 1 }} />
                  <span className="blog-featured-badge" style={{ zIndex: 2 }}>★ Featured</span>
                </div>

                {/* Content */}
                <div className="blog-featured-content">
                  <div className="blog-featured-meta">
                    {featured.category} · {featured.date} · {featured.readTime}
                  </div>

                  <h2 className="blog-featured-title">
                    {featured.title}
                  </h2>

                  <p className="blog-featured-excerpt">
                    {featured.excerpt}
                  </p>

                  <div className="blog-featured-footer">
                    <div className="blog-featured-author">
                      <div className="blog-author-avatar" style={{ background: featured.color }}>
                        PP
                      </div>
                      <div>
                        <div className="blog-author-name">{featured.author}</div>
                        <div className="blog-author-role">{featured.role}</div>
                      </div>
                    </div>

                    <span className="btn btn-dark blog-featured-btn">
                      Read Article →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* All Posts Grid */}
        <section className="blog-posts-section">
          <div className="container">
            <div className="blog-section-header">
              <h2 className="blog-section-title">Latest Articles</h2>
              <span className="blog-articles-count">
                {posts.length} articles
              </span>
            </div>

            <div className="blog-posts-grid">
              {posts.map((post) => (
                <Link key={post.title} href="/blog/post" className="blog-card-link-wrapper">
                  <article className="blog-card">
                    {/* Card Thumbnail */}
                    <div className="blog-card-image">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 68px, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="blog-card-body">
                      <div className="blog-card-category">
                        {post.category} · {post.readTime}
                      </div>

                      <h3 className="blog-card-title">
                        {post.title}
                      </h3>

                      <p className="blog-card-excerpt">
                        {post.excerpt}
                      </p>

                      <div className="blog-card-footer">
                        <div className="blog-card-author-info">
                          <span className="blog-card-author-name">{post.author}</span>
                          <span className="blog-card-date">{post.date}</span>
                        </div>
                        <span className="blog-card-arrow">Read →</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="blog-newsletter-section">
          <div className="container">
            <div className="blog-newsletter-box">
              <div>
                <div className="label-dark" style={{ marginBottom: '8px' }}>Newsletter</div>
                <h2 className="blog-newsletter-title">
                  Get insights delivered <em style={{ color: 'rgba(255,255,255,0.45)' }}>to your inbox</em>
                </h2>
              </div>
              <div className="blog-newsletter-form">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="blog-newsletter-input"
                />
                <button className="btn btn-white blog-newsletter-btn">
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
