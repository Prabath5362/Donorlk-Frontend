import { format, parseISO, isToday, isYesterday } from 'date-fns'
import { HiCheck } from 'react-icons/hi2'
import { getInitials } from '../../utils/helpers'

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatBubbleTime(dateStr) {
  if (!dateStr) return ''
  try {
    const d = parseISO(dateStr)
    if (isToday(d))     return format(d, 'hh:mm a')
    if (isYesterday(d)) return `Yesterday ${format(d, 'hh:mm a')}`
    return format(d, 'dd MMM, hh:mm a')
  } catch { return '' }
}

// ── MessageBubble ─────────────────────────────────────────────────────────────
/**
 * @param {object}  message        Message data object
 * @param {boolean} isOwnMessage   True if sent by the current user
 * @param {boolean} showAvatar     Show sender avatar (first in a grouped sequence)
 * @param {boolean} showTimestamp  Show timestamp below bubble (last in a grouped sequence)
 */
function MessageBubble({
  message        = {},
  isOwnMessage   = false,
  showAvatar     = true,
  showTimestamp  = true,
}) {
  const {
    content    = '',
    createdAt,
    senderName = '',
    status     = 'sent',
    _isTemp    = false,
  } = message

  // ── Status icon for own messages ─────────────────────────────────────────
  const StatusIcon = () => {
    if (!isOwnMessage) return null
    if (_isTemp) {
      return (
        <span className="inline-flex items-center text-white/50" title="Sending…">
          <HiCheck className="w-3 h-3" />
        </span>
      )
    }
    if (status === 'read') {
      return (
        <span className="inline-flex items-center -space-x-1 text-sky-300" title="Read">
          <HiCheck className="w-3 h-3" />
          <HiCheck className="w-3 h-3" />
        </span>
      )
    }
    if (status === 'delivered') {
      return (
        <span className="inline-flex items-center -space-x-1 text-white/60" title="Delivered">
          <HiCheck className="w-3 h-3" />
          <HiCheck className="w-3 h-3" />
        </span>
      )
    }
    return (
      <span className="text-white/50" title="Sent">
        <HiCheck className="w-3 h-3" />
      </span>
    )
  }

  return (
    <div className={`flex items-end gap-2 ${showTimestamp ? 'mb-2' : 'mb-0.5'} ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}>

      {/* Avatar — only for incoming, only first in group */}
      {!isOwnMessage && (
        <div className="shrink-0 w-7 mb-1">
          {showAvatar ? (
            <div
              title={senderName}
              className="w-7 h-7 rounded-full bg-[var(--color-secondary)] text-white flex items-center justify-center text-[10px] font-bold select-none"
            >
              {getInitials(senderName)}
            </div>
          ) : (
            <div className="w-7" />
          )}
        </div>
      )}

      {/* Bubble wrapper */}
      <div className={`flex flex-col max-w-[70%] ${isOwnMessage ? 'items-end' : 'items-start'}`}>

        {/* Sender name — incoming, first in group */}
        {!isOwnMessage && showAvatar && senderName && (
          <span className="text-[10px] font-semibold text-[var(--color-secondary)] px-1 mb-0.5 select-none">
            {senderName}
          </span>
        )}

        {/* Bubble */}
        <div
          className={`
            relative px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed break-words
            ${isOwnMessage
              ? `bg-[var(--color-primary)] text-white rounded-br-[4px]
                 ${_isTemp ? 'opacity-70' : ''}`
              : 'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] rounded-bl-[4px]'
            }
          `}
          style={{ wordBreak: 'break-word' }}
        >
          <p className="whitespace-pre-wrap">{content}</p>

          {/* Time + status row (inside bubble, bottom-right) */}
          <div className={`
            flex items-center gap-1 mt-1 select-none
            ${isOwnMessage ? 'justify-end text-white/60' : 'text-[var(--color-text-subtle)]'}
            text-[10px]
          `}>
            {showTimestamp && (
              <span>{formatBubbleTime(createdAt)}</span>
            )}
            <StatusIcon />
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessageBubble
