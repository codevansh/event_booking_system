import { CalendarDays, MapPin, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, formatPrice, formatTime, isPast } from '../lib/format.js'

export default function EventCard({ event }) {
  const ended = isPast(event.date)
  const soldOut = event.availableSeats <= 0
  return (
    <Link to={`/events/${event._id}`} className={`event-card cat-${event.category.toLowerCase()}`}>
      <div className="event-card-top">
        <span className="badge badge-cat">{event.category}</span>
        <span className="event-price">{formatPrice(event.price)}</span>
      </div>
      <h3>{event.title}</h3>
      <ul className="event-meta">
        <li><CalendarDays size={15} />
          {formatDate(event.date)}, {formatTime(event.date)}
        </li>
        <li>
          <MapPin size={15} /> {event.location}
        </li>
        <li>
          <Users size={15} />{' '}
          {ended ? 'Event ended' : soldOut ? 'Sold out' : `${event.availableSeats} seats left`}
        </li>
      </ul>
      <span className="event-card-cta">{ended ? 'View details' : soldOut ? 'View details' : 'Book tickets'}</span>
    </Link>
  )
}
