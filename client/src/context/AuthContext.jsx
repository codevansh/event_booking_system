import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api.js'

const AuthContext = createContext(null)
const KEY = 'frigga_token'

const toUser = (u) => ({ id: u.id ?? u._id, name: u.name, email: u.email, role: u.role })

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(KEY))
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(() => !localStorage.getItem(KEY))

  const logout = useCallback(() => {
    localStorage.removeItem(KEY)
    setToken(null)
    setUser(null)
  }, [])


  useEffect(() => {
    if (!token) { setReady(true); return }
    let alive = true
    api('/user/profile', { token })
      .then((d) => alive && setUser(toUser(d.user)))
      .catch((e) => { if (alive && e.status === 401) logout() })
      .finally(() => alive && setReady(true))
    return () => { alive = false }
  }, [token, logout])

  const login = useCallback(async (email, password) => {
    const d = await api('/auth/login',
      {
        method: 'POST',
        body: { email, password }
      })
    localStorage.setItem(KEY, d.token)
    setUser(toUser(d.user))
    setToken(d.token)
    setReady(true)
    return d.user
  }, [])

  const register = useCallback(async (name, email, password) => {
    await api('/auth/register', {
      method: 'POST',
      body: { name, email, password }
    })
    return login(email, password)
  }, [login])

  const authed = useCallback(
    (path, opts) =>
      api(path, { ...opts, token }).catch((e) => {
        if (e.status === 401) logout()
        throw e
      }),
    [token, logout],
  )

  const value = useMemo(
    () => ({ user, ready, login, register, logout, authed }),
    [user, ready, login, register, logout, authed],
  )
  return <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
