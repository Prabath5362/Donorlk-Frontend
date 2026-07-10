import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { STORAGE_KEYS } from '../utils/constants'
import { getFromStorage, saveToStorage, removeFromStorage } from '../utils/helpers'

// ── Context ───────────────────────────────────────────────────────────────────
const AuthContext = createContext(null)

// ── Provider ──────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser]         = useState(() => getFromStorage(STORAGE_KEYS.USER))
  const [token, setToken]       = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN))
  const [loading, setLoading]   = useState(false)
  const [initialized, setInitialized] = useState(false)

  // On mount — rehydrate auth state from storage
  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN)
    const storedUser  = getFromStorage(STORAGE_KEYS.USER)

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(storedUser)
    }
    setInitialized(true)
  }, [])

  /**
   * Call this after a successful login API response.
   * @param {{ token: string, user: object }} data
   */
  const login = useCallback(({ token: newToken, user: newUser }) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, newToken)
    saveToStorage(STORAGE_KEYS.USER, newUser)
    setToken(newToken)
    setUser(newUser)
  }, [])

  /**
   * Clear all auth state and storage.
   */
  const logout = useCallback(() => {
    removeFromStorage(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    setToken(null)
    setUser(null)
  }, [])

  /**
   * Update the stored user object (e.g. after profile edit).
   * @param {object} updates
   */
  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates }
      saveToStorage(STORAGE_KEYS.USER, updated)
      return updated
    })
  }, [])

  const isAuthenticated = Boolean(token && user)
  const isAdmin         = user?.role === 'admin'
  const isDonor         = user?.role === 'donor'
  const isRequester     = user?.role === 'requester'

  const value = {
    user,
    token,
    loading,
    setLoading,
    initialized,
    isAuthenticated,
    isAdmin,
    isDonor,
    isRequester,
    login,
    logout,
    updateUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

export default AuthContext
