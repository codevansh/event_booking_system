import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ErrorNote } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterPage() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from
  const reason = location.state?.reason
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Create account · Frigga'
  }, [])
  if (user && !busy) return <Navigate to={from || '/events'} replace />

  const submit = async (e) => {
    e.preventDefault()
    if (form.password.length < 8) {
      setError('Use at least 8 characters for your password.');
      return
    }
    setBusy(true)
    setError('')
    try {
      await register(form.name.trim(), form.email.trim(), form.password)
      navigate(from || '/events', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <section className="auth-page page-width">
      <form className="auth-card" onSubmit={submit}>
        <h1>Make plans worth remembering</h1>
        <p className="auth-sub">Create an account to book tickets and keep your plans in one place.</p>
        {reason && <div className="alert">{reason}</div>}
        <ErrorNote>{error}</ErrorNote>
        <label className="field">Full name
          <input type="text" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        <label className="field">Email
          <input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="field">Password
          <input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <small>At least 8 characters.</small>
        </label>
        <button type="submit" className="button button-blue button-full" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
        <p className="auth-switch">Already have an account? <Link to="/login" state={location.state}>Sign in</Link></p>
      </form>
    </section>
  )
}
