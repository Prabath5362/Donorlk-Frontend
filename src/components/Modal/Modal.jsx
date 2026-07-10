import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { HiXMark } from 'react-icons/hi2'

// ── Modal ─────────────────────────────────────────────────────────────────────
/**
 * @param {boolean}  isOpen    - Controls visibility
 * @param {function} onClose   - Called when backdrop or X is clicked
 * @param {string}   title     - Modal header title
 * @param {node}     children  - Modal body content
 * @param {string}   size      - 'sm' | 'md' | 'lg' | 'xl'
 * @param {boolean}  closable  - Show close button (default true)
 */
function Modal({
  isOpen,
  onClose,
  title = '',
  children,
  size = 'md',
  closable = true,
}) {
  const overlayRef = useRef(null)

  // Trap focus & handle Escape key
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape' && closable) onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closable, onClose])

  if (!isOpen) return null

  const sizeClass = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size] ?? 'max-w-lg'

  const handleBackdrop = (e) => {
    if (closable && e.target === overlayRef.current) onClose()
  }

  return createPortal(
    <div
      ref={overlayRef}
      onClick={handleBackdrop}
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={`
          w-full ${sizeClass}
          bg-[var(--color-surface)]
          rounded-xl shadow-[var(--shadow-xl)]
          border border-[var(--color-border)]
          flex flex-col max-h-[90vh]
          animate-fadeIn
        `}
      >
        {/* Header */}
        <div className="flex-between px-6 py-4 border-b border-[var(--color-border)] shrink-0">
          <h2
            id="modal-title"
            className="text-base font-semibold text-[var(--color-text)]"
          >
            {title}
          </h2>
          {closable && (
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)] transition-colors"
            >
              <HiXMark className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body
  )
}

export default Modal
