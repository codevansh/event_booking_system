import { useEffect, useState } from 'react'
import { CalendarDays, CheckCircle2, MapPin, Minus, Plus, Users } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ErrorNote, Loading } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { api } from '../lib/api.js'
import { formatDate, formatPrice, formatTime, isPast } from '../lib/format.js'

const MAX_PER_BOOKING = 10

function BookingPanel({ event }) {
  const { user, authed } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [seatsLeft, setSeatsLeft] = useState(event.availableSeats)
  const [qty, setQty] = useState(1)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [booking, setBooking] = useState(null)

  const ended = isPast(event.date)
  const soldOut = seatsLeft <= 0
  const maxQty = Math.max(1, Math.min(MAX_PER_BOOKING, seatsLeft))
  const total = event.price * qty

  const goToLogin = () =>
    navigate('/login', { state: { from: location, reason: 'Sign in or create an account to book tickets.' } })

  const book = async () => {
    setBusy(true)
    setError('')
    try {
      const d = await authed('/booking', {
        method: 'POST',
        body: {
          bookedFor: event._id,
          tickets: qty
        }
      })
      setBooking(d.booking)
      setSeatsLeft(d.availableSeats)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  if (booking) {
    return (
      <aside className="booking-panel booking-done">
        <CheckCircle2 size={34} />
        <h2>You're going!</h2>
        <p>
          {booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'} for {formatDate(event.date)}.
          Total paid: <strong>{formatPrice(booking.totalPrice)}</strong>.
        </p>
        <Link to={`/booking/${booking._id}`} className="button button-blue">View your booking</Link>
        <Link to="/events" className="text-link">Keep exploring</Link>
      </aside>
    )
  }

  return (
    <aside className="booking-panel" aria-label="Book tickets">
      <h2>Book tickets</h2>

      <div className="field-label">Choose your date</div>
      <div className="date-options">
        <button type="button" className="date-option date-option-active" aria-pressed="true" disabled={ended}>
          <span className="date-day">{formatDate(event.date, { day: 'numeric' })}</span>
          <span className="date-rest">
            <strong>
              {formatDate(event.date, {
                month: 'short',
                year: 'numeric'
              })}
            </strong>
            <span>{formatDate(event.date, {
              weekday: 'long'
            })} · {formatTime(event.date)}
            </span>
          </span>
        </button>
      </div>

      {ended ? (
        <div className="alert">This event has already taken place.</div>
      ) : soldOut ? (
        <div className="alert">Sold out. All seats for this date are booked.</div>
      ) : (
        <>
          <div className="field-label">Tickets</div>
          <div className="stepper">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Fewer tickets">
              <Minus size={16} />
            </button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(maxQty, q + 1))} disabled={qty >= maxQty} aria-label="More tickets">
              <Plus size={16} />
            </button>
            <span className="stepper-note">{seatsLeft} left</span>
          </div>

          <dl className="summary">
            <div>
              <dt>{qty} x {formatPrice(event.price)}</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <ErrorNote>{error}</ErrorNote>
          {user ? (
            <button type="button" className="button button-blue button-full" onClick={book} disabled={busy}>
              {busy ? 'Booking…' : 'Confirm booking'}
            </button>
          ) : (
            <>
              <button type="button" className="button button-gold button-full" onClick={goToLogin}>Sign in to book</button>
              <p className="panel-note">New here? You can create an account in a minute. We'll bring you back to this event.</p>
            </>
          )}
        </>
      )}
    </aside>
  )
}

export default function EventDetailPage() {
  const { id } = useParams()
  const { data, loading, error } = useAsync(() => api(`/event/find/${id}`), [id])
  const event = data?.event ?? data?.events

  useEffect(() => { document.title = event ? `${event.title} · Frigga` : 'Event · Frigga' }, [event])

  return (
    <section className="inner-page page-width">
      <div className="inner-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/events">Discover</Link>
        <span>/</span>
        <span>{event?.title || 'Event'}</span>
      </div>
      {loading && <Loading label="Loading event…" />}
      {error && (
        <div className="detail-error">
          <ErrorNote>{error}</ErrorNote>
          <Link to="/events" className="button button-blue">Back to events</Link>
        </div>
      )}
      {event && (
        <div className="detail-grid">
          <div className="detail-main">
            <span className="badge badge-cat">{event.category}</span>
            <h1>{event.title}</h1>
            <ul className="detail-facts">
              <li><CalendarDays size={18} />
                {formatDate(event.date, {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })} at {formatTime(event.date)}</li>
              <li><MapPin size={18} /> {event.location}</li>
              <li><Users size={18} /> {event.totalSeats} seats in total</li>
            </ul>
            <h2>About this event</h2>
            <p className="detail-desc">{event.description}</p>
          </div>
          <BookingPanel key={event._id} event={event} />
        </div>
      )}
    </section>
  )
}
