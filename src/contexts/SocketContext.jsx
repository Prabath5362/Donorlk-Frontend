import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { io } from 'socket.io-client'
import { SOCKET_URL, SOCKET_EVENTS } from '../utils/constants'
import { useAuth } from './AuthContext'

// ── Context ───────────────────────────────────────────────────────────────────
const SocketContext = createContext(null)

// ── Provider ──────────────────────────────────────────────────────────────────
export function SocketProvider({ children }) {
  const { token, isAuthenticated } = useAuth()
  const socketRef  = useRef(null)
  const [connected, setConnected]       = useState(false)
  const [onlineUsers, setOnlineUsers]   = useState([])

  // ── Connect / Disconnect ─────────────────────────────────────────────────
  useEffect(() => {
    if (!isAuthenticated || !token) {
      // Disconnect if no auth
      if (socketRef.current) {
        socketRef.current.disconnect()
        socketRef.current = null
        setConnected(false)
      }
      return
    }

    // Create socket with auth token
    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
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
      console.error('[Socket] Connection error:', err.message)
    })

    socket.on(SOCKET_EVENTS.USER_ONLINE, (userId) => {
      setOnlineUsers((prev) => [...new Set([...prev, userId])])
    })

    socket.on(SOCKET_EVENTS.USER_OFFLINE, (userId) => {
      setOnlineUsers((prev) => prev.filter((id) => id !== userId))
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
      setConnected(false)
    }
  }, [isAuthenticated, token])

  // ── Helpers ───────────────────────────────────────────────────────────────

  /** Join a conversation room. */
  const joinConversation = useCallback((conversationId) => {
    socketRef.current?.emit(SOCKET_EVENTS.JOIN_CONVERSATION, conversationId)
  }, [])

  /** Leave a conversation room. */
  const leaveConversation = useCallback((conversationId) => {
    socketRef.current?.emit(SOCKET_EVENTS.LEAVE_CONVERSATION, conversationId)
  }, [])

  /** Emit a typing-start event. */
  const emitTypingStart = useCallback((conversationId) => {
    socketRef.current?.emit(SOCKET_EVENTS.TYPING_START, { conversationId })
  }, [])

  /** Emit a typing-stop event. */
  const emitTypingStop = useCallback((conversationId) => {
    socketRef.current?.emit(SOCKET_EVENTS.TYPING_STOP, { conversationId })
  }, [])

  /** Register a one-time or persistent socket event listener. */
  const on = useCallback((event, handler) => {
    socketRef.current?.on(event, handler)
  }, [])

  /** Remove a socket event listener. */
  const off = useCallback((event, handler) => {
    socketRef.current?.off(event, handler)
  }, [])

  /** Check if a user is currently online. */
  const isUserOnline = useCallback(
    (userId) => onlineUsers.includes(userId),
    [onlineUsers]
  )

  const value = {
    socket: socketRef.current,
    connected,
    onlineUsers,
    isUserOnline,
    joinConversation,
    leaveConversation,
    emitTypingStart,
    emitTypingStop,
    on,
    off,
  }

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useSocketContext() {
  const ctx = useContext(SocketContext)
  if (!ctx) throw new Error('useSocketContext must be used inside <SocketProvider>')
  return ctx
}

export default SocketContext
