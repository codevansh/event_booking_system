import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ErrorNote, Loading, StatusBadge } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { formatDate, formatPrice, formatTime } from '../lib/format.js'

export default function AdminBookingDetailPage() {
  const { id } = useParams()
  const { authed } = useAuth()
  const { data, loading, error } = useAsync(() => authed(`/booking/all/${id}`), [authed, id])
  const b = data?.booking
  useEffect(() => { document.title = 'Booking details · Frigga admin' }, [])

  return (
    <section className="inner-page page-width">
      <div className="inner-breadcrumb">
        <Link to="/admin">Admin</Link>
        <span>/</span>
        <Link to="/admin/bookings">Bookings</Link>
        <span>/</span>
        <span>Details</span>
      </div>
      {loading && <Loading />}
      <ErrorNote>{error}</ErrorNote>
      {b && (
        <div className="ticket">
          <div className="ticket-main">
            <StatusBadge status={b.status} />
            <h1>{b.bookedFor?.title || 'Deleted event'}</h1>
            {b.bookedFor && <p className="ticket-when">
              {formatDate(b.bookedFor.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} at {formatTime(b.bookedFor.date)}
              <br />
              {b.bookedFor.location}
            </p>
            }
            <p className="ticket-when">Guest: {b.bookedBy?.name || 'Deleted user'} ({b.bookedBy?.email || 'no email'})</p>
          </div>
          <dl className="ticket-stub">
            <div>
              <dt>Tickets</dt>
              <dd>{b.tickets}</dd>
            </div>

            <div>
              <dt>Price each</dt>
              <dd>{formatPrice(b.ticketPrice)}</dd>
            </div>

            <div>
              <dt>Total</dt>
              <dd>{formatPrice(b.totalPrice)}</dd>
            </div>

            <div>
              <dt>Cancelled</dt>
              <dd>{b.cancelledTickets}</dd>
            </div>

            <div>
              <dt>Booking ref</dt>
              <dd className="ref">{b._id.slice(-8).toUpperCase()}</dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  )
}
