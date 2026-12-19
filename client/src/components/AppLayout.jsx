import { ArrowUpRight, Mail, Ticket } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import ScrollToTop from './ScrollToTop.jsx'

export default function AppLayout() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-inner page-width">
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">
              <Ticket size={17} />
            </span>
            <span>frigga
              <span className="brand-period">.</span>
            </span>
          </Link>

          <div className="footer-credit">
            <span className="footer-copy">Project created by: Vansh Mehta.</span>
            <a className="footer-copy footer-mail" href="mailto:vanshmehta0304@gmail.com">
              <Mail size={13} /> Email: vanshmehta0304@gmail.com
            </a>
          </div>
          <Link to="/events" className="footer-link">Explore events
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </footer>
    </div>
  )
}
