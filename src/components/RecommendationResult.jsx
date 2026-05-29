function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatRange(range) {
  return `${formatCurrency(range[0])} - ${formatCurrency(range[1])}`
}

function RecommendationResult({ result }) {
  if (!result) {
    return (
      <aside className="result-card empty-state">
        <span className="result-label">Awaiting inputs</span>
        <h3>Your recommended package will appear here.</h3>
        <p>
          The assistant scores every SLV Events package against budget, event
          type, guest count, selected services, and planning priority.
        </p>
      </aside>
    )
  }

  const { pkg } = result

  return (
    <aside className="result-card">
      <span className="result-label">Recommended package</span>
      <h3>{pkg.name}</h3>
      <p>{pkg.tagline}</p>

      <div className="score-meter" aria-label={`Match score ${Math.min(result.score, 100)} percent`}>
        <span style={{ width: `${Math.min(result.score, 100)}%` }} />
      </div>

      <div className="result-price">
        <span>Estimated cost</span>
        <strong>{formatCurrency(result.estimatedCost)}</strong>
        <small>Typical range: {formatRange(pkg.priceRange)}</small>
      </div>

      <dl className="result-meta">
        <div>
          <dt>Customer</dt>
          <dd>{result.customerName}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{result.location}</dd>
        </div>
        <div>
          <dt>Priority</dt>
          <dd>{result.priority}</dd>
        </div>
        <div>
          <dt>Match score</dt>
          <dd>{Math.min(result.score, 100)}%</dd>
        </div>
      </dl>

      <div className="result-block">
        <h4>Why this package</h4>
        <ul>
          {result.reasons.slice(0, 4).map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      <div className="result-block">
        <h4>Included services</h4>
        <div className="mini-tags">
          {pkg.services.map((service) => (
            <span key={service}>{service}</span>
          ))}
        </div>
      </div>

      {result.addOns.length > 0 && (
        <div className="result-block">
          <h4>Suggested add-ons</h4>
          <div className="mini-tags add-on-tags">
            {result.addOns.map((addOn) => (
              <span key={addOn}>{addOn}</span>
            ))}
          </div>
        </div>
      )}

      {result.guidance.length > 0 && (
        <div className="guidance-box">
          {result.guidance.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      )}
    </aside>
  )
}

export default RecommendationResult
