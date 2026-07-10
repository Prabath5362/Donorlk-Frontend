import { ClipLoader, BeatLoader } from 'react-spinners'

// ── LoadingSpinner ────────────────────────────────────────────────────────────
/**
 * @param {boolean} fullScreen - Fill the entire viewport and center
 * @param {string}  message    - Optional label below the spinner
 * @param {string}  size       - 'sm' | 'md' | 'lg'
 * @param {string}  variant    - 'clip' | 'beat'
 */
function LoadingSpinner({
  fullScreen = false,
  message = '',
  size = 'md',
  variant = 'clip',
}) {
  const sizePx = { sm: 24, md: 40, lg: 64 }[size] ?? 40

  const spinner =
    variant === 'beat' ? (
      <BeatLoader color="var(--color-primary)" size={sizePx / 3} />
    ) : (
      <ClipLoader color="var(--color-primary)" size={sizePx} />
    )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[var(--color-bg)] z-50 gap-4">
        {spinner}
        {message && (
          <p className="text-sm text-[var(--color-text-muted)]">{message}</p>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      {spinner}
      {message && (
        <p className="text-sm text-[var(--color-text-muted)]">{message}</p>
      )}
    </div>
  )
}

export default LoadingSpinner
