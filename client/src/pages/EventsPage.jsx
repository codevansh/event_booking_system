import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import EventCard from '../components/EventCard.jsx'
import { Empty, ErrorNote, Loading, PageHead } from '../components/ui.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { api } from '../lib/api.js'
import { CATEGORIES, isPast } from '../lib/format.js'

export default function EventsPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const sort = params.get('sort') || ''
  const search = params.get('search') || ''
  const [text, setText] = useState(search)

  useEffect(() => { document.title = 'Discover events · Frigga' }, [])
  useEffect(() => { setText(search) }, [search])

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  useEffect(() => {
    if (text === search) return
    const t = setTimeout(() => setParam('search', text.trim()), 350)
    return () => clearTimeout(t)
  }, [text])

  const { data, loading, error } = useAsync(() => {
    const q = new URLSearchParams()
    if (category) q.set('category', category)
    if (search) q.set('search', search)
    if (sort) q.set('sort', sort)
    return api(`/event/find${q.toString() ? `?${q}` : ''}`)
  }, [category, search, sort])

  const events = (data?.events ?? []).filter((e) => !isPast(e.date))

  return (
    <section className="inner-page page-width">
      <PageHead
        title="Find your kind of occasion"
        text="Browse what's coming up. Pick an event, choose how many tickets you need and book in a few taps."
        crumb="Discover" />

      <div className="filters">
        <label className="search-box">
          <Search size={17} />
          <input type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search events by name"
            aria-label="Search events by name" />
        </label>
        <select value={sort} onChange={(e) => setParam('sort', e.target.value)} aria-label="Sort events">
          <option value="">Soonest first</option>
          <option value="date_desc">Latest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      <div className="chips" role="group" aria-label="Filter by category">
        {['', ...CATEGORIES].map((c) => (
          <button key={c || 'all'} type="button" className={`chip${category === c ? ' chip-active' : ''}`} aria-pressed={category === c} onClick={() => setParam('category', c)}>
            {c || 'All events'}
          </button>
        ))}
      </div>

      {loading && <Loading label="Loading events…" />}
      <ErrorNote>{error}</ErrorNote>
      {!loading && !error && events.length === 0 && (
        <Empty title="No events match that" text="Try a different category or clear your search." />
      )}
      {events.length > 0 && <div className="event-grid">{events.map((e) => <EventCard key={e._id} event={e} />)}</div>}
    </section>
  )
}
