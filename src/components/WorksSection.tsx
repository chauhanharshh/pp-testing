import Link from 'next/link';

const works = [
  { title: 'Sonder Goods', type: 'Branding · Visual Identity', color: '#e8e0d5' },
  { title: 'Halo Wear', type: 'UI/UX Design · Web', color: '#d5e0e8' },
  { title: 'Lucent Lab', type: 'Brand Guidelines · Identity', color: '#e8d5e0' },
  { title: 'Arc & Bloom', type: 'Website · Development', color: '#d5e8e0' },
  { title: 'Atelier Nara', type: 'Branding · Motion', color: '#e8e8d5' },
  { title: 'AeroWave UI', type: 'UI/UX · Design System', color: '#ddd5e8' },
];

export default function WorksSection() {
  return (
    <section className="works" style={{ position: 'relative', zIndex: 10, background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="works-header">
          <div>
            <div className="label" style={{ marginBottom: '12px' }}>Selected Works</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
              Proven results,<br />
              <em>stunning designs</em>
            </h2>
          </div>
          <Link href="/works" className="btn btn-outline">
            View all works →
          </Link>
        </div>

        <div className="works-grid">
          {works.map((work) => (
            <Link key={work.title} href="/works" className="work-card" style={{ display: 'block', textDecoration: 'none' }}>
              <div className="work-card-image" style={{ background: work.color }}>
                <span style={{ fontFamily: 'Instrument Serif, serif', fontSize: '32px', fontStyle: 'italic', color: 'rgba(0,0,0,0.25)' }}>
                  {work.title}
                </span>
              </div>
              <div className="work-card-body">
                <div>
                  <div className="work-card-title">{work.title}</div>
                  <div className="work-card-type">{work.type}</div>
                </div>
                <div className="work-card-arrow">→</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
