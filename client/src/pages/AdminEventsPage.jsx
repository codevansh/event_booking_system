import { useEffect, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { ErrorNote, Loading, PageHead } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { api } from '../lib/api.js'
import { CATEGORIES, formatDate, formatPrice, formatTime, isPast, toInputDateTime } from '../lib/format.js'

const blank = { title: '', description: '', category: CATEGORIES[0], location: '', date: '', price: '', totalSeats: '' }

export default function AdminEventsPage() {
  const { authed } = useAuth()
  const { data, loading, error, reload } = useAsync(() => api('/event/find?sort=date_desc'), [])
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => { document.title = 'Manage events · Frigga admin' }, [])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const reset = () => { setForm(blank); setEditing(null); setFormError('') }

  const startEdit = (ev) => {
    setEditing(ev)
    setNotice('')
    setForm({
      title: ev.title, description: ev.description, category: ev.category, location: ev.location,
      date: toInputDateTime(ev.date), price: String(ev.price), totalSeats: String(ev.totalSeats),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setFormError('')
    setNotice('')
    try {
      const body = {
        title: form.title.trim(), description: form.description.trim(), category: form.category,
        location: form.location.trim(), price: Number(form.price), totalSeats: Number(form.totalSeats),
      }
      if (!editing || form.date !== toInputDateTime(editing.date)) body.date = new Date(form.date).toISOString()
      if (editing) await authed(`/event/update/${editing._id}`, {
        method: 'PUT',
        body
      })
      else await authed('/event/create', {
        method: 'POST',
        body
      })
      setNotice(editing ? 'Event updated.' : 'Event created.')
      reset()
      reload()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (ev) => {
    if (!window.confirm(`Delete “${ev.title}”? Existing bookings for it will lose their event details.`)) return
    try {
      await authed(`/event/delete/${ev._id}`, { method: 'DELETE' })
      if (editing?._id === ev._id) reset()
      reload()
    } catch (err) {
      setFormError(err.message)
    }
  }

  const events = data?.events ?? []

  return (
    <section className="inner-page page-width">
      <PageHead title="Events you manage" text="Create and keep track of the events in your collection." crumb="Events" />

      <form className="admin-form" onSubmit={submit}>
        <h2>{editing
          ? `Edit “${editing.title}”`
          : 'Create an event'}
        </h2>

        <ErrorNote>{formError}</ErrorNote>
        {notice &&
          <div className="alert alert-ok" role="status">
            {notice}
          </div>
        }
        <div className="form-grid">
          <label className="field">Title
            <input required value={form.title} onChange={set('title')} />
          </label>
          <label className="field">Category
            <select value={form.category} onChange={set('category')}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label className="field">Location
            <input required value={form.location} onChange={set('location')} />
          </label>

          <label className="field">Date and time
            <input type="datetime-local" required value={form.date} onChange={set('date')} />
          </label>

          <label className="field">Ticket price
            <input type="number" min="0" step="1" required value={form.price} onChange={set('price')} />
          </label>

          <label className="field">Total seats
            <input type="number" min="1" step="1" required value={form.totalSeats} onChange={set('totalSeats')} />
          </label>

          <label className="field field-wide">Description
            <textarea rows="3" required value={form.description} onChange={set('description')} />
          </label>
        </div>
        <div className="form-actions">
          <button type="submit" className="button button-blue" disabled={busy}>
            {busy ? 'Saving…' : editing ? 'Save changes' : 'Create event'}
          </button>
          {editing &&
            <button type="button" className="button button-light" onClick={reset}>Cancel editing</button>
          }
        </div>
      </form>

      {loading && <Loading />}
      <ErrorNote>{error}</ErrorNote>
      {events.length > 0 && (
        <div className="table-wrap">
          <table className="table">

            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Price</th>
                <th>Seats left</th>
                <th /></tr>
            </thead>

            <tbody>
              {events.map((ev) => (
                <tr key={ev._id}>
                  <td>{ev.title}
                    <small>{ev.category} · {ev.location}</small>
                  </td>
                  <td>{formatDate(ev.date, { day: 'numeric', month: 'short', year: 'numeric' })}
                    <small>{isPast(ev.date) ? 'Ended' : formatTime(ev.date)}</small>
                  </td>
                  <td>{formatPrice(ev.price)}</td>
                  <td>{ev.availableSeats} / {ev.totalSeats}</td>
                  <td className="row-actions">
                    <button type="button" className="icon-btn" onClick={() => startEdit(ev)} aria-label={`Edit ${ev.title}`}>
                      <Pencil size={16} />
                    </button>
                    <button type="button" className="icon-btn icon-danger" onClick={() => remove(ev)} aria-label={`Delete ${ev.title}`}>
                      <Trash2 size={16} />
                    </button>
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
