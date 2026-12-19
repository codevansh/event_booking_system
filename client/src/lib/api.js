const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

export async function api(path, { method = 'GET', body, token } = {}) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Can’t reach the server. Make sure the backend is running.')
  }

  let data = {}
  try { data = await res.json() } catch { /* non-JSON response */ }

  if (!res.ok || data.success === false) {
    const err = new Error(data.msg || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}
