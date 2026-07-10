import api from './api'

// ── Message Service ───────────────────────────────────────────────────────────
// All HTTP calls for the real-time messaging module.

/**
 * Fetch all conversations for the current user.
 * GET /api/conversations
 */
export const getConversations = () => api.get('/conversations')

/**
 * Fetch paginated messages for a conversation.
 * GET /api/messages/:conversationId
 * @param {string} conversationId
 */
export const getMessages = (conversationId) =>
  api.get(`/messages/${conversationId}`)

/**
 * Send a new message.
 * POST /api/messages
 * @param {{ conversationId: string, content: string }} payload
 */
export const sendMessage = (payload) => api.post('/messages', payload)

/**
 * Mark all messages in a conversation as read.
 * PUT /api/messages/read
 * @param {string} conversationId
 */
export const markAsRead = (conversationId) =>
  api.put('/messages/read', { conversationId })

/**
 * Start a new conversation with a user.
 * POST /api/conversations
 * @param {string} recipientId
 */
export const startConversation = (recipientId) =>
  api.post('/conversations', { recipientId })

/**
 * Get total unread message count for the current user.
 * GET /api/messages/unread/count
 */
export const getUnreadCount = () => api.get('/messages/unread/count')
