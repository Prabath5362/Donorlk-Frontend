import api from './api'

// ── Message Service ─────────────────────────────────────────────────────────
// All API calls related to conversations and messages.
// These are scaffold stubs — implement request bodies when backend is ready.

/**
 * Fetch all conversations for the authenticated user.
 * @returns {Promise} list of conversation objects
 */
export const getConversations = () => api.get('/messages/conversations')

/**
 * Fetch paginated messages within a conversation.
 * @param {string} conversationId
 * @param {number} page
 * @param {number} limit
 */
export const getMessages = (conversationId, page = 1, limit = 30) =>
  api.get(`/messages/${conversationId}`, { params: { page, limit } })

/**
 * Send a new message in a conversation.
 * @param {string} conversationId
 * @param {object} payload - { content, type }
 */
export const sendMessage = (conversationId, payload) =>
  api.post(`/messages/${conversationId}`, payload)

/**
 * Mark all messages in a conversation as read.
 * @param {string} conversationId
 */
export const markAsRead = (conversationId) =>
  api.patch(`/messages/${conversationId}/read`)

/**
 * Delete a message by ID.
 * @param {string} messageId
 */
export const deleteMessage = (messageId) =>
  api.delete(`/messages/${messageId}`)

/**
 * Start a new conversation with a user.
 * @param {string} recipientId
 */
export const startConversation = (recipientId) =>
  api.post('/messages/conversations', { recipientId })

/**
 * Get total unread message count for the current user.
 */
export const getUnreadCount = () => api.get('/messages/unread/count')
