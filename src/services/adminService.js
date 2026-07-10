import api from './api'

// ── Admin Service ───────────────────────────────────────────────────────────
// All API calls for admin dashboard operations.

// ── Users ───────────────────────────────────────────────────────────────────

/**
 * Get paginated list of all users.
 * @param {object} params - { page, limit, search, role, status }
 */
export const getAllUsers = (params = {}) =>
  api.get('/admin/users', { params })

/**
 * Get a single user's details.
 * @param {string} userId
 */
export const getUserById = (userId) => api.get(`/admin/users/${userId}`)

/**
 * Update a user's role or status.
 * @param {string} userId
 * @param {object} payload - { role, status }
 */
export const updateUser = (userId, payload) =>
  api.patch(`/admin/users/${userId}`, payload)

/**
 * Suspend or ban a user.
 * @param {string} userId
 * @param {object} payload - { reason, duration }
 */
export const suspendUser = (userId, payload) =>
  api.post(`/admin/users/${userId}/suspend`, payload)

/**
 * Permanently delete a user.
 * @param {string} userId
 */
export const deleteUser = (userId) => api.delete(`/admin/users/${userId}`)

/**
 * Verify / approve a user's account.
 * @param {string} userId
 */
export const verifyUser = (userId) =>
  api.patch(`/admin/users/${userId}/verify`)

// ── Reports ──────────────────────────────────────────────────────────────────

/**
 * Get all reports with optional filters.
 * @param {object} params - { page, limit, status, type }
 */
export const getReports = (params = {}) =>
  api.get('/admin/reports', { params })

/**
 * Get a single report by ID.
 * @param {string} reportId
 */
export const getReportById = (reportId) =>
  api.get(`/admin/reports/${reportId}`)

/**
 * Resolve or dismiss a report.
 * @param {string} reportId
 * @param {object} payload - { action, note }
 */
export const resolveReport = (reportId, payload) =>
  api.patch(`/admin/reports/${reportId}/resolve`, payload)

// ── Dashboard Stats ──────────────────────────────────────────────────────────

/**
 * Get dashboard overview statistics.
 */
export const getDashboardStats = () => api.get('/admin/stats')

/**
 * Get chart data for a given metric over a time range.
 * @param {string} metric - e.g. 'donations', 'registrations'
 * @param {string} range  - e.g. '7d', '30d', '90d'
 */
export const getChartData = (metric, range = '30d') =>
  api.get(`/admin/stats/chart`, { params: { metric, range } })

// ── Settings ─────────────────────────────────────────────────────────────────

/**
 * Get current platform settings.
 */
export const getSettings = () => api.get('/admin/settings')

/**
 * Update platform settings.
 * @param {object} payload
 */
export const updateSettings = (payload) =>
  api.put('/admin/settings', payload)
