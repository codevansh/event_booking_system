import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import CancelControl from '../components/CancelControl.jsx'
import { ErrorNote, Loading, StatusBadge } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { formatDate, formatPrice, formatTime } from '../lib/format.js'

export default function BookingDetailPage() {
  const { id } = useParams()
  const { authed } = useAuth()
  const { data, loading, error, reload } = useAsync(() => authed('/booking/my-bookings'), [authed])
  const booking = data?.bookings?.find((b) => b._id === id)
  const ev = booking?.bookedFor

  useEffect(() => { document.title = 'Booking details · Frigga' }, [])

  return (
    <section className="inner-page page-width">
      <div className="inner-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/bookings">My bookings</Link>
        <span>/</span>
        <span>Details</span>
      </div>
      {loading && <Loading label="Loading booking…" />}
      <ErrorNote>{error}</ErrorNote>
      {!loading && !error && !booking && (
        <div className="detail-error">
          <ErrorNote>We couldn't find that booking in your account.</ErrorNote>
          <Link to="/bookings" className="button button-blue">Back to my bookings</Link>
        </div>
      )}
      {booking && (
        <div className="ticket">
          <div className="ticket-main">
            <StatusBadge status={booking.status} />
            <h1>{ev?.title || 'This event is no longer available'}</h1>
            {ev && <p className="ticket-when">
              {formatDate(ev.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} at {formatTime(ev.date)}
              <br />
              {ev.location}
            </p>
            }
            <CancelControl booking={booking} onDone={reload} />
          </div>

          <dl className="ticket-stub">
            <div>
              <dt>Tickets</dt>
              <dd>{booking.tickets}</dd>
            </div>
            <div>
              <dt>Price each</dt>
              <dd>{formatPrice(booking.ticketPrice)}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{formatPrice(booking.totalPrice)}</dd>
            </div>
            {booking.cancelledTickets > 0 && <div>
              <dt>Cancelled</dt>
              <dd>{booking.cancelledTickets}</dd>
            </div>
            }
            <div>
              <dt>Booking ref</dt>
              <dd className="ref">
                {booking._id.slice(-8).toUpperCase()}
              </dd>
            </div>
            <div>
              <dt>Booked on</dt>
              <dd>
                {formatDate(booking.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  )
}
