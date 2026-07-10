import { useState } from 'react'
import AdminUserTable from '../../components/AdminUserTable/AdminUserTable'
import Modal from '../../components/Modal/Modal'
import Pagination from '../../components/Pagination/Pagination'
import showToast from '../../components/ToastNotification/ToastNotification'

// ── AdminManageUsersPage ──────────────────────────────────────────────────────
// Scaffold — API calls will be wired in a future iteration.
function AdminManageUsersPage() {
  const [page, setPage]             = useState(1)
  const [confirmModal, setConfirmModal] = useState({ open: false, userId: null, action: null })

  const handleAction = (userId, action) => {
    setConfirmModal({ open: true, userId, action })
  }

  const handleConfirm = () => {
    // TODO: call adminService based on confirmModal.action
    showToast.success(`Action "${confirmModal.action}" will be implemented.`)
    setConfirmModal({ open: false, userId: null, action: null })
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--color-text)]">Manage Users</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            View, verify, suspend or delete platform users.
          </p>
        </div>
        {/* Filters / export buttons will go here */}
      </div>

      {/* User table */}
      <AdminUserTable
        users={[]}
        loading={false}
        onAction={handleAction}
      />

      {/* Pagination */}
      <div className="flex justify-end">
        <Pagination currentPage={page} totalPages={1} onPageChange={setPage} />
      </div>

      {/* Confirm action modal */}
      <Modal
        isOpen={confirmModal.open}
        onClose={() => setConfirmModal({ open: false, userId: null, action: null })}
        title={`Confirm: ${confirmModal.action}`}
        size="sm"
      >
        <p className="text-sm text-[var(--color-text-muted)] mb-6">
          Are you sure you want to <strong>{confirmModal.action}</strong> this user?
          This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setConfirmModal({ open: false, userId: null, action: null })}
            className="px-4 py-2 text-sm rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-[var(--color-danger)] text-white hover:opacity-90 transition-opacity"
          >
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default AdminManageUsersPage
