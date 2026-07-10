// ── App-Wide Constants ───────────────────────────────────────────────────────

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'DonorLK'
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

// ── Roles ────────────────────────────────────────────────────────────────────
export const ROLES = {
  ADMIN:     'admin',
  DONOR:     'donor',
  REQUESTER: 'requester',
}

// ── User Status ──────────────────────────────────────────────────────────────
export const USER_STATUS = {
  ACTIVE:    'active',
  SUSPENDED: 'suspended',
  BANNED:    'banned',
  PENDING:   'pending',
}

// ── Report Status ─────────────────────────────────────────────────────────────
export const REPORT_STATUS = {
  OPEN:     'open',
  RESOLVED: 'resolved',
  DISMISSED:'dismissed',
}

// ── Blood Groups ─────────────────────────────────────────────────────────────
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

// ── Pagination Defaults ──────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 10
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

// ── Date Formats ─────────────────────────────────────────────────────────────
export const DATE_FORMAT       = 'dd MMM yyyy'
export const DATETIME_FORMAT   = 'dd MMM yyyy, hh:mm a'
export const TIME_FORMAT       = 'hh:mm a'

// ── Local Storage Keys ───────────────────────────────────────────────────────
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER:  'user',
  THEME: 'theme',
}

// ── Toast Durations (ms) ─────────────────────────────────────────────────────
export const TOAST_DURATION = {
  SHORT:  2000,
  NORMAL: 4000,
  LONG:   6000,
}

// ── Socket Events ─────────────────────────────────────────────────────────────
export const SOCKET_EVENTS = {
  // Client → Server
  JOIN_CONVERSATION:   'join_conversation',
  LEAVE_CONVERSATION:  'leave_conversation',
  SEND_MESSAGE:        'send_message',
  TYPING_START:        'typing_start',
  TYPING_STOP:         'typing_stop',

  // Server → Client
  NEW_MESSAGE:         'new_message',
  MESSAGE_DELIVERED:   'message_delivered',
  MESSAGE_READ:        'message_read',
  USER_TYPING:         'user_typing',
  USER_STOPPED_TYPING: 'user_stopped_typing',
  USER_ONLINE:         'user_online',
  USER_OFFLINE:        'user_offline',
}

// ── Chart Colors ─────────────────────────────────────────────────────────────
export const CHART_COLORS = {
  primary:   '#e53e3e',
  secondary: '#3182ce',
  accent:    '#d69e2e',
  success:   '#38a169',
  warning:   '#dd6b20',
  info:      '#805ad5',
  muted:     '#a0aec0',
}

// ── Navigation Routes ─────────────────────────────────────────────────────────
export const ROUTES = {
  HOME:                 '/',
  LOGIN:                '/login',
  REGISTER:             '/register',
  DONOR_MESSAGES:       '/messages/donor',
  REQUESTER_MESSAGES:   '/messages/requester',
  ADMIN_USERS:          '/admin/users',
  ADMIN_REPORTS:        '/admin/reports',
  ADMIN_SETTINGS:       '/admin/settings',
  NOT_FOUND:            '*',
}
