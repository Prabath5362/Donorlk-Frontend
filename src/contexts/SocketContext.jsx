import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { io } from 'socket.io-client'
import { SOCKET_URL, SOCKET_EVENTS } from '../utils/constants'
import { useAuth } from './AuthContext'

// ── Context ───────────────────────────────────────────────────────────────────
const SocketContext = createContext(null)

// ── Provider ──────────────────────────────────────────────────────────────────
export function SocketProvider({ children }) {
  const { token, isAuthenticated } = useAuth()
  const socketRef   = useRef(null)
  const [connected, setConnected]     = useState(false)
  const [onlineUsers, setOnlineUsers] = useState(new Set())

  // ── Lifecycle: create / destroy socket on auth change ─────────────────────
  useEffect(() => {
    // Not authenticated → clean up
    if (!isAuthenticated || !token) {
      if (socketRef.current) {
        socketRef.current.disconnect()
        socketRef.current = null
        setConnected(false)
        setOnlineUsers(new Set())
      }
      return
    }

    // Already connected → skip
    if (socketRef.current?.connected) return

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      setConnected(true)
      console.info('[Socket] Connected:', socket.id)
    })

    socket.on('disconnect', (reason) => {
      setConnected(false)
      console.info('[Socket] Disconnected:', reason)
    })

    socket.on('connect_error', (err) => {
      console.error('[Socket] Error:', err.message)
    })

    // ── Online presence ──
    socket.on(SOCKET_EVENTS.USER_ONLINE, (userId) => {
      setOnlineUsers((prev) => new Set([...prev, userId]))
    })

    socket.on(SOCKET_EVENTS.USER_OFFLINE, (userId) => {
      setOnlineUsers((prev) => {
        const next = new Set(prev)
        next.delete(userId)
        return next
      })
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
      setConnected(false)
      setOnlineUsers(new Set())
    }
  }, [isAuthenticated, token])

  // ── Helpers ───────────────────────────────────────────────────────────────

  /**
   * Emit a socket event with data.
   * @param {string} event
   * @param {any}    data
   */
  const emit = useCallback((event, data) => {
    socketRef.current?.emit(event, data)
  }, [])

  /**
   * Subscribe to a socket event. Returns a cleanup function.
   * @param {string}   event
   * @param {Function} handler
   */
  const on = useCallback((event, handler) => {
    socketRef.current?.on(event, handler)
  }, [])

  /**
   * Unsubscribe from a socket event.
   * @param {string}   event
   * @param {Function} handler
   */
  const off = useCallback((event, handler) => {
    socketRef.current?.off(event, handler)
  }, [])

  /**
   * Join a conversation room.
   * @param {string} conversationId
   */
  const joinRoom = useCallback((conversationId) => {
    socketRef.current?.emit(SOCKET_EVENTS.JOIN_ROOM, { conversationId })
  }, [])

  /**
   * Check whether a user is currently online.
   * @param {string} userId
   * @returns {boolean}
   */
  const isUserOnline = useCallback(
    (userId) => onlineUsers.has(userId),
    [onlineUsers]
  )

  const value = {
    connected,
    onlineUsers,
    isUserOnline,
    emit,
    on,
    off,
    joinRoom,
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useSocketContext() {
  const ctx = useContext(SocketContext)
  if (!ctx) throw new Error('useSocketContext must be used inside <SocketProvider>')
  return ctx
}

export default SocketContext
