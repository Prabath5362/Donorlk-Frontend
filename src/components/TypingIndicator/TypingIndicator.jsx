// ── TypingIndicator ───────────────────────────────────────────────────────────
/**
 * Animated three-dot typing indicator.
 *
 * @param {string|null} typingUserName - The name of the user who is typing
 * @param {boolean}     visible        - Show or hide
 */
function TypingIndicator({ typingUserName = null, visible = false }) {
  if (!visible) return null

  return (
    <div className="flex items-end gap-2 mb-2 animate-fadeIn">
      {/* Bubble */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl rounded-bl-sm shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-[var(--color-text-subtle)] animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: '900ms' }}
          />
        ))}
      </div>

      {/* Label */}
      {typingUserName && (
        <span className="text-xs text-[var(--color-text-subtle)] mb-1">
          {typingUserName} is typing…
        </span>
      )}
    </div>
  )
}

export default TypingIndicator
