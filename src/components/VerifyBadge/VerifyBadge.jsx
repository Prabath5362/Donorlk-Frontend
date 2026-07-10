import { HiCheckBadge, HiXCircle } from 'react-icons/hi2'

// ── VerifyBadge ───────────────────────────────────────────────────────────────
/**
 * Displays a coloured verification badge.
 *
 * @param {boolean} verified    Whether the user is verified
 * @param {string}  size        'xs' | 'sm' | 'md' | 'lg'
 * @param {boolean} withLabel   Show text label alongside icon
 * @param {boolean} showFalse   When true, show a red "Not verified" badge even
 *                              when verified=false (useful in admin tables)
 * @param {string}  className   Extra Tailwind classes
 */
function VerifyBadge({
  verified   = false,
  size       = 'md',
  withLabel  = false,
  showFalse  = false,
  className  = '',
}) {
  const iconSize = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  }[size] ?? 'w-4 h-4'

  if (verified) {
    return (
      <span
        className={`inline-flex items-center gap-1 text-[var(--color-secondary)] ${className}`}
        title="Verified account"
        aria-label="Verified"
      >
        <HiCheckBadge className={`${iconSize} shrink-0`} />
        {withLabel && (
          <span className="text-xs font-medium leading-none">Verified</span>
        )}
      </span>
    )
  }

  if (showFalse) {
    return (
      <span
        className={`inline-flex items-center gap-1 text-[var(--color-text-subtle)] ${className}`}
        title="Not verified"
        aria-label="Not verified"
      >
        <HiXCircle className={`${iconSize} shrink-0`} />
        {withLabel && (
          <span className="text-xs font-medium leading-none">Unverified</span>
        )}
      </span>
    )
  }

  return null
}

export default VerifyBadge
