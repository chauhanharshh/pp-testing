export default function StatsSection() {
  const stats = [
    { index: '//001', number: '200', suffix: '+', label: 'Projects Shipped' },
    { index: '//002', number: '85', suffix: '%', label: 'Returning Clients' },
    { index: '//003', number: '98', suffix: '%', label: 'Client Retention Rate' },
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.index} className="stat-item">
              <div className="stat-index">{stat.index}</div>
              <div className="stat-number-row">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
