import { Link } from 'react-router-dom'
import Features from '../components/Features.jsx'

const workflow = [
  'Customer enters event type, budget, guests, location, and services.',
  'The local engine scores every SLV Events package.',
  'The result explains the match and suggests add-ons.',
  'The sales team can use the output to prepare the next call.',
]

function BenefitsPage() {
  return (
    <div className="route-page benefits-page">
      <section className="page-hero benefits-hero">
        <p className="eyebrow">Why this matters</p>
        <h1>A colorful customer-facing tool that also helps the planning team.</h1>
        <p>
          The assistant improves conversion by making package selection easier,
          quicker, and more transparent before a quotation is prepared.
        </p>
      </section>

      <Features />

      <section className="workflow-section">
        <div className="section-heading">
          <p className="eyebrow">How it works</p>
          <h2>A simple path from enquiry to package direction.</h2>
        </div>
        <div className="workflow-grid">
          {workflow.map((step, index) => (
            <article key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="route-cta bright">
        <h2>See the recommendation engine in action.</h2>
        <Link className="primary-button contrast-button" to="/assistant">
          Try Assistant
        </Link>
      </section>
    </div>
  )
}

export default BenefitsPage
