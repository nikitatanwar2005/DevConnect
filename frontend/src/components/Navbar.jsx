import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { authApi, hasAuthToken } from '../services/api.js'

const links = [
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/education', label: 'Education' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isLoading, error } = useAuth()
  const isAuthenticated = Boolean(user) || (hasAuthToken() && (isLoading || Boolean(error)))
  const isAdmin = user?.role === 'admin'

  function closeMenu() {
    setMenuOpen(false)
  }

  function signOut() {
    authApi.logout()
    closeMenu()
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="DevConnect home">
          <span className="brand__mark">d.</span>
          <span>devconnect</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div
          id="primary-navigation"
          className={`nav-content ${menuOpen ? 'nav-content--open' : ''}`}
        >
          <div className="nav-links">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                Admin Dashboard
              </NavLink>
            )}
          </div>
          <Link to="/contact" className="nav-cta" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <div className="nav-auth-actions">
            {isAuthenticated ? (
              <>
                <span className="nav-auth-status" role="status">
                  {user ? 'Signed in' : error ? 'Session unavailable' : 'Checking session…'}
                </span>
                <Link to="/" className="nav-cta nav-signout" onClick={signOut}>
                  Logout
                </Link>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={closeMenu}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) => `nav-cta ${isActive ? 'nav-cta--active' : ''}`}
                  onClick={closeMenu}
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
