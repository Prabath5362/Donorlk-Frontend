import { formatDate, timeAgo } from '../../utils/helpers'
import { REPORT_STATUS } from '../../utils/constants'
import { HiFlag, HiClock, HiCheckCircle, HiXCircle } from 'react-icons/hi2'

// ── ReportCard ────────────────────────────────────────────────────────────────
/**
 * @param {object}   report     - Report object from API
 * @param {function} onAction   - Called with (reportId, action) when admin acts
 * @param {boolean}  isAdmin    - Show admin action buttons
 */
function ReportCard({ report = {}, onAction, isAdmin = false }) {
  const {
    _id,
    type        = 'Unknown',
    description = 'No description provided.',
    status      = REPORT_STATUS.OPEN,
    reportedBy  = {},
    reportedUser= {},
    createdAt,
  } = report

  const statusConfig = {
    [REPORT_STATUS.OPEN]:     { label: 'Open',     color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950',  icon: HiFlag },
    [REPORT_STATUS.RESOLVED]: { label: 'Resolved', color: 'text-green-600',  bg: 'bg-green-50 dark:bg-green-950',   icon: HiCheckCircle },
    [REPORT_STATUS.DISMISSED]:{ label: 'Dismissed',color: 'text-gray-500',   bg: 'bg-gray-50 dark:bg-gray-900',     icon: HiXCircle },
  }

  const cfg = statusConfig[status] ?? statusConfig[REPORT_STATUS.OPEN]
  const StatusIcon = cfg.icon

  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-5 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow">
      {/* Header */}
      <div className="flex-between mb-3">
        <div className="flex items-center gap-2">
          <HiFlag className="w-4 h-4 text-[var(--color-danger)]" />
          <span className="text-sm font-semibold text-[var(--color-text)]">{type}</span>
        </div>
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
          <StatusIcon className="w-3 h-3" />
          {cfg.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-[var(--color-text-muted)] mb-4 line-clamp-3">{description}</p>

      {/* Meta */}
      <div className="flex flex-wrap gap-3 text-xs text-[var(--color-text-subtle)] mb-4">
        <span>Reported by: <strong className="text-[var(--color-text-muted)]">{reportedBy?.name || 'Unknown'}</strong></span>
        <span>Against: <strong className="text-[var(--color-text-muted)]">{reportedUser?.name || 'Unknown'}</strong></span>
        <span className="flex items-center gap-1">
          <HiClock className="w-3 h-3" />
          {timeAgo(createdAt)}
        </span>
      </div>

      {/* Admin actions */}
      {isAdmin && status === REPORT_STATUS.OPEN && (
        <div className="flex gap-2 pt-3 border-t border-[var(--color-border)]">
          <button
            onClick={() => onAction?.(_id, 'resolve')}
            className="flex-1 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-success)] text-white hover:opacity-90 transition-opacity"
          >
            Resolve
          </button>
          <button
            onClick={() => onAction?.(_id, 'dismiss')}
            className="flex-1 py-1.5 text-xs font-medium rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}

export default ReportCard
