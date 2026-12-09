import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AUTH_CHANGE_EVENT, authApi, hasAuthToken, profileApi } from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const requestVersion = useRef(0)

  const refreshUser = useCallback(async (authenticatedUser) => {
    const currentRequest = ++requestVersion.current

    if (authenticatedUser) {
      setUser(authenticatedUser)
      setError(null)
      setIsLoading(false)
      return authenticatedUser
    }

    if (!hasAuthToken()) {
      setUser(null)
      setError(null)
      setIsLoading(false)
      return null
    }

    setIsLoading(true)
    setError(null)

    try {
      const currentUser = await profileApi.getCurrent()
      if (currentRequest !== requestVersion.current) return null
      setUser(currentUser)
      return currentUser
    } catch (requestError) {
      if (currentRequest !== requestVersion.current) return null

      setUser(null)
      if (requestError.response?.status === 401) {
        authApi.logout()
      } else {
        setError(requestError)
      }
      return null
    } finally {
      if (currentRequest === requestVersion.current) {
        setIsLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    function handleAuthChange(event) {
      void refreshUser(event.detail?.user)
    }

    function handleStorageChange() {
      void refreshUser()
    }

    void refreshUser()
    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChange)
    window.addEventListener('storage', handleStorageChange)

    return () => {
      requestVersion.current += 1
      window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChange)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [refreshUser])

  const value = useMemo(
    () => ({ user, isLoading, error, refreshUser }),
    [user, isLoading, error, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }
  return auth
}
