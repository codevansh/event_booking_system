import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ErrorNote, Loading, PageHead } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { api } from '../lib/api.js'
import { formatPrice } from '../lib/format.js'

export default function AdminDashboardPage() {
  const { authed } = useAuth()
  const { data, loading, error } = useAsync(async () => {
    const [events, bookings] = await Promise.all([api('/event/find'), authed('/booking/all')])
    return { events: events.events, bookings: bookings.bookings }
  }, [authed])

  useEffect(() => { document.title = 'Admin · Frigga' }, [])

  const bookings = data?.bookings ?? []
  const stats = data && [
    ['Events', data.events.length],
    ['Bookings', bookings.length],
    ['Tickets held', bookings.reduce((n, b) => n + b.tickets, 0)],
    ['Revenue', formatPrice(bookings.reduce((n, b) => n + b.totalPrice, 0))],
  ]

  return (
    <section className="inner-page page-width">
      <PageHead title="Your event workspace" text="A clear view of the events and bookings you manage." crumb="Admin" />
      {loading && <Loading />}
      <ErrorNote>{error}</ErrorNote>
      {stats && <div className="stat-grid">{stats.map(([k, v]) => <div className="stat" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>}
      <div className="admin-links">
        <Link to="/admin/events" className="button button-blue">Manage events</Link>
        <Link to="/admin/bookings" className="button button-light">View bookings</Link>
      </div>
    </section>
  )
}
