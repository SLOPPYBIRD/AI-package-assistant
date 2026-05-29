import { eventPackages } from '../data/eventPackages.js'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function PackageTable() {
  return (
    <section className="packages-section" id="packages">
      <div className="section-heading">
        <p className="eyebrow">Package catalog</p>
        <h2>Compare the packages used by the recommendation assistant.</h2>
      </div>

      <div className="package-table-wrap">
        <table className="package-table">
          <thead>
            <tr>
              <th>Package</th>
              <th>Best for</th>
              <th>Budget range</th>
              <th>Guest capacity</th>
              <th>Core services</th>
            </tr>
          </thead>
          <tbody>
            {eventPackages.map((pkg) => (
              <tr className={`package-row ${pkg.id}`} key={pkg.id}>
                <td>
                  <span className="row-dot" aria-hidden="true" />
                  <strong>{pkg.name}</strong>
                  <span>{pkg.tagline}</span>
                </td>
                <td>{pkg.idealFor.join(', ')}</td>
                <td>{`${formatCurrency(pkg.priceRange[0])} - ${formatCurrency(pkg.priceRange[1])}`}</td>
                <td>{`${pkg.capacity[0]} - ${pkg.capacity[1]} guests`}</td>
                <td>{pkg.services.slice(0, 4).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default PackageTable
