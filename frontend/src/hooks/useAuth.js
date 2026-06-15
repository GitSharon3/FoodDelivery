import { useEffect, useState } from 'react'

const AUTH_STORAGE_KEY = 'nomnum_user'

const getStoredUser = () => {
  try {
    const user = localStorage.getItem(AUTH_STORAGE_KEY)
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

export default function useAuth() {
  const [user, setUser] = useState(getStoredUser)

  useEffect(() => {
    const handleStorageChange = () => setUser(getStoredUser())

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('nomnum-auth-change', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('nomnum-auth-change', handleStorageChange)
    }
  }, [])

  const updateUser = (nextUser) => {
    if (nextUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }

    setUser(nextUser)
    window.dispatchEvent(new Event('nomnum-auth-change'))
  }

  const login = ({ email, name }) => {
    const displayName = name || email.split('@')[0] || 'Food Lover'
    const nextUser = {
      email,
      name: displayName,
      role: 'customer',
      loggedInAt: new Date().toISOString(),
    }

    updateUser(nextUser)
    return nextUser
  }

  const register = ({ email, fullName }) => {
    const nextUser = {
      email,
      name: fullName,
      role: 'customer',
      loggedInAt: new Date().toISOString(),
    }

    updateUser(nextUser)
    return nextUser
  }

  return {
    user,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout: () => updateUser(null),
  }
}
