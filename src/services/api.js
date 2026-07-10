import axios from 'axios'

// ── Axios Instance ──────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── Request Interceptor — attach JWT token ──────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response Interceptor — global error handling ────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error

    if (!response) {
      // Network / CORS error
      console.error('[API] Network error — server may be unreachable')
      return Promise.reject(new Error('Network error. Please check your connection.'))
    }

    const { status, data } = response

    switch (status) {
      case 400:
        return Promise.reject(new Error(data?.message || 'Bad request.'))
      case 401:
        // Token expired → clear auth and redirect to login
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
        return Promise.reject(new Error(data?.message || 'Session expired. Please log in again.'))
      case 403:
        return Promise.reject(new Error(data?.message || 'You do not have permission to perform this action.'))
      case 404:
        return Promise.reject(new Error(data?.message || 'Resource not found.'))
      case 422:
        return Promise.reject(new Error(data?.message || 'Validation error.'))
      case 429:
        return Promise.reject(new Error('Too many requests. Please slow down.'))
      case 500:
      default:
        return Promise.reject(new Error(data?.message || 'Server error. Please try again later.'))
    }
  }
)

export default api
