import { useState, useRef, useEffect, useCallback } from 'react'
import { format, parseISO, isToday, isYesterday, differenceInMinutes } from 'date-fns'
import { HiPaperAirplane, HiArrowLeft, HiCheckBadge } from 'react-icons/hi2'
import MessageBubble from '../MessageBubble/MessageBubble'
import TypingIndicator from '../TypingIndicator/TypingIndicator'
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner'
import { getInitials } from '../../utils/helpers'

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDateSeparator(dateStr) {
  if (!dateStr) return ''
  try {
    const d = parseISO(dateStr)
    if (isToday(d))     return 'Today'
    if (isYesterday(d)) return 'Yesterday'
    return format(d, 'EEEE, dd MMM yyyy')
  } catch { return '' }
}

function isSameDay(a, b) {
  if (!a || !b) return false
  try {
    return format(parseISO(a), 'yyyy-MM-dd') === format(parseISO(b), 'yyyy-MM-dd')
  } catch { return false }
}

/**
 * Annotate each message with grouping metadata.
 * Messages from the same sender within 2 min are "grouped".
 */
function annotateMessages(messages) {
  return messages.map((msg, idx) => {
    const prev = messages[idx - 1]
    const next = messages[idx + 1]

    const sameAsPrev =
      prev &&
      prev.senderId === msg.senderId &&
      !msg._isTemp &&
      differenceInMinutes(
        new Date(msg.createdAt || Date.now()),
        new Date(prev.createdAt || 0)
      ) < 3

    const sameAsNext =
      next &&
      next.senderId === msg.senderId &&
      !next._isTemp &&
      differenceInMinutes(
        new Date(next.createdAt || Date.now()),
        new Date(msg.createdAt || 0)
      ) < 3

    return {
      ...msg,
      _showAvatar:     !sameAsPrev,
      _showTimestamp:  !sameAsNext,
      _showDateSep:    !isSameDay(prev?.createdAt, msg.createdAt),
    }
  })
}

// ── ChatWindow ────────────────────────────────────────────────────────────────
/**
 * Full chat window component: header, message list, typing indicator, input.
 *
 * @param {object[]}  messages        Array of message objects
 * @param {string}    currentUserId   Logged-in user's _id
 * @param {object}    recipient       { _id, name, isVerified }
 * @param {boolean}   isOnline        Whether the recipient is online
 * @param {boolean}   loading         Show loading spinner while fetching
 * @param {string}    typingUser      Name of user currently typing (null = none)
 * @param {function}  onSend          Called with message content string
 * @param {function}  onBack          Mobile back button handler (null = desktop-only)
 * @param {function}  onTypingStart   Emits typing socket event
 * @param {function}  onTypingStop    Emits stop_typing socket event
 */
