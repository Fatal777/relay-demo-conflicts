import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) setUser(JSON.parse(atob(token.split('.')[1])))
    setLoading(false)
  }, [])

  return { user, loading }
}
