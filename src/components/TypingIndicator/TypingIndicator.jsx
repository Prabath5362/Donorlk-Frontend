// ── TypingIndicator ───────────────────────────────────────────────────────────
/**
 * Animated three-dot typing bubble with fade-in/out.
 *
 * @param {boolean}     visible        Show or hide the indicator
 * @param {string|null} typingUserName Name of the person typing (or null)
 */
function TypingIndicator({ visible = false, typingUserName = null }) {
  return (
    <div
      className={`
        flex items-end gap-2 mb-2
        transition-all duration-300
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none h-0 overflow-hidden'}
      `}
      aria-live="polite"
      aria-label={visible && typingUserName ? `${typingUserName} is typing` : undefined}
    >
      {/* Spacer for avatar column (mirrors incoming message layout) */}
      <div className="w-7 shrink-0" />

      {/* Animated bubble */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl rounded-bl-[4px] shadow-[var(--shadow-sm)]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-[var(--color-text-subtle)] animate-bounce"
            style={{
              animationDelay:    `${i * 160}ms`,
              animationDuration: '900ms',
            }}
          />
        ))}
      </div>

      {/* Name label */}
      {typingUserName && (
        <span className="text-[11px] text-[var(--color-text-subtle)] mb-1 select-none">
          {typingUserName} is typing…
        </span>
      )}
    </div>
  )
}

export default TypingIndicator
