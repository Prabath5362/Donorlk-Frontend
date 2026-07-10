import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner'
import { ROUTES } from '../../utils/constants'

// ── ProtectedRoute ────────────────────────────────────────────────────────────
/**
 * @param {string[]} allowedRoles - e.g. ['admin'] or ['donor', 'requester']
 *   If omitted, any authenticated user is allowed.
 */
function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, user, initialized } = useAuth()
  const location = useLocation()

  // Wait for auth state to hydrate from localStorage
  if (!initialized) {
    return <LoadingSpinner fullScreen message="Authenticating…" />
  }

  // Not logged in → redirect to login
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  // Role check (skip if no roles specified)
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to={ROUTES.HOME} replace />
  }

  return children
}

export default ProtectedRoute
