import { Link } from 'react-router-dom'
import PackageTable from '../components/PackageTable.jsx'
import { eventPackages } from '../data/eventPackages.js'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function PackagesPage() {
  return (
    <div className="route-page packages-page">
      <section className="page-hero package-hero">
        <p className="eyebrow">Package catalog</p>
        <h1>Color-coded event packages for faster customer conversations.</h1>
        <p>
          Each package gives the recommendation engine a clear budget band,
          service scope, guest capacity, and event fit.
        </p>
      </section>

      <section className="package-card-section" aria-label="Package tier cards">
        {eventPackages.map((pkg) => (
          <article className={`tier-card ${pkg.id}`} key={pkg.id}>
            <span className="tier-badge">{pkg.name}</span>
            <h2>{formatCurrency(pkg.priceRange[0])}</h2>
            <p>{pkg.tagline}</p>
            <ul>
              {pkg.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <PackageTable />

      <section className="route-cta">
        <h2>Not sure which package fits?</h2>
        <Link className="primary-button" to="/assistant">
          Run the Assistant
        </Link>
      </section>
    </div>
  )
}

export default PackagesPage
