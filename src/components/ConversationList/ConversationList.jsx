import { format, isToday, isYesterday, parseISO } from 'date-fns'
import { HiCheckBadge } from 'react-icons/hi2'
import { getInitials } from '../../utils/helpers'

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatConvTime(dateStr) {
  if (!dateStr) return ''
  try {
    const d = parseISO(dateStr)
    if (isToday(d))     return format(d, 'hh:mm a')
    if (isYesterday(d)) return 'Yesterday'
    return format(d, 'dd MMM')
  } catch { return '' }
}

// ── ConversationList ──────────────────────────────────────────────────────────
/**
 * @param {object[]}  conversations  Filtered list of conversation objects
 * @param {string}    activeId       Currently selected conversation _id
 * @param {function}  onSelect       Called with the selected conversation object
 * @param {boolean}   loading        Show skeleton placeholders
 * @param {string}    search         Controlled search query value
 * @param {function}  onSearchChange Called with new search string
 * @param {function}  isUserOnline   (userId) => boolean
 */
function ConversationList({
  conversations    = [],
  activeId         = null,
  onSelect,
  loading          = false,
  search           = '',
  onSearchChange,
  isUserOnline     = () => false,
}) {
  // ── Skeleton loader ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col h-full">
        <SearchBar value={search} onChange={onSearchChange} disabled />
        <ul className="flex-1 divide-y divide-[var(--color-border)] overflow-y-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-11 h-11 rounded-full bg-[var(--color-surface-raised)] animate-pulse-soft shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/5 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
                <div className="h-2.5 w-4/5 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
              </div>
              <div className="h-2 w-8 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <SearchBar value={search} onChange={onSearchChange} />

      {/* List */}
      <ul className="flex-1 overflow-y-auto divide-y divide-[var(--color-border)]">
        {conversations.length === 0 ? (
          <li className="flex flex-col items-center justify-center py-16 gap-3 text-[var(--color-text-subtle)]">
            <span className="text-4xl">💬</span>
            <p className="text-sm font-medium text-[var(--color-text-muted)]">
              {search ? 'No results found' : 'No conversations yet'}
            </p>
            <p className="text-xs text-center max-w-[180px]">
              {search
                ? 'Try a different search term'
                : 'Your conversations will appear here'}
            </p>
          </li>
        ) : (
          conversations.map((conv) => (
            <ConversationItem
              key={conv._id}
              conv={conv}
              isActive={conv._id === activeId}
              isOnline={isUserOnline(conv.otherUser?._id)}
              onSelect={onSelect}
            />
          ))
        )}
      </ul>
    </div>
  )
}

// ── SearchBar (internal) ──────────────────────────────────────────────────────
function SearchBar({ value, onChange, disabled = false }) {
  return (
    <div className="px-3 py-2.5 border-b border-[var(--color-border)] shrink-0">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-subtle)]"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          placeholder="Search conversations…"
          className="
            w-full pl-9 pr-3 py-2 text-sm rounded-lg
            bg-[var(--color-surface-raised)]
            border border-[var(--color-border)]
            text-[var(--color-text)]
            placeholder:text-[var(--color-text-subtle)]
            focus:outline-none focus:border-[var(--color-primary)]
            transition-colors disabled:opacity-50
          "
        />
      </div>
    </div>
  )
}

// ── ConversationItem (internal) ───────────────────────────────────────────────
function ConversationItem({ conv, isActive, isOnline, onSelect }) {
  const other       = conv.otherUser     ?? {}
  const lastMessage = conv.lastMessage   ?? {}
  const unread      = conv.unreadCount   ?? 0

  const preview = lastMessage.content
    ? lastMessage.content.length > 38
      ? lastMessage.content.slice(0, 38) + '…'
      : lastMessage.content
    : 'Start a conversation…'

  return (
    <li>
      <button
        onClick={() => onSelect?.(conv)}
        className={`
          w-full flex items-center gap-3 px-4 py-3.5 text-left
          transition-colors duration-150 group
          ${isActive
            ? 'bg-[var(--color-primary)]/10 border-r-[3px] border-r-[var(--color-primary)]'
            : 'hover:bg-[var(--color-surface-raised)]'
          }
        `}
      >
        {/* Avatar + online dot */}
        <div className="relative shrink-0">
          <div
            className={`
              w-11 h-11 rounded-full flex items-center justify-center
              text-sm font-bold text-white select-none
              ${isActive ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-secondary)]'}
            `}
          >
            {getInitials(other.name)}
          </div>
          {isOnline && (
            <span className="
              absolute bottom-0 right-0 w-3 h-3 rounded-full
              bg-green-500 ring-2 ring-[var(--color-surface)]
            " />
          )}
        </div>

        {/* Name + message */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 justify-between">
            <span className={`
              text-sm font-semibold truncate
              ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}
            `}>
              {other.name || 'Unknown'}
              {other.isVerified && (
                <HiCheckBadge className="inline w-3.5 h-3.5 text-[var(--color-secondary)] ml-1 -mt-0.5" />
              )}
            </span>
            <span className="text-[10px] text-[var(--color-text-subtle)] shrink-0 ml-1">
              {formatConvTime(lastMessage.createdAt ?? conv.updatedAt)}
            </span>
          </div>

          <div className="flex items-center justify-between mt-0.5 gap-1">
            <p className={`text-xs truncate ${unread > 0 ? 'text-[var(--color-text)] font-medium' : 'text-[var(--color-text-muted)]'}`}>
              {preview}
            </p>
            {unread > 0 && (
              <span className="
                shrink-0 min-w-[18px] h-[18px] px-1 rounded-full
                bg-[var(--color-primary)] text-white text-[10px] font-bold
                flex items-center justify-center leading-none
              ">
                {unread > 99 ? '99+' : unread}
              </span>
            )}
          </div>
        </div>
      </button>
    </li>
  )
}

export default ConversationList
