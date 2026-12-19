import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Empty, ErrorNote, Loading, PageHead, StatusBadge } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { formatDate, formatPrice } from '../lib/format.js'

export default function AdminBookingsPage() {
  const { authed } = useAuth()
  const { data, loading, error } = useAsync(() => authed('/booking/all'), [authed])
  const bookings = data?.bookings ?? []
  useEffect(() => { document.title = 'Bookings · Frigga admin' }, [])

  return (
    <section className="inner-page page-width">
      <PageHead title="Booking overview" text="Review guest bookings for your events." crumb="Bookings" />
      {loading && <Loading />}
      <ErrorNote>{error}</ErrorNote>
      {!loading && !error && bookings.length === 0 && <Empty title="No bookings yet" text="Bookings will appear here as guests book." />}
      {bookings.length > 0 && (
        <div className="table-wrap">
          <table className="table">

            <thead>
              <tr>
                <th>Guest</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Total</th>
                <th>Status</th>
                <th>Booked</th>
                <th />
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.bookedBy?.name || 'Deleted user'}
                    <small>{b.bookedBy?.email}</small>
                  </td>
                  <td>{b.bookedFor?.title || 'Deleted event'}</td>
                  <td>{b.tickets}</td>
                  <td>{formatPrice(b.totalPrice)}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td>{formatDate(b.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td>
                    <Link to={`/admin/bookings/${b._id}`} className="text-link">Details</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
