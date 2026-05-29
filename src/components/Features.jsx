const features = [
  {
    title: 'Faster customer decisions',
    text: 'Customers see a clear package direction before the sales call, reducing back-and-forth questions.',
  },
  {
    title: 'Explainable recommendations',
    text: 'Every suggestion includes budget, guest count, service match, and event-type reasoning.',
  },
  {
    title: 'Sales-ready lead context',
    text: 'The same inputs can be shared with the planning team to prepare follow-up calls and quotations.',
  },
]

function Features() {
  return (
    <section className="features-section" id="benefits">
      <div className="section-heading">
        <p className="eyebrow">Business value</p>
        <h2>Built for booking conversion and event planning speed.</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <article className="feature-card" key={feature.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Features
