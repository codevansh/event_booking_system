import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Loading } from './ui.jsx'

export default function RequireAuth({ admin = false }) {
  const { user, ready } = useAuth()
  const location = useLocation()

  if (!ready) return <Loading label="Checking your session…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location, reason: 'Sign in to continue.' }} />
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />
  return <Outlet />
}
