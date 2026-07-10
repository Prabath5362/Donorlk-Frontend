import { useEffect, useCallback, useRef } from 'react'
import { useSocketContext } from '../contexts/SocketContext'
import { SOCKET_EVENTS } from '../utils/constants'

// ── useSocket ─────────────────────────────────────────────────────────────────
/**
 * Manages conversation-level socket interactions:
 * – Auto-joins a room when `conversationId` is set and socket is connected.
 * – Registers stable event handlers via a callbacks ref to avoid stale closures.
 * – Exposes helpers for emitting typing and message events.
 *
 * @param {string|null} conversationId  Active conversation room to join
 * @param {object}      callbacks
 * @param {Function}    callbacks.onNewMessage    (message) => void
 * @param {Function}    callbacks.onTyping        ({ conversationId, userId, userName }) => void
 * @param {Function}    callbacks.onStopTyping    ({ conversationId, userId }) => void
 * @param {Function}    callbacks.onMessageRead   ({ conversationId, messageIds }) => void
 *
 * @returns {{ emitTyping, emitStopTyping, connected }}
 */
function useSocket(conversationId = null, callbacks = {}) {
  const { on, off, emit, connected, joinRoom } = useSocketContext()

  // Keep callbacks in a ref so event handlers never become stale
  const cbRef = useRef(callbacks)
  useEffect(() => { cbRef.current = callbacks })

  // ── Join / re-join room when conversationId or connection changes ──────────
  useEffect(() => {
    if (!connected || !conversationId) return
    joinRoom(conversationId)
  }, [connected, conversationId, joinRoom])

  // ── Register socket event handlers (stable closures via cbRef) ────────────
  useEffect(() => {
    if (!connected) return

    const handleReceiveMessage = (msg) => cbRef.current.onNewMessage?.(msg)
    const handleTyping         = (data) => cbRef.current.onTyping?.(data)
    const handleStopTyping     = (data) => cbRef.current.onStopTyping?.(data)
    const handleMessageRead    = (data) => cbRef.current.onMessageRead?.(data)

    on(SOCKET_EVENTS.RECEIVE_MESSAGE, handleReceiveMessage)
    on(SOCKET_EVENTS.TYPING,          handleTyping)
    on(SOCKET_EVENTS.STOP_TYPING,     handleStopTyping)
    on(SOCKET_EVENTS.MESSAGE_READ,    handleMessageRead)

    return () => {
      off(SOCKET_EVENTS.RECEIVE_MESSAGE, handleReceiveMessage)
      off(SOCKET_EVENTS.TYPING,          handleTyping)
      off(SOCKET_EVENTS.STOP_TYPING,     handleStopTyping)
      off(SOCKET_EVENTS.MESSAGE_READ,    handleMessageRead)
    }
  }, [connected, on, off])

  // ── Emit helpers ──────────────────────────────────────────────────────────

  /** Emit a "typing" event for the active conversation. */
  const emitTyping = useCallback(() => {
    if (conversationId) emit(SOCKET_EVENTS.TYPING, { conversationId })
  }, [conversationId, emit])

  /** Emit a "stop_typing" event for the active conversation. */
  const emitStopTyping = useCallback(() => {
    if (conversationId) emit(SOCKET_EVENTS.STOP_TYPING, { conversationId })
  }, [conversationId, emit])

  /** Emit a "send_message" event (alongside the HTTP API call). */
  const emitSendMessage = useCallback(
    (messageData) => emit(SOCKET_EVENTS.SEND_MESSAGE, messageData),
    [emit]
  )

  return { emitTyping, emitStopTyping, emitSendMessage, connected }
}

export default useSocket
