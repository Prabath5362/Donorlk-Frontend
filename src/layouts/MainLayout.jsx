import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import useNotifications from '../hooks/useNotifications.jsx'

// ── Main Layout ───────────────────────────────────────────────────────────────
// Wraps all authenticated donor/requester routes.
// Renders: Navbar + main content area + Footer + Toast notifications.
function MainLayout() {
  // Global notification listener (new messages, etc.)
  const { notify } = useNotifications()

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* ── Navbar placeholder ── */}
      <header className="sticky top-0 z-[var(--z-sticky)] bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-sm">
        <div className="container flex-between h-16">
          <span className="font-bold text-lg text-[var(--color-primary)]">
            🩸 DonorLK
          </span>
          {/* Navigation links will be added here */}
          <nav className="flex items-center gap-4 text-sm text-[var(--color-text-muted)]">
            <span>Navbar — coming soon</span>
          </nav>
        </div>
      </header>

      {/* ── Page content ── */}
      <main className="flex-1">
        <div className="container py-6">
          <Outlet />
        </div>
      </main>

      {/* ── Footer placeholder ── */}
      <footer className="border-t border-[var(--color-border)] py-4 text-center text-xs text-[var(--color-text-subtle)]">
        © {new Date().getFullYear()} DonorLK. All rights reserved.
      </footer>

      {/* ── Toast notifications ── */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-md)',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#38a169', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#e53e3e', secondary: '#fff' } },
        }}
      />
    </div>
  )
}

export default MainLayout