function ChatWindow({
  messages      = [],
  currentUserId = '',
  recipient     = {},
  isOnline      = false,
  loading       = false,
  typingUser    = null,
  onSend,
  onBack,
  onTypingStart,
  onTypingStop,
}) {
  const [text, setText]           = useState('')
  const bottomRef                  = useRef(null)
  const inputRef                   = useRef(null)
  const isTypingRef                = useRef(false)
  const typingTimerRef             = useRef(null)
  const messagesEndRef             = useRef(null)

  // ── Auto-scroll ───────────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, typingUser])

  // Focus input when conversation opens
  useEffect(() => {
    if (!loading) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [loading])

  // Cleanup typing state on unmount / conversation change
  useEffect(() => {
    return () => {
      clearTimeout(typingTimerRef.current)
      if (isTypingRef.current) {
        isTypingRef.current = false
        onTypingStop?.()
      }
    }
  }, [onTypingStop])

  // ── Typing detection ──────────────────────────────────────────────────────
  const handleInputChange = useCallback((e) => {
    setText(e.target.value)

    if (!isTypingRef.current) {
      isTypingRef.current = true
      onTypingStart?.()
    }

    clearTimeout(typingTimerRef.current)
    typingTimerRef.current = setTimeout(() => {
      if (isTypingRef.current) {
        isTypingRef.current = false
        onTypingStop?.()
      }
    }, 1500)
  }, [onTypingStart, onTypingStop])

  // ── Send ──────────────────────────────────────────────────────────────────
  const handleSubmit = useCallback((e) => {
    e?.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    // Stop typing indicator
    clearTimeout(typingTimerRef.current)
    if (isTypingRef.current) {
      isTypingRef.current = false
      onTypingStop?.()
    }

    onSend?.(trimmed)
    setText('')
    inputRef.current?.focus()
  }, [text, onSend, onTypingStop])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }, [handleSubmit])

  // ── Annotate messages with grouping ───────────────────────────────────────
  const annotated = annotateMessages(messages)

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full bg-[var(--color-bg)] overflow-hidden">

      {/* ── Header ── */}
      <div className="
        shrink-0 flex items-center gap-3 px-4 h-[65px]
        bg-[var(--color-surface)] border-b border-[var(--color-border)]
        shadow-[var(--shadow-sm)]
      ">
        {/* Mobile back button */}
        {onBack && (
          <button
            onClick={onBack}
            className="
              md:hidden flex items-center justify-center w-9 h-9 -ml-1 rounded-lg
              text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)]
              hover:text-[var(--color-text)] transition-colors
            "
            aria-label="Back to conversations"
          >
            <HiArrowLeft className="w-5 h-5" />
          </button>
        )}

        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="
            w-10 h-10 rounded-full flex items-center justify-center
            bg-[var(--color-secondary)] text-white text-sm font-bold select-none
          ">
            {getInitials(recipient.name)}
          </div>
          {isOnline && (
            <span className="
              absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full
              bg-green-500 ring-2 ring-[var(--color-surface)]
            " />
          )}
        </div>

        {/* Name + status */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <p className="text-sm font-semibold text-[var(--color-text)] truncate">
              {recipient.name || 'Chat'}
            </p>
            {recipient.isVerified && (
              <HiCheckBadge className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
            )}
          </div>
          <p className={`text-xs transition-colors ${
            typingUser
              ? 'text-[var(--color-primary)] font-medium'
              : isOnline
              ? 'text-green-500'
              : 'text-[var(--color-text-subtle)]'
          }`}>
            {typingUser ? `${typingUser} is typing…` : isOnline ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>

      {/* ── Message area ── */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 scroll-smooth">
        {loading ? (
          <LoadingSpinner message="Loading messages…" />
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-[var(--color-text-subtle)]">
            <span className="text-5xl select-none">👋</span>
            <p className="text-sm font-medium text-[var(--color-text)]">
              Say hello to {recipient.name || 'your contact'}!
            </p>
            <p className="text-xs text-center max-w-[200px]">
              This is the beginning of your conversation.
            </p>
          </div>
        ) : (
          <>
            {annotated.map((msg, idx) => (
              <div key={msg._id || `msg-${idx}`}>
                {/* Date separator */}
                {msg._showDateSep && msg.createdAt && (
                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                    <span className="text-[10px] font-medium text-[var(--color-text-subtle)] select-none whitespace-nowrap">
                      {formatDateSeparator(msg.createdAt)}
                    </span>
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                  </div>
                )}

                <MessageBubble
                  message={msg}
                  isOwnMessage={msg.senderId === currentUserId}
                  showAvatar={msg._showAvatar}
                  showTimestamp={msg._showTimestamp}
                />
              </div>
            ))}

            {/* Typing indicator */}
            <TypingIndicator
              visible={!!typingUser}
              typingUserName={typingUser}
            />

            {/* Scroll anchor */}
            <div ref={bottomRef} className="h-1" />
          </>
        )}
      </div>

      {/* ── Input bar ── */}
      <form
        onSubmit={handleSubmit}
        className="
          shrink-0 flex items-end gap-2 px-3 sm:px-4 py-3
          bg-[var(--color-surface)] border-t border-[var(--color-border)]
        "
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={text}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder="Type a message… (Enter to send, Shift+Enter for new line)"
          className="
            flex-1 resize-none max-h-32 min-h-[40px]
            bg-[var(--color-surface-raised)]
            border border-[var(--color-border)]
            rounded-2xl px-4 py-2.5
            text-sm text-[var(--color-text)]
            placeholder:text-[var(--color-text-subtle)]
            focus:outline-none focus:border-[var(--color-primary)]
            transition-colors leading-relaxed overflow-y-auto
            disabled:opacity-50 disabled:cursor-not-allowed
          "
          style={{ scrollbarWidth: 'thin' }}
        />

        {/* Send button */}
        <button
          type="submit"
          disabled={!text.trim() || loading}
          aria-label="Send message"
          className="
            shrink-0 w-10 h-10 rounded-full
            bg-[var(--color-primary)] text-white
            flex items-center justify-center
            hover:bg-[var(--color-primary-dark)]
            active:scale-95
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-150 shadow-[var(--shadow-sm)]
          "
        >
          <HiPaperAirplane className="w-4 h-4 -rotate-12" />
        </button>
      </form>
    </div>
  )
}

export default ChatWindow
