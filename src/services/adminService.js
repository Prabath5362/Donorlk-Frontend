import api from './api'

// ── Admin Service ─────────────────────────────────────────────────────────────
// All HTTP calls for admin dashboard operations.

// ═══════════════════════════════════════════════════════════════════════════════
// USERS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Get a paginated, filterable list of all users.
 * GET /api/admin/users
 * @param {object} params - { page, limit, search, role, status, sortBy, sortOrder }
 */
export const getAllUsers = (params = {}) =>
  api.get('/admin/users', { params: { limit: 10, page: 1, ...params } })

/**
 * Get a single user's full profile.
 * GET /api/admin/users/:id
 */
export const getUserById = (userId) => api.get(`/admin/users/${userId}`)

/**
 * Update a user's role, status, or any other field.
 * PATCH /api/admin/users/:id
 * @param {object} payload - e.g. { status: 'active' } or { role: 'admin' }
 */
export const updateUser = (userId, payload) =>
  api.patch(`/admin/users/${userId}`, payload)

/**
 * Grant verification badge to a donor.
 * PATCH /api/admin/users/:id/verify
 */
export const verifyUser = (userId) =>
  api.patch(`/admin/users/${userId}/verify`)

/**
 * Ban a user (sets status to 'banned').
 * PATCH /api/admin/users/:id
 */
export const banUser = (userId) =>
  api.patch(`/admin/users/${userId}`, { status: 'banned' })

/**
 * Unban a user (sets status back to 'active').
 * PATCH /api/admin/users/:id
 */
export const unbanUser = (userId) =>
  api.patch(`/admin/users/${userId}`, { status: 'active' })

/**
 * Permanently delete a user and all associated data.
 * DELETE /api/admin/users/:id
 */
export const deleteUser = (userId) => api.delete(`/admin/users/${userId}`)

// ═══════════════════════════════════════════════════════════════════════════════
// REPORTS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Get all reports with optional filters.
 * GET /api/admin/reports
 * @param {object} params - { page, limit, status, type }
 */
export const getReports = (params = {}) =>
  api.get('/admin/reports', { params })

/**
 * Get a single report by ID.
 * GET /api/admin/reports/:id
 */
export const getReportById = (reportId) =>
  api.get(`/admin/reports/${reportId}`)

/**
 * Resolve or dismiss a report.
 * PATCH /api/admin/reports/:id/resolve
 * @param {object} payload - { action: 'resolve'|'dismiss', note? }
 */
export const resolveReport = (reportId, payload) =>
  api.patch(`/admin/reports/${reportId}/resolve`, payload)

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD STATS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Get overview counts for the admin dashboard.
 * GET /api/admin/stats
 * Expected response: { totalUsers, totalDonors, totalRequesters, verifiedUsers, activeUsers, bannedUsers, pendingUsers }
 */
export const getDashboardStats = () => api.get('/admin/stats')

/**
 * Get time-series chart data for a metric.
 * GET /api/admin/stats/chart
 * @param {string} metric - e.g. 'registrations', 'donations'
 * @param {string} range  - e.g. '7d', '30d', '90d'
 */
export const getChartData = (metric, range = '30d') =>
  api.get('/admin/stats/chart', { params: { metric, range } })

// ═══════════════════════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════════════════════

/** GET /api/admin/settings */
export const getSettings = () => api.get('/admin/settings')

/**
 * PUT /api/admin/settings
 * @param {object} payload
 */
export const updateSettings = (payload) =>
  api.put('/admin/settings', payload)
