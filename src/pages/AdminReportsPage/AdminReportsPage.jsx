import { useState } from 'react'
import ReportCard from '../../components/ReportCard/ReportCard'
import Pagination from '../../components/Pagination/Pagination'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import showToast from '../../components/ToastNotification/ToastNotification'
import { REPORT_STATUS } from '../../utils/constants'

// ── AdminReportsPage ──────────────────────────────────────────────────────────
// Scaffold — API calls will be wired in a future iteration.
function AdminReportsPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

  const handleAction = (reportId, action) => {
    // TODO: call adminService.resolveReport
    showToast.success(`Report ${action}d — API will be wired soon.`)
  }

  const filterOptions = [
    { value: 'all',                   label: 'All' },
    { value: REPORT_STATUS.OPEN,      label: 'Open' },
    { value: REPORT_STATUS.RESOLVED,  label: 'Resolved' },
    { value: REPORT_STATUS.DISMISSED, label: 'Dismissed' },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-[var(--color-text)]">Reports</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Review and resolve user-submitted reports.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {filterOptions.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => { setStatusFilter(value); setPage(1) }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              statusFilter === value
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Report cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Empty state */}
        <div className="col-span-full flex-center flex-col gap-3 py-16 text-[var(--color-text-subtle)]">
          <span className="text-4xl">📋</span>
          <p className="text-sm">No reports to display.</p>
          <p className="text-xs">Reports will appear here once users submit them.</p>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-end">
        <Pagination currentPage={page} totalPages={1} onPageChange={setPage} />
      </div>
    </div>
  )
}

export default AdminReportsPage
