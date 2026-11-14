import Link from 'next/link';

const posts = [
  {
    category: 'Productivity',
    title: 'Maximizing Remote Productivity',
    excerpt: 'Explore ideas at the intersection of startups, design, and innovation — practical tips to keep your distributed team performing at its best.',
    date: 'May 2025',
    color: '#e8e0d5',
  },
  {
    category: 'Leadership',
    title: 'Effective Leadership in Modern Teams',
    excerpt: 'From market trends to founder insights, discover strategies to lead with clarity, build culture, and scale smarter.',
    date: 'Apr 2025',
    color: '#d5e0e8',
  },
  {
    category: 'Branding',
    title: 'Building a Strong Brand Online',
    excerpt: 'Learn how to craft a compelling digital presence that resonates with your audience and drives lasting brand loyalty.',
    date: 'Mar 2025',
    color: '#e8d5e0',
  },
];

export default function BlogSection() {
  return (
    <section className="blog">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="label" style={{ marginBottom: '16px' }}>Latest Insights</div>
            <h2 className="section-title">
              Stay Informed With<br />
              <em>Our Latest Posts</em>
            </h2>
          </div>
          <Link href="/blog" className="btn btn-outline">
            View all posts →
          </Link>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <Link key={post.title} href="/blog" style={{ textDecoration: 'none' }}>
              <div className="blog-card">
                <div className="blog-card-image" style={{ background: post.color }}>
                  <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: '28px', color: 'rgba(0,0,0,0.2)', padding: '20px', textAlign: 'center' }}>
                    {post.title}
                  </span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-category">{post.category}</div>
                  <div className="blog-card-title">{post.title}</div>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                </div>
                <div className="blog-card-footer">
                  <span className="blog-card-date">{post.date}</span>
                  <span className="blog-card-link">Read more →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
