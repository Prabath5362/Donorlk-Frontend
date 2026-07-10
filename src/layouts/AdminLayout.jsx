import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ROUTES } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

// ── Admin Layout ──────────────────────────────────────────────────────────────
// Wraps all /admin/* routes.
// Renders: Sidebar + top bar + scrollable content area.
function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  const navItems = [
    { to: ROUTES.ADMIN_USERS,    label: 'Manage Users',   icon: '👥' },
    { to: ROUTES.ADMIN_REPORTS,  label: 'Reports',        icon: '📋' },
    { to: ROUTES.ADMIN_SETTINGS, label: 'Settings',       icon: '⚙️'  },
  ]

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 bg-[var(--color-surface)] border-r border-[var(--color-border)] flex flex-col">
        {/* Logo */}
        <div className="h-16 flex-center border-b border-[var(--color-border)]">
          <span className="font-bold text-lg text-[var(--color-primary)]">
            🩸 DonorLK Admin
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)]'
                }`
              }
            >
              <span>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User info + logout */}
        <div className="p-4 border-t border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-subtle)] mb-2">
            Logged in as
          </p>
          <p className="text-sm font-medium text-[var(--color-text)] truncate mb-3">
            {user?.name || 'Admin'}
          </p>
          <button
            onClick={handleLogout}
            className="w-full text-sm text-[var(--color-danger)] hover:underline text-left"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex-between px-6">
          <h1 className="text-base font-semibold text-[var(--color-text)]">
            Admin Dashboard
          </h1>
          <span className="text-sm text-[var(--color-text-muted)]">
            {new Date().toLocaleDateString('en-LK', { dateStyle: 'full' })}
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>

      {/* ── Toast notifications ── */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
          },
        }}
      />
    </div>
  )
}

export default AdminLayout
