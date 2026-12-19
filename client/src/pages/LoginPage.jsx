import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ErrorNote } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from
  const reason = location.state?.reason
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => { document.title = 'Sign in · Frigga' }, [])
  if (user && !busy) return <Navigate to={from || '/events'} replace />

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(form.email.trim(), form.password)
      navigate(from || '/events', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <section className="auth-page page-width">
      <form className="auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        <p className="auth-sub">Your next great experience is just around the corner.</p>
        {reason && <div className="alert">{reason}</div>}
        <ErrorNote>{error}</ErrorNote>
        <label className="field">Email
          <input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="field">Password
          <input type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button type="submit" className="button button-blue button-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <p className="auth-switch">New to Frigga? <Link to="/register" state={location.state}>Create an account</Link></p>
      </form>
    </section>
  )
}
