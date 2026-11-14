const awards = [
  { year: '2024', title: 'Best Creative Design Award', tags: ['UI/UX', 'Innovation'] },
  { year: '2023', title: 'International Design Excellence', tags: ['Web Design', 'Visual Identity'] },
  { year: '2022', title: 'Top Studio of the Year', tags: ['Creative Agency'] },
  { year: '2022', title: 'Global Creative Innovation Award', tags: ['Creative Agency', 'Digital Design'] },
  { year: '2021', title: 'Excellence in Digital Experience Design', tags: ['Creative Strategy'] },
];

const clients = ['Sonder', 'HaloWear', 'LucentLab', 'ArcBloom', 'Atelier', 'AeroWave', 'PrimeShift', 'UrbanEdge'];

export default function AwardsSection() {
  return (
    <>
      <section className="awards">
        <div className="container">
          <div className="awards-inner">
            <div className="awards-left">
              <div className="label-dark" style={{ marginBottom: '20px' }}>Award & Recognition</div>
              <h2 className="section-title">
                Transforming Creative<br />
                <em>Visions into Reality</em>
              </h2>
            </div>

            <div className="awards-list">
              {awards.map((award) => (
                <div key={award.title} className="award-item">
                  <div className="award-year">{award.year}</div>
                  <div className="award-content">
                    <div className="award-tags">
                      {award.tags.map((tag) => (
                        <span key={tag} className="award-tag">{tag}</span>
                      ))}
                    </div>
                    <div className="award-title">{award.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="clients">
        <div className="container">
          <div className="clients-label">
            <span className="label-dark">We don&apos;t just collaborate — we grow together</span>
          </div>
          <div className="clients-grid">
            {clients.map((client) => (
              <div key={client} className="client-logo">{client}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
