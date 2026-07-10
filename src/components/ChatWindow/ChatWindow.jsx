import { useRef, useEffect, useState } from 'react'
import { HiPaperAirplane, HiXMark } from 'react-icons/hi2'
import MessageBubble from '../MessageBubble/MessageBubble'
import TypingIndicator from '../TypingIndicator/TypingIndicator'
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner'

// ── ChatWindow ────────────────────────────────────────────────────────────────
/**
 * @param {object[]} messages       - Array of message objects
 * @param {string}   currentUserId  - ID of the logged-in user (for bubble alignment)
 * @param {boolean}  loading        - Show loading spinner
 * @param {boolean}  typingVisible  - Show typing indicator
 * @param {string}   typingUserName - Name shown in typing indicator
 * @param {function} onSend         - Called with message string on send
 * @param {object}   recipient      - { name } for the header
 * @param {function} onClose        - Optional close/back handler
 */
function ChatWindow({
  messages        = [],
  currentUserId   = '',
  loading         = false,
  typingVisible   = false,
  typingUserName  = '',
  onSend,
  recipient       = {},
  onClose,
}) {
  const bottomRef     = useRef(null)
  const inputRef      = useRef(null)
  const [text, setText] = useState('')

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typingVisible])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onSend?.(trimmed)
    setText('')
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-md)]">
      {/* ── Header ── */}
      <div className="flex-between px-4 py-3 bg-[var(--color-surface)] border-b border-[var(--color-border)] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[var(--color-secondary)] text-white flex-center text-sm font-bold">
            {recipient.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--color-text)]">
              {recipient.name || 'Chat'}
            </p>
            {typingVisible ? (
              <p className="text-xs text-[var(--color-secondary)]">typing…</p>
            ) : (
              <p className="text-xs text-green-500">Online</p>
            )}
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5 bg-[var(--color-bg)]">
        {loading ? (
          <LoadingSpinner message="Loading messages…" />
        ) : messages.length === 0 ? (
          <div className="flex-center flex-col gap-2 h-full text-[var(--color-text-subtle)]">
            <span className="text-4xl">👋</span>
            <p className="text-sm">Say hello to start the conversation!</p>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => {
              const prevMsg = messages[idx - 1]
              const showAvatar =
                !prevMsg || prevMsg.senderId !== msg.senderId
              return (
                <MessageBubble
                  key={msg._id ?? idx}
                  message={msg}
                  isOwnMessage={msg.senderId === currentUserId}
                  showAvatar={showAvatar}
                />
              )
            })}
            <TypingIndicator visible={typingVisible} typingUserName={typingUserName} />
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* ── Input bar ── */}
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 px-4 py-3 bg-[var(--color-surface)] border-t border-[var(--color-border)] shrink-0"
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message… (Enter to send)"
          className="flex-1 resize-none max-h-32 overflow-y-auto bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-xl px-3 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="shrink-0 w-10 h-10 rounded-xl bg-[var(--color-primary)] text-white flex-center hover:bg-[var(--color-primary-dark)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Send message"
        >
          <HiPaperAirplane className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}

export default ChatWindow
