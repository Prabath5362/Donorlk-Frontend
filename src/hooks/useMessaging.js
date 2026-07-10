import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from './useAuth'
import { useSocketContext } from '../contexts/SocketContext'
import useSocket from './useSocket'
import {
  getConversations,
  getMessages,
  sendMessage,
  markAsRead,
} from '../services/messageService'
import { SOCKET_EVENTS } from '../utils/constants'
import showToast from '../components/ToastNotification/ToastNotification'

// ── useMessaging ──────────────────────────────────────────────────────────────
/**
 * Shared hook that drives both DonorMessagesPage and RequesterMessagesPage.
 *
 * Manages:
 *  – Conversation list (fetch, search, unread badges)
 *  – Active conversation (open, fetch messages, mark read)
 *  – Real-time: receive_message, typing, stop_typing, message_read via useSocket
 *  – Send message with optimistic update
 *  – Mobile panel visibility
 */
export function useMessaging() {
  const { user }        = useAuth()
  const { isUserOnline, emit } = useSocketContext()

  // ── State ─────────────────────────────────────────────────────────────────
  const [conversations,  setConversations]  = useState([])
  const [messages,       setMessages]       = useState([])
  const [activeConvId,   setActiveConvId]   = useState(null)
  const [search,         setSearch]         = useState('')
  const [loadingConvs,   setLoadingConvs]   = useState(false)
  const [loadingMsgs,    setLoadingMsgs]    = useState(false)
  const [typingUser,     setTypingUser]     = useState(null)
  const [showMobileChat, setShowMobileChat] = useState(false)
  const [sendError,      setSendError]      = useState(null)

  // Stable refs so socket handlers never capture stale values
  const activeConvIdRef = useRef(null)
  useEffect(() => { activeConvIdRef.current = activeConvId }, [activeConvId])

  // ── Fetch conversations ───────────────────────────────────────────────────
  useEffect(() => {
    fetchConversations()
  }, [])

  const fetchConversations = useCallback(async () => {
    try {
      setLoadingConvs(true)
      const { data } = await getConversations()
      setConversations(Array.isArray(data) ? data : [])
    } catch (err) {
      showToast.error(err.message || 'Failed to load conversations')
    } finally {
      setLoadingConvs(false)
    }
  }, [])

  // ── Fetch messages when active conversation changes ───────────────────────
  useEffect(() => {
    if (!activeConvId) {
      setMessages([])
      setTypingUser(null)
      return
    }
    fetchMessages(activeConvId)
  }, [activeConvId])

  const fetchMessages = useCallback(async (convId) => {
    try {
      setLoadingMsgs(true)
      setTypingUser(null)
      const { data } = await getMessages(convId)
      setMessages(Array.isArray(data) ? data : [])

      // Mark all as read silently
      markAsRead(convId).catch(() => {})
      setConversations((prev) =>
        prev.map((c) => (c._id === convId ? { ...c, unreadCount: 0 } : c))
      )
    } catch (err) {
      showToast.error(err.message || 'Failed to load messages')
    } finally {
      setLoadingMsgs(false)
    }
  }, [])

  // ── Socket event handlers (stable via ref pattern in useSocket) ───────────
  const handleNewMessage = useCallback((msg) => {
    const currentConvId = activeConvIdRef.current

    // If viewing this conversation → append + mark read
    if (msg.conversationId === currentConvId) {
      setMessages((prev) => {
        if (prev.some((m) => m._id === msg._id)) return prev // dedup
        return [...prev, msg]
      })
      markAsRead(currentConvId).catch(() => {})
    }

    // Always update conversation list (last message + unread badge)
    setConversations((prev) =>
      prev.map((c) => {
        if (c._id !== msg.conversationId) return c
        return {
          ...c,
          lastMessage: msg,
          unreadCount:
            msg.conversationId === currentConvId
              ? 0
              : (c.unreadCount || 0) + 1,
        }
      })
    )
  }, [])

  const handleTyping = useCallback(({ conversationId, userId, userName }) => {
    if (conversationId !== activeConvIdRef.current) return
    if (userId === user?._id) return
    setTypingUser(userName || 'Someone')
  }, [user?._id])

  const handleStopTyping = useCallback(({ conversationId }) => {
    if (conversationId !== activeConvIdRef.current) return
    setTypingUser(null)
  }, [])

  const handleMessageRead = useCallback(({ conversationId, messageIds }) => {
    if (conversationId !== activeConvIdRef.current) return
    setMessages((prev) =>
      prev.map((msg) =>
        messageIds?.includes(msg._id) ? { ...msg, status: 'read' } : msg
      )
    )
  }, [])

  // ── Wire up socket hook ───────────────────────────────────────────────────
  const { emitTyping, emitStopTyping } = useSocket(activeConvId, {
    onNewMessage:  handleNewMessage,
    onTyping:      handleTyping,
    onStopTyping:  handleStopTyping,
    onMessageRead: handleMessageRead,
  })

  // ── Send message (optimistic) ─────────────────────────────────────────────
  const handleSend = useCallback(async (content) => {
    const convId  = activeConvIdRef.current
    if (!content?.trim() || !convId) return
    setSendError(null)

    // Optimistic temp message
    const tempId  = `temp-${Date.now()}`
    const tempMsg = {
      _id:            tempId,
      conversationId: convId,
      senderId:       user?._id,
      senderName:     user?.name,
      content:        content.trim(),
      status:         'sending',
      createdAt:      new Date().toISOString(),
      _isTemp:        true,
    }
    setMessages((prev) => [...prev, tempMsg])

    try {
      const { data: sent } = await sendMessage({
        conversationId: convId,
        content:        content.trim(),
      })

      // Replace temp with real message
      setMessages((prev) => prev.map((m) => (m._id === tempId ? sent : m)))

      // Notify other participants via socket
      emit(SOCKET_EVENTS.SEND_MESSAGE, sent)

      // Update conversation last message
      setConversations((prev) =>
        prev.map((c) => (c._id === convId ? { ...c, lastMessage: sent } : c))
      )
    } catch (err) {
      // Remove temp message, show error
      setMessages((prev) => prev.filter((m) => m._id !== tempId))
      setSendError(err.message || 'Failed to send message')
      showToast.error(err.message || 'Failed to send message')
    }
  }, [user?._id, user?.name, emit])

  // ── Select conversation ───────────────────────────────────────────────────
  const handleSelectConv = useCallback((conv) => {
    if (conv._id === activeConvIdRef.current) return
    setActiveConvId(conv._id)
    setShowMobileChat(true)
    setTypingUser(null)
  }, [])

  const handleBack = useCallback(() => {
    setShowMobileChat(false)
  }, [])

  // ── Derived ───────────────────────────────────────────────────────────────
  const filteredConvs = conversations.filter((c) =>
    !search.trim() ||
    c.otherUser?.name?.toLowerCase().includes(search.toLowerCase())
  )

  const activeConv = conversations.find((c) => c._id === activeConvId) ?? null

  return {
    // Data
    conversations,
    filteredConvs,
    messages,
    activeConvId,
    activeConv,
    typingUser,
    // UI state
    search,
    setSearch,
    loadingConvs,
    loadingMsgs,
    showMobileChat,
    sendError,
    // Actions
    handleSelectConv,
    handleSend,
    handleBack,
    emitTyping,
    emitStopTyping,
    fetchConversations,
    // Auth / socket helpers
    user,
    isUserOnline,
  }
}

export default useMessaging
