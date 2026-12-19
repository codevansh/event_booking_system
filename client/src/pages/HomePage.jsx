import { useEffect } from 'react'
import {
  ArrowRight, CalendarDays, Camera, CirclePlay, MapPin, Music2, Sparkles, Ticket,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import { Empty, ErrorNote, Loading } from '../components/ui.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { api } from '../lib/api.js'
import { isPast } from '../lib/format.js'

const themes = [
  { name: 'Live music', note: 'Find your next front-row moment', icon: Music2, tone: 'music', to: '/events?category=Music' },
  { name: 'Ideas & culture', note: 'Meet curious minds in your city', icon: Sparkles, tone: 'ideas', to: '/events?category=Tech' },
  { name: 'Made to celebrate', note: 'Gather around something special', icon: Camera, tone: 'celebrate', to: '/events?category=Party' },
]

export default function HomePage() {
  useEffect(() => { document.title = 'Frigga — Good plans. Great stories.' }, [])
  const { data, loading, error } = useAsync(() => api('/event/find'), [])
  const upcoming = (data?.events ?? []).filter((e) => !isPast(e.date)).slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={15} /> Make room for a good time
            </span>
            <h1>Good plans.<br />
              <span>Great stories.</span>
            </h1>
            <p>Find the moments that bring people together. Your next favourite memory starts with a plan.</p>
            <div className="hero-actions">
              <Link to="/events" className="button button-gold">
                Explore events <ArrowRight size={17} />
              </Link>
              <a href="#discover" className="button button-light">
                <CirclePlay size={17} />
                Discover your next moment</a>
            </div>
            <div className="hero-note">
              <span className="note-mark">
                <Ticket size={17} />
              </span>
              <span>More to look forward to.<br />
                <strong>One lovely plan at a time.</strong>
              </span>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustrated concert venue at golden hour" role="img">
            <div className="art-sun" />
            <div className="art-stage"><span /><span /><span /><span /><span /></div>
            <div className="art-crowd" />
            <div className="art-caption">
              <span className="caption-dot" />
              THE NIGHT IS YOURS
            </div>
            <div className="art-ticket">
              <CalendarDays size={17} />
              <span>Make it<br />
                <strong>a date.</strong>
              </span>
            </div>
          </div>
        </div>
        <div className="hero-bottom page-width">
          <span>FIND YOUR PEOPLE</span>
          <span className="bottom-line" />
          <span>FIND YOUR NEXT THING</span>
        </div>
      </section>

      <section id="discover" className="discover-section page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow eyebrow-ink">A little something for everyone</span>
            <h2>What are you in the mood for?</h2>
          </div>
          <Link to="/events" className="text-link">See all events <ArrowRight size={16} /></Link>
        </div>
        <div className="theme-grid">
          {themes.map(({ name, note, icon: Icon, tone, to }) => (
            <Link to={to} className={`theme-card theme-${tone}`} key={name}>
              <span className="theme-icon">
                <Icon size={21} />
              </span>
              <span className="theme-arrow">
                <ArrowRight size={17} />
              </span>
              <span className="theme-name">{name}</span>
              <span className="theme-note">{note}</span>
            </Link>
          ))}
        </div>

        <div className="section-heading upcoming-heading">
          <div><h2>Coming up soon</h2></div>
          <Link to="/events" className="text-link">Browse the collection <ArrowRight size={16} /></Link>
        </div>
        {loading && <Loading label="Loading events…" />}
        <ErrorNote>{error}</ErrorNote>
        {!loading && !error && upcoming.length === 0 && (
          <Empty title="No upcoming events yet" text="Check back soon, new events are added regularly." />
        )}
        {upcoming.length > 0 && <div className="event-grid">{upcoming.map((e) => <EventCard key={e._id} event={e} />)}</div>}

        <div className="home-callout">
          <span className="callout-icon">
            <MapPin size={20} />
          </span>
          <div>
            <strong>Something good is happening near you.</strong>
            <span>Explore the collection and find your next reason to get out.</span>
          </div>
          <Link to="/events" className="button button-blue">Browse the collection <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
