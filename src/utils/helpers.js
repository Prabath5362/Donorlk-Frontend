import { format, formatDistanceToNow, isToday, isYesterday, parseISO } from 'date-fns'
import { DATE_FORMAT, DATETIME_FORMAT, TIME_FORMAT } from './constants'

// ── Date & Time Helpers ───────────────────────────────────────────────────────

/**
 * Format an ISO date string into a readable date.
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDate = (date) => {
  if (!date) return ''
  try {
    return format(typeof date === 'string' ? parseISO(date) : date, DATE_FORMAT)
  } catch {
    return ''
  }
}

/**
 * Format an ISO date string into a readable date-time.
 * @param {string|Date} date
 * @returns {string}
 */
export const formatDateTime = (date) => {
  if (!date) return ''
  try {
    return format(typeof date === 'string' ? parseISO(date) : date, DATETIME_FORMAT)
  } catch {
    return ''
  }
}

/**
 * Format a message timestamp smartly:
 * - Today → "hh:mm a"
 * - Yesterday → "Yesterday"
 * - Older → "dd MMM yyyy"
 * @param {string|Date} date
 * @returns {string}
 */
export const formatMessageTime = (date) => {
  if (!date) return ''
  try {
    const parsed = typeof date === 'string' ? parseISO(date) : date
    if (isToday(parsed)) return format(parsed, TIME_FORMAT)
    if (isYesterday(parsed)) return 'Yesterday'
    return format(parsed, DATE_FORMAT)
  } catch {
    return ''
  }
}

/**
 * Return a relative "time ago" string.
 * @param {string|Date} date
 * @returns {string} e.g. "3 minutes ago"
 */
export const timeAgo = (date) => {
  if (!date) return ''
  try {
    return formatDistanceToNow(
      typeof date === 'string' ? parseISO(date) : date,
      { addSuffix: true }
    )
  } catch {
    return ''
  }
}

// ── String Helpers ────────────────────────────────────────────────────────────

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Truncate a string to a max length with ellipsis.
 * @param {string} str
 * @param {number} max
 * @returns {string}
 */
export const truncate = (str, max = 60) => {
  if (!str) return ''
  return str.length <= max ? str : `${str.slice(0, max)}…`
}

/**
 * Get user's initials from a full name.
 * @param {string} name
 * @returns {string} e.g. "John Doe" → "JD"
 */
export const getInitials = (name) => {
  if (!name) return '?'
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

// ── Number Helpers ────────────────────────────────────────────────────────────

/**
 * Format a number with commas.
 * @param {number} num
 * @returns {string}
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0'
  return new Intl.NumberFormat().format(num)
}

/**
 * Format a number to compact notation (1.2k, 3.4M).
 * @param {number} num
 * @returns {string}
 */
export const formatCompact = (num) => {
  if (num === null || num === undefined) return '0'
  return new Intl.NumberFormat('en', { notation: 'compact' }).format(num)
}

// ── Storage Helpers ───────────────────────────────────────────────────────────

/**
 * Safely parse JSON from localStorage.
 * @param {string} key
 * @returns {any}
 */
export const getFromStorage = (key) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch {
    return null
  }
}

/**
 * Safely stringify and save to localStorage.
 * @param {string} key
 * @param {any} value
 */
export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    console.warn(`[Storage] Failed to save "${key}"`)
  }
}

/**
 * Remove a key from localStorage.
 * @param {string} key
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key)
  } catch {
    // silent
  }
}

// ── Misc Helpers ──────────────────────────────────────────────────────────────

/**
 * Generate a simple short UUID for temporary IDs.
 * @returns {string}
 */
export const generateId = () =>
  Math.random().toString(36).substring(2, 10)

/**
 * Debounce a function call.
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Check if a value is empty (null, undefined, empty string, empty array/object).
 * @param {any} value
 * @returns {boolean}
 */
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}
