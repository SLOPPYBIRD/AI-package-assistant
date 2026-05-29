import { Link } from 'react-router-dom'
import HomeCarousel from './HomeCarousel.jsx'

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-background" aria-hidden="true">
        <HomeCarousel />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Luxury event planning in Bengaluru</p>
        <h1>Creating unforgettable celebrations with the right event package.</h1>
        <p>
          From weddings and engagements to corporate launches and birthday
          celebrations, SLV Events helps you plan with clarity, style, and speed.
        </p>

        <div className="hero-actions">
          <Link className="primary-button" to="/assistant">
            Plan My Event
          </Link>
          <Link className="text-link" to="/packages">
            Explore Services
          </Link>
        </div>

        <dl className="hero-stats" aria-label="SLV Events business highlights">
          <div>
            <dt>Events handled</dt>
            <dd>500+</dd>
          </div>
          <div>
            <dt>Customer rating</dt>
            <dd>4.8/5</dd>
          </div>
          <div>
            <dt>Event types</dt>
            <dd>25+</dd>
          </div>
        </dl>
      </div>

      <div className="hero-float-card">
        <span>Planning support</span>
        <strong>Custom event packages</strong>
      </div>
    </section>
  )
}

export default Hero
