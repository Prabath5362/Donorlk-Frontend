import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

// ── Pagination ────────────────────────────────────────────────────────────────
/**
 * @param {number}   currentPage  - 1-indexed current page
 * @param {number}   totalPages   - Total number of pages
 * @param {function} onPageChange - Called with the new page number
 * @param {number}   siblingCount - Pages shown on each side of current (default 1)
 */
function Pagination({ currentPage, totalPages, onPageChange, siblingCount = 1 }) {
  if (totalPages <= 1) return null

  const pages = []
  const delta = siblingCount

  const rangeStart = Math.max(2, currentPage - delta)
  const rangeEnd   = Math.min(totalPages - 1, currentPage + delta)

  pages.push(1)

  if (rangeStart > 2) pages.push('…')

  for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i)

  if (rangeEnd < totalPages - 1) pages.push('…')

  if (totalPages > 1) pages.push(totalPages)

  const btnBase = `
    inline-flex items-center justify-center min-w-[36px] h-9 px-2 rounded-lg
    text-sm font-medium border transition-colors duration-150
  `
  const activeBtn = `bg-[var(--color-primary)] text-white border-[var(--color-primary)]`
  const normalBtn = `
    bg-[var(--color-surface)] text-[var(--color-text-muted)]
    border-[var(--color-border)]
    hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)]
  `
  const disabledBtn = `opacity-40 cursor-not-allowed ${normalBtn}`

  return (
    <nav
      role="navigation"
      aria-label="Pagination"
      className="flex items-center gap-1.5 flex-wrap"
    >
      {/* Previous */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={`${btnBase} ${currentPage === 1 ? disabledBtn : normalBtn}`}
      >
        <HiChevronLeft className="w-4 h-4" />
      </button>

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === '…' ? (
          <span key={`ellipsis-${i}`} className="px-1 text-[var(--color-text-subtle)]">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`${btnBase} ${page === currentPage ? activeBtn : normalBtn}`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={`${btnBase} ${currentPage === totalPages ? disabledBtn : normalBtn}`}
      >
        <HiChevronRight className="w-4 h-4" />
      </button>
    </nav>
  )
}

export default Pagination
