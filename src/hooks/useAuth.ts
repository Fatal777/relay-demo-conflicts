import { useState, useEffect } from 'react'

export interface AuthUser {
  id: string
  name: string
  email: string
  avatarUrl?: string
  role: 'admin' | 'member'
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]))
      setUser({ id: payload.sub, name: payload.name, email: payload.email, role: payload.role || 'member' })
    }
    setLoading(false)
  }, [])

  const logout = () => { localStorage.removeItem('token'); setUser(null) }

  return { user, loading, logout }
}
