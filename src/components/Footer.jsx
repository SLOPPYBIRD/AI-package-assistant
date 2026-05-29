import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>SLV Events</strong>
        <p>
          Event planning, package guidance, and celebration coordination for
          weddings, corporate events, birthdays, and family occasions.
        </p>
        <small>© 2026 SLV Events. All rights reserved.</small>
      </div>
      <div className="footer-links">
        <Link to="/packages">View packages</Link>
        <Link to="/assistant">Try the assistant</Link>
      </div>
    </footer>
  )
}

export default Footer
