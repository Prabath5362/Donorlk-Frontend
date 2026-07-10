import { formatMessageTime, getInitials } from '../../utils/helpers'

// ── MessageBubble ─────────────────────────────────────────────────────────────
/**
 * @param {object}  message       - Message object { content, createdAt, senderName, senderId, status }
 * @param {boolean} isOwnMessage  - True if the message was sent by the current user
 * @param {boolean} showAvatar    - Show sender avatar (first message in a group)
 */
function MessageBubble({ message = {}, isOwnMessage = false, showAvatar = true }) {
  const { content = '', createdAt, senderName = '', status = 'sent' } = message

  const statusIcon = {
    sent:      '✓',
    delivered: '✓✓',
    read:      '✓✓',
  }

  return (
    <div
      className={`flex items-end gap-2 mb-1 ${
        isOwnMessage ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar */}
      {!isOwnMessage && (
        <div className="shrink-0 w-7 h-7 mb-1">
          {showAvatar ? (
            <div className="w-7 h-7 rounded-full bg-[var(--color-secondary)] text-white flex items-center justify-center text-[10px] font-bold">
              {getInitials(senderName)}
            </div>
          ) : (
            <div className="w-7" /> /* spacer */
          )}
        </div>
      )}

      {/* Bubble */}
      <div
        className={`
          max-w-[72%] group relative
          px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed
          ${isOwnMessage
            ? 'bg-[var(--color-primary)] text-white rounded-br-sm'
            : 'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] rounded-bl-sm'
          }
        `}
      >
        {/* Sender name (only for incoming, first in group) */}
        {!isOwnMessage && showAvatar && (
          <p className="text-[10px] font-semibold text-[var(--color-secondary)] mb-0.5">
            {senderName}
          </p>
        )}

        {/* Content */}
        <p className="whitespace-pre-wrap break-words">{content}</p>

        {/* Time + status */}
        <div
          className={`flex items-center gap-1 mt-1 text-[10px] ${
            isOwnMessage ? 'justify-end text-white/60' : 'text-[var(--color-text-subtle)]'
          }`}
        >
          <span>{formatMessageTime(createdAt)}</span>
          {isOwnMessage && (
            <span
              className={status === 'read' ? 'text-sky-300' : ''}
              title={status}
            >
              {statusIcon[status] ?? '✓'}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble
