import React from 'react'
import { useAuth } from '../hooks/useAuth'

export function Profile() {
  const { user, loading } = useAuth()
  if (loading) return <div>Loading...</div>
  if (!user) return <div>Not logged in</div>
  return <div>Welcome, {(user as any).name}</div>
}
