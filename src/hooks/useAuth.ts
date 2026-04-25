import { useState, useEffect, useCallback } from 'react'
import { refreshAccessToken } from '../utils/tokenUtils'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null)

  const refreshSession = useCallback(async () => {
    const newToken = await refreshAccessToken()
    if (newToken) {
      localStorage.setItem('token', newToken)
      const payload = JSON.parse(atob(newToken.split('.')[1]))
      setUser(payload)
      setSessionExpiry(payload.exp)
    }
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]))
      setUser(payload)
      setSessionExpiry(payload.exp)
    }
    setLoading(false)
  }, [])

  return { user, loading, sessionExpiry, refreshSession }
}
