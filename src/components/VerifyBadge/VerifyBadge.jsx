import { HiCheckBadge } from 'react-icons/hi2'

// ── VerifyBadge ───────────────────────────────────────────────────────────────
/**
 * Shows a verification badge if the user/donor is verified.
 *
 * @param {boolean} verified   - Whether to show the badge
 * @param {string}  size       - 'sm' | 'md' | 'lg'
 * @param {boolean} withLabel  - Show text label alongside icon
 * @param {string}  className  - Extra classes
 */
function VerifyBadge({ verified = false, size = 'md', withLabel = false, className = '' }) {
  if (!verified) return null

  const sizeClass = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' }[size] ?? 'w-4 h-4'

  return (
    <span
      className={`inline-flex items-center gap-1 text-[var(--color-secondary)] ${className}`}
      title="Verified account"
      aria-label="Verified"
    >
      <HiCheckBadge className={`${sizeClass} shrink-0`} />
      {withLabel && (
        <span className="text-xs font-medium">Verified</span>
      )}
    </span>
  )
}

export default VerifyBadge
