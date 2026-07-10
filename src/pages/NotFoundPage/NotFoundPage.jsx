import { Link } from 'react-router-dom'
import { ROUTES } from '../../utils/constants'

// ── NotFoundPage ──────────────────────────────────────────────────────────────
function NotFoundPage() {
  return (
    <div className="flex-center flex-col gap-6 min-h-[70vh] text-center px-4">
      <div className="text-8xl font-black text-[var(--color-primary)] opacity-20 select-none">
        404
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Page not found</h1>
        <p className="text-sm text-[var(--color-text-muted)] max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link
        to={ROUTES.HOME}
        className="px-6 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
      >
        Go back home
      </Link>
    </div>
  )
}

export default NotFoundPage
