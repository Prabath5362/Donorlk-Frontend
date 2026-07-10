// ToastNotification is handled globally via react-hot-toast's <Toaster>
// (configured in MainLayout and AdminLayout).
// This file exports a convenience `toast` wrapper for direct use in components.

import toast from 'react-hot-toast'
import { TOAST_DURATION } from '../../utils/constants'

// ── Toast helpers ─────────────────────────────────────────────────────────────
export const showToast = {
  success: (message, opts = {}) =>
    toast.success(message, { duration: TOAST_DURATION.NORMAL, ...opts }),

  error: (message, opts = {}) =>
    toast.error(message, { duration: TOAST_DURATION.LONG, ...opts }),

  info: (message, opts = {}) =>
    toast(message, { icon: 'ℹ️', duration: TOAST_DURATION.NORMAL, ...opts }),

  warning: (message, opts = {}) =>
    toast(message, { icon: '⚠️', duration: TOAST_DURATION.NORMAL, ...opts }),

  loading: (message, opts = {}) =>
    toast.loading(message, opts),

  dismiss: (id) => toast.dismiss(id),

  promise: (promise, messages) =>
    toast.promise(promise, {
      loading: messages.loading ?? 'Processing…',
      success: messages.success ?? 'Done!',
      error:   messages.error   ?? 'Something went wrong.',
    }),
}

export default showToast
