import { Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import MainLayout   from './layouts/MainLayout'
import AdminLayout  from './layouts/AdminLayout'
import AuthLayout   from './layouts/AuthLayout'

// Route guard
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'

// Pages
import DonorMessagesPage     from './pages/DonorMessagesPage/DonorMessagesPage'
import RequesterMessagesPage from './pages/RequesterMessagesPage/RequesterMessagesPage'
import AdminManageUsersPage  from './pages/AdminManageUsersPage/AdminManageUsersPage'
import AdminReportsPage      from './pages/AdminReportsPage/AdminReportsPage'
import AdminSettingsPage     from './pages/AdminSettingsPage/AdminSettingsPage'
import NotFoundPage          from './pages/NotFoundPage/NotFoundPage'

import { ROUTES, ROLES } from './utils/constants'

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  return (
    <Routes>

      {/* ── Redirect root ── */}
      <Route path="/" element={<Navigate to={ROUTES.DONOR_MESSAGES} replace />} />

      {/* ── Auth routes (login, register — layout only, pages added later) ── */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN}    element={<div className="text-center py-8 text-[var(--color-text-muted)]">Login page — coming soon</div>} />
        <Route path={ROUTES.REGISTER} element={<div className="text-center py-8 text-[var(--color-text-muted)]">Register page — coming soon</div>} />
      </Route>

      {/* ── Donor / Requester routes ── */}
      <Route
        element={
          <ProtectedRoute allowedRoles={[ROLES.DONOR, ROLES.REQUESTER]}>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.DONOR_MESSAGES}     element={<DonorMessagesPage />} />
        <Route path={ROUTES.REQUESTER_MESSAGES} element={<RequesterMessagesPage />} />
      </Route>

      {/* ── Admin routes ── */}
      <Route
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.ADMIN_USERS}    element={<AdminManageUsersPage />} />
        <Route path={ROUTES.ADMIN_REPORTS}  element={<AdminReportsPage />} />
        <Route path={ROUTES.ADMIN_SETTINGS} element={<AdminSettingsPage />} />
      </Route>

      {/* ── 404 ── */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />

    </Routes>
  )
}

export default App
