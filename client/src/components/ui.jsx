import { AlertCircle, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Loading = ({ label = 'Loading…' }) => (
  <div className="state-box" role="status">
    <Loader2 className="spin" size={20} />
    {label}
  </div>
)

export const ErrorNote = ({ children }) =>
  children ?
    <div className="alert alert-error" role="alert">
      <AlertCircle size={17} />
      <span>{children}</span>
    </div>
    : null

export const Empty = ({ title, text, to, action }) => (
  <div className="state-box state-empty">
    <strong>{title}</strong>
    {text && <span>{text}</span>}
    {to && <Link to={to} className="button button-blue">{action}</Link>}
  </div>
)

export function PageHead({ title, text, crumb }) {
  return (
    <>
      <div className="inner-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{crumb || title}</span>
      </div>
      <div className="inner-heading page-head">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </>
  )
}

export const StatusBadge = ({ status }) => <span className={`badge badge-${status}`}>{status}</span>
