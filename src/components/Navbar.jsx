import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Assistant', to: '/assistant' },
  { label: 'Packages', to: '/packages' },
  { label: 'Benefits', to: '/benefits' },
]

function Navbar() {
  const { currentUser, isSignedIn, signOut } = useAuth()

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="SLV Events home">
        <span className="brand-mark">SLV</span>
        <span>
          <strong>SLV Events</strong>
          <small>AI Package Assistant</small>
        </span>
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {isSignedIn ? (
        <div className="account-menu">
          <Link className="account-pill" to="/assistant">
            <span>{currentUser.name.charAt(0).toUpperCase()}</span>
            {currentUser.name}
          </Link>
          <button type="button" onClick={signOut}>
            Sign Out
          </button>
        </div>
      ) : (
        <div className="auth-actions">
          <Link className="signin-link" to="/signin">
            Sign In
          </Link>
          <Link className="header-action" to="/signup">
            Sign Up
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
