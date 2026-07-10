import { useTheme } from '../../contexts/ThemeContext'
import { HiSun, HiMoon } from 'react-icons/hi2'

// ── ThemeToggle ───────────────────────────────────────────────────────────────
/**
 * @param {string} className - Extra Tailwind classes for positioning
 */
function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`
        relative inline-flex items-center justify-center
        w-9 h-9 rounded-lg
        text-[var(--color-text-muted)] hover:text-[var(--color-text)]
        bg-transparent hover:bg-[var(--color-surface-raised)]
        border border-transparent hover:border-[var(--color-border)]
        transition-all duration-200 cursor-pointer
        ${className}
      `}
    >
      {isDark ? (
        <HiSun className="w-5 h-5 text-[var(--color-accent)]" />
      ) : (
        <HiMoon className="w-5 h-5" />
      )}
    </button>
  )
}

export default ThemeToggle
