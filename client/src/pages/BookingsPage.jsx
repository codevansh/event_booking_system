import { useEffect } from 'react'
import { CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import CancelControl from '../components/CancelControl.jsx'
import { Empty, ErrorNote, Loading, PageHead, StatusBadge } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { formatDate, formatPrice, formatTime } from '../lib/format.js'

export default function BookingsPage() {
  const { authed } = useAuth()
  const { data, loading, error, reload } = useAsync(() => authed('/booking/my-bookings'), [authed])
  const bookings = data?.bookings ?? []

  useEffect(() => { document.title = 'My bookings · Frigga' }, [])

  return (
    <section className="inner-page page-width">
      <PageHead title="Your plans, all together" text="Every event you've booked, in one place." crumb="My bookings" />
      {loading && <Loading label="Loading your bookings…" />}
      <ErrorNote>{error}</ErrorNote>
      {!loading && !error && bookings.length === 0 && (
        <Empty title="No bookings yet" text="When you book an event it will show up here." to="/events" action="Find an event" />
      )}
      <div className="booking-list">
        {bookings.map((b) => {
          const ev = b.bookedFor
          return (
            <article className="booking-card" key={b._id}>
              <div className="booking-card-head">
                <h3>{ev ?
                  <Link to={`/events/${ev._id}`}>
                    {ev.title}
                  </Link>
                  : 'This event is no longer available'}
                </h3>
                <StatusBadge status={b.status} />
              </div>
              {ev && (
                <ul className="event-meta">
                  <li><CalendarDays size={15} />
                    {formatDate(ev.date)}, {formatTime(ev.date)}
                  </li>
                  <li><MapPin size={15} />
                    {ev.location}
                  </li>
                </ul>
              )}
              <p className="booking-numbers">
                {b.status === 'cancelled'
                  ? `${b.cancelledTickets} ${b.cancelledTickets === 1 ? 'ticket' : 'tickets'} cancelled`
                  : <>{b.tickets} {b.tickets === 1 ? 'ticket' : 'tickets'} · <strong>{formatPrice(b.totalPrice)}</strong></>}
              </p>
              <div className="booking-actions">
                <Link to={`/booking/${b._id}`} className="text-link">Booking details</Link>
                <CancelControl booking={b} onDone={reload} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
