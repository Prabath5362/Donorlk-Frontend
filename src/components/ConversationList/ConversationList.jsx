import { formatMessageTime, getInitials, truncate } from '../../utils/helpers'

// ── ConversationList ──────────────────────────────────────────────────────────
/**
 * @param {object[]}  conversations     - Array of conversation objects
 * @param {string}    activeId          - Currently selected conversation _id
 * @param {function}  onSelect          - Called with the selected conversation object
 * @param {boolean}   loading           - Show skeleton placeholders
 */
function ConversationList({ conversations = [], activeId, onSelect, loading = false }) {
  if (loading) {
    return (
      <ul className="divide-y divide-[var(--color-border)]">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse-soft">
            <div className="w-10 h-10 rounded-full bg-[var(--color-surface-raised)]" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-3/5 rounded bg-[var(--color-surface-raised)]" />
              <div className="h-2.5 w-4/5 rounded bg-[var(--color-surface-raised)]" />
            </div>
          </li>
        ))}
      </ul>
    )
  }

  if (conversations.length === 0) {
    return (
      <div className="flex-center flex-col gap-2 py-12 text-[var(--color-text-subtle)]">
        <span className="text-3xl">💬</span>
        <p className="text-sm">No conversations yet.</p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-[var(--color-border)]">
      {conversations.map((conv) => {
        const isActive    = conv._id === activeId
        const unread      = conv.unreadCount ?? 0
        const otherUser   = conv.otherUser ?? {}
        const lastMessage = conv.lastMessage ?? {}

        return (
          <li key={conv._id}>
            <button
              onClick={() => onSelect?.(conv)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                ${isActive
                  ? 'bg-[var(--color-primary)]/10 border-r-2 border-r-[var(--color-primary)]'
                  : 'hover:bg-[var(--color-surface-raised)]'
                }
              `}
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)] text-white flex-center text-sm font-bold">
                  {getInitials(otherUser.name)}
                </div>
                {/* Online indicator */}
                {otherUser.isOnline && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[var(--color-surface)] rounded-full" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex-between">
                  <span className={`text-sm font-medium truncate ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>
                    {otherUser.name || 'Unknown'}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-subtle)] shrink-0 ml-2">
                    {formatMessageTime(lastMessage.createdAt)}
                  </span>
                </div>
                <div className="flex-between mt-0.5">
                  <p className="text-xs text-[var(--color-text-muted)] truncate">
                    {truncate(lastMessage.content ?? 'Start a conversation…', 40)}
                  </p>
                  {unread > 0 && (
                    <span className="ml-2 min-w-[18px] h-[18px] px-1 shrink-0 bg-[var(--color-primary)] text-white text-[10px] font-bold rounded-full flex-center">
                      {unread > 99 ? '99+' : unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default ConversationList
