import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import { eventPackages } from '../data/eventPackages.js'
import weddingImage from '../assets/carousel-wedding.png'
import corporateImage from '../assets/carousel-corporate.png'
import birthdayImage from '../assets/carousel-birthday.png'
import engagementImage from '../assets/carousel-engagement.png'

const quickStats = [
  { value: '10+', label: 'Years of event planning' },
  { value: '40+', label: 'Trusted venue partners' },
  { value: '24 hrs', label: 'Typical enquiry response' },
]

function HomePage() {
  const featuredPackages = eventPackages.slice(1, 4)
  const gallery = [
    { title: 'Wedding Decor', image: weddingImage },
    { title: 'Corporate Events', image: corporateImage },
    { title: 'Birthday Parties', image: birthdayImage },
    { title: 'Engagement Evenings', image: engagementImage },
  ]

  return (
    <>
      <Hero />

      <section className="home-strip" aria-label="SLV Events business highlights">
        {quickStats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="agency-intro">
        <div>
          <p className="eyebrow">About SLV Events</p>
          <h2>We design celebrations that feel personal, polished, and effortless.</h2>
        </div>
        <p>
          Our team brings together venue coordination, decor, catering,
          photography, stage design, guest flow, and entertainment planning.
          The recommendation assistant helps you begin with the package that
          best fits your budget and event goals.
        </p>
      </section>

      <section className="home-showcase">
        <div className="section-heading">
          <p className="eyebrow">Our services</p>
          <h2>Event packages crafted for every kind of celebration.</h2>
        </div>

        <div className="showcase-grid">
          {featuredPackages.map((pkg) => (
            <article className={`package-preview ${pkg.id}`} key={pkg.id}>
              <span>{pkg.name}</span>
              <h3>{pkg.idealFor.slice(0, 2).join(' + ')}</h3>
              <p>{pkg.tagline}</p>
            </article>
          ))}
        </div>

        <div className="cta-band">
          <div>
            <p className="eyebrow">Ready to test it?</p>
            <h2>Generate a recommendation using real customer inputs.</h2>
          </div>
          <Link className="primary-button contrast-button" to="/assistant">
            Open Assistant
          </Link>
        </div>
      </section>

      <section className="gallery-section">
        <div className="section-heading">
          <p className="eyebrow">Event gallery</p>
          <h2>Visual ideas for the moments you want to create.</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <article key={item.title}>
              <img src={item.image} alt={`${item.title} by SLV Events`} />
              <span>{item.title}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <div className="section-heading">
          <p className="eyebrow">Client words</p>
          <h2>Planned with care from the first enquiry to the final guest goodbye.</h2>
        </div>
        <div className="testimonial-grid">
          <blockquote>
            <p>SLV Events understood our budget and still made the wedding stage look premium.</p>
            <cite>Priya R.</cite>
          </blockquote>
          <blockquote>
            <p>The team handled decor, food counters, and guest coordination without confusion.</p>
            <cite>Karthik M.</cite>
          </blockquote>
          <blockquote>
            <p>The package recommendation made it easy to decide what services we actually needed.</p>
            <cite>Ananya S.</cite>
          </blockquote>
        </div>
      </section>
    </>
  )
}

export default HomePage
