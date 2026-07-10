import { useEffect, useCallback, useRef } from 'react'
import { useSocketContext } from '../contexts/SocketContext'
import { SOCKET_EVENTS } from '../utils/constants'

// ── useSocket ─────────────────────────────────────────────────────────────────
/**
 * Thin wrapper around SocketContext to subscribe to socket events
 * and automatically unsubscribe on cleanup.
 *
 * @param {string|null} conversationId  - If provided, auto-joins this room on mount.
 * @param {object}      eventHandlers   - Map of { [SOCKET_EVENT]: handlerFn }
 *
 * @example
 * useSocket('abc123', {
 *   [SOCKET_EVENTS.NEW_MESSAGE]: (msg) => setMessages(p => [...p, msg]),
 *   [SOCKET_EVENTS.USER_TYPING]: ({ userId }) => setTyping(userId),
 * })
 */
function useSocket(conversationId = null, eventHandlers = {}) {
  const { on, off, joinConversation, leaveConversation, emitTypingStart, emitTypingStop, connected } =
    useSocketContext()

  // Keep event handlers in a ref so effects don't re-run on re-renders
  const handlersRef = useRef(eventHandlers)
  useEffect(() => { handlersRef.current = eventHandlers }, [eventHandlers])

  // Join / leave conversation room
  useEffect(() => {
    if (!connected || !conversationId) return
    joinConversation(conversationId)
    return () => leaveConversation(conversationId)
  }, [connected, conversationId, joinConversation, leaveConversation])

  // Register / unregister event handlers
  useEffect(() => {
    if (!connected) return
    const entries = Object.entries(handlersRef.current)
    entries.forEach(([event, handler]) => on(event, handler))
    return () => entries.forEach(([event, handler]) => off(event, handler))
  }, [connected, on, off])

  // Typing helpers scoped to the current conversation
  const startTyping = useCallback(() => {
    if (conversationId) emitTypingStart(conversationId)
  }, [conversationId, emitTypingStart])

  const stopTyping = useCallback(() => {
    if (conversationId) emitTypingStop(conversationId)
  }, [conversationId, emitTypingStop])

  return { connected, startTyping, stopTyping, SOCKET_EVENTS }
}

export default useSocket
