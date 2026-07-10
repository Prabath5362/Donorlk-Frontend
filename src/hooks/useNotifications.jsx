import { useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { useSocketContext } from '../contexts/SocketContext'
import { SOCKET_EVENTS, TOAST_DURATION } from '../utils/constants'
import { truncate } from '../utils/helpers'

// ── useNotifications ──────────────────────────────────────────────────────────
/**
 * Subscribes to global socket events that should trigger toast notifications.
 * Mount this once at the layout level (e.g. MainLayout) when the user is logged in.
 *
 * @param {object} options
 * @param {string|null} options.activeConversationId - Suppress new-message toasts
 *   for the conversation the user is currently viewing.
 */
function useNotifications({ activeConversationId = null } = {}) {
  const { on, off, connected } = useSocketContext()

  const handleNewMessage = useCallback(
    (message) => {
      // Don't notify if the user is already in that conversation
      if (message.conversationId === activeConversationId) return

      toast(
        (t) => (
          <div className="flex items-start gap-3">
            <span className="text-2xl">💬</span>
            <div>
              <p className="font-semibold text-sm">
                {message.senderName || 'New message'}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {truncate(message.content, 60)}
              </p>
            </div>
          </div>
        ),
        {
          duration: TOAST_DURATION.NORMAL,
          id: `msg-${message._id}`,
        }
      )
    },
    [activeConversationId]
  )

  useEffect(() => {
    if (!connected) return
    on(SOCKET_EVENTS.NEW_MESSAGE, handleNewMessage)
    return () => off(SOCKET_EVENTS.NEW_MESSAGE, handleNewMessage)
  }, [connected, handleNewMessage, on, off])

  // ── Convenience notification helpers ──────────────────────────────────────
  const notify = {
    success: (msg) => toast.success(msg, { duration: TOAST_DURATION.NORMAL }),
    error:   (msg) => toast.error(msg,   { duration: TOAST_DURATION.LONG }),
    info:    (msg) => toast(msg,          { duration: TOAST_DURATION.NORMAL }),
    loading: (msg) => toast.loading(msg),
    dismiss: (id)  => toast.dismiss(id),
  }

  return { notify }
}

export default useNotifications
