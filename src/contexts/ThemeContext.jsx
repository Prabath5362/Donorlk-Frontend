import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS } from '../utils/constants'

// ── Context ───────────────────────────────────────────────────────────────────
const ThemeContext = createContext(null)

const THEMES = { LIGHT: 'light', DARK: 'dark' }

// ── Provider ──────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // 1. Prefer saved preference
    const saved = localStorage.getItem(STORAGE_KEYS.THEME)
    if (saved === THEMES.LIGHT || saved === THEMES.DARK) return saved
    // 2. Fall back to OS preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? THEMES.DARK
      : THEMES.LIGHT
  })

  // Apply / remove the "dark" class on <html> whenever theme changes
  useEffect(() => {
    const root = document.documentElement
    if (theme === THEMES.DARK) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme)
  }, [theme])

  const toggleTheme = () =>
    setTheme((prev) => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK))

  const isDark  = theme === THEMES.DARK
  const isLight = theme === THEMES.LIGHT

  const value = { theme, isDark, isLight, toggleTheme, setTheme, THEMES }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

export default ThemeContext
