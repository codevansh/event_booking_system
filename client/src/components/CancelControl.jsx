import { useState } from 'react'
import { ErrorNote } from './ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function CancelControl({ booking, onDone }) {
  const { authed } = useAuth()
  const [count, setCount] = useState(1)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (booking.status === 'cancelled') return null

  const cancel = async () => {
    const word = count === 1 ? 'ticket' : 'tickets'
    if (!window.confirm(`Cancel ${count} ${word}? This can't be undone.`)) return
    setBusy(true)
    setError('')
    try {
      await authed(`/booking/${booking._id}`,
        {
          method: 'DELETE',
          body: { ticketsToCancel: count }
        })
      setCount(1)
      onDone()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="cancel-control">
      <label>
        Cancel
        <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
          {Array.from({ length: booking.tickets }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n} {n === 1 ? 'ticket' : 'tickets'}</option>
          ))}
        </select>
      </label>
      <button type="button" className="button button-light" onClick={cancel} disabled={busy}>
        {busy ? 'Cancelling…' : 'Cancel tickets'}
      </button>
      <ErrorNote>{error}</ErrorNote>
    </div>
  )
}
