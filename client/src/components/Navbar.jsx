import { useEffect, useState } from 'react'
import { ArrowUpRight, LogOut, Menu, Ticket, X } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Discover', to: '/events' },
    ...(user ? [{ label: 'My bookings', to: '/bookings' }] : []),
    ...(user?.role === 'admin' ? [{ label: 'Admin', to: '/admin' }] : []),
  ]

  const signOut = () => { closeMenu(); logout(); navigate('/') }

  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="nav-inner page-width">
        <Link to="/" className="brand" aria-label="Frigga home">
          <span className="brand-mark">
            <Ticket size={19} strokeWidth={2.3} />
          </span>
          <span>frigga
            <span className="brand-period">.</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-user">Hi, {(user.name || user.email).split(' ')[0]}</span>
              <button type="button" className="nav-signin nav-plain" onClick={signOut}>
                <LogOut size={15} /> Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-signin">Sign in</Link>
              <Link to="/register" className="nav-cta">Get started <ArrowUpRight size={15} /></Link>
            </>
          )}
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav page-width" aria-label="Mobile navigation">
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>
          ))}
          {user ? (
            <button type="button" className="mobile-plain nav-plain" onClick={signOut}>Sign out</button>
          ) : (
            <>
              <Link to="/login" className="mobile-plain">Sign in</Link>
              <Link to="/register" className="nav-cta mobile-cta">Get started <ArrowUpRight size={15} /></Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}
