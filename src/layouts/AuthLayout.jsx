import { Outlet, Link } from 'react-router-dom'

// ── Auth Layout ───────────────────────────────────────────────────────────────
// Wraps unauthenticated routes: /login, /register, /forgot-password, etc.
// Centered card layout with branding.
function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg)] px-4">
      {/* Brand logo */}
      <div className="mb-8 text-center">
        <Link to="/" className="inline-flex flex-col items-center gap-2">
          <span className="text-4xl">🩸</span>
          <span className="text-2xl font-bold text-[var(--color-primary)]">
            DonorLK
          </span>
          <span className="text-sm text-[var(--color-text-muted)]">
            Connecting donors &amp; requesters across Sri Lanka
          </span>
        </Link>
      </div>

      {/* Auth card */}
      <div className="w-full max-w-md bg-[var(--color-surface)] rounded-xl shadow-[var(--shadow-lg)] border border-[var(--color-border)] p-8">
        <Outlet />
      </div>

      {/* Footer */}
      <p className="mt-6 text-xs text-[var(--color-text-subtle)]">
        © {new Date().getFullYear()} DonorLK. All rights reserved.
      </p>
    </div>
  )
}

export default AuthLayout
