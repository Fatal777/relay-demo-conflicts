import React, { useState } from 'react'
import { useAuth, AuthUser } from '../hooks/useAuth'

export function Profile() {
  const { user, loading, logout } = useAuth()
  const [editing, setEditing] = useState(false)

  if (loading) return <div className="animate-pulse">Loading profile...</div>
  if (!user) return <div>Please sign in</div>

  return (
    <div className="profile-container">
      <img src={user.avatarUrl || '/default-avatar.png'} alt={user.name} className="w-16 h-16 rounded-full" />
      <h2>{user.name}</h2>
      <p className="text-muted">{user.email}</p>
      <span className="badge">{user.role}</span>
      <button onClick={logout}>Sign out</button>
    </div>
  )
}
