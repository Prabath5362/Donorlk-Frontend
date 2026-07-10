import { HiChevronUp, HiChevronDown, HiChevronUpDown } from 'react-icons/hi2'
import VerifyBadge from '../VerifyBadge/VerifyBadge'
import { getInitials, formatDate } from '../../utils/helpers'
import { ROLES, USER_STATUS } from '../../utils/constants'

// ── Style helpers ─────────────────────────────────────────────────────────────
const ROLE_STYLES = {
  [ROLES.ADMIN]:     'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  [ROLES.DONOR]:     'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  [ROLES.REQUESTER]: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
}

const STATUS_STYLES = {
  [USER_STATUS.ACTIVE]:    'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  [USER_STATUS.PENDING]:   'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  [USER_STATUS.SUSPENDED]: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  [USER_STATUS.BANNED]:    'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

// ── AdminUserTable ─────────────────────────────────────────────────────────────
/**
 * @param {object[]}  users      Array of user objects from the API
 * @param {boolean}   loading    Show skeleton rows
 * @param {function}  onAction   Called with (user, actionString):
 *                               action ∈ 'verify' | 'ban' | 'unban' | 'delete'
 * @param {string}    sortBy     Currently sorted column key
 * @param {string}    sortOrder  'asc' | 'desc'
 * @param {function}  onSort     Called with the column key when header is clicked
 */
function AdminUserTable({
  users     = [],
  loading   = false,
  onAction,
  sortBy    = 'createdAt',
  sortOrder = 'desc',
  onSort,
}) {
  // ── Column definitions ───────────────────────────────────────────────────
  const columns = [
    { key: 'name',      label: 'User',       sortable: true,  width: 'min-w-[220px]' },
    { key: 'role',      label: 'Role',       sortable: true,  width: 'min-w-[100px]' },
    { key: 'status',    label: 'Status',     sortable: true,  width: 'min-w-[110px]' },
    { key: 'verified',  label: 'Verified',   sortable: false, width: 'min-w-[90px]'  },
    { key: 'bloodGroup',label: 'Blood',      sortable: false, width: 'min-w-[70px]'  },
    { key: 'createdAt', label: 'Joined',     sortable: true,  width: 'min-w-[110px]' },
    { key: 'actions',   label: 'Actions',    sortable: false, width: 'min-w-[160px]' },
  ]

  // ── Sort icon ────────────────────────────────────────────────────────────
  function SortIcon({ col }) {
    if (!col.sortable) return null
    if (sortBy !== col.key) return <HiChevronUpDown className="w-3.5 h-3.5 opacity-40" />
    return sortOrder === 'asc'
      ? <HiChevronUp   className="w-3.5 h-3.5 text-[var(--color-primary)]" />
      : <HiChevronDown className="w-3.5 h-3.5 text-[var(--color-primary)]" />
  }

  // ── Skeleton rows ────────────────────────────────────────────────────────
  if (loading) {
    return (
      <TableShell columns={columns}>
        {Array.from({ length: 8 }).map((_, i) => (
          <tr key={i} className="border-b border-[var(--color-border)]">
            <td className="px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--color-surface-raised)] animate-pulse-soft shrink-0" />
                <div className="space-y-1.5">
                  <div className="h-3 w-28 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
                  <div className="h-2.5 w-36 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
                </div>
              </div>
            </td>
            {[...Array(5)].map((_, j) => (
              <td key={j} className="px-4 py-3">
                <div className="h-3 w-16 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
              </td>
            ))}
            <td className="px-4 py-3">
              <div className="flex gap-2">
                <div className="h-6 w-12 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
                <div className="h-6 w-10 rounded bg-[var(--color-surface-raised)] animate-pulse-soft" />
              </div>
            </td>
          </tr>
        ))}
      </TableShell>
    )
  }

  // ── Empty state ──────────────────────────────────────────────────────────
  if (users.length === 0) {
    return (
      <TableShell columns={columns}>
        <tr>
          <td colSpan={columns.length} className="py-16 text-center">
            <div className="flex flex-col items-center gap-3 text-[var(--color-text-subtle)]">
              <span className="text-4xl">👤</span>
              <p className="text-sm font-medium text-[var(--color-text-muted)]">No users found</p>
              <p className="text-xs">Try adjusting your search or filters</p>
            </div>
          </td>
        </tr>
      </TableShell>
    )
  }

  // ── Data rows ────────────────────────────────────────────────────────────
  return (
    <TableShell
      columns={columns}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSort={onSort}
    >
      {users.map((user) => (
        <UserRow key={user._id} user={user} onAction={onAction} />
      ))}
    </TableShell>
  )
}

// ── TableShell (header + overflow wrapper) ────────────────────────────────────
function TableShell({ columns, children, sortBy, sortOrder, onSort }) {
  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-sm min-w-[780px]">
        <thead className="bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]">
          <tr className="border-b border-[var(--color-border)]">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && onSort?.(col.key)}
                className={`
                  px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider
                  whitespace-nowrap select-none ${col.width}
                  ${col.sortable
                    ? 'cursor-pointer hover:text-[var(--color-text)] hover:bg-[var(--color-border)]/30 transition-colors'
                    : ''}
                `}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortable && (
                    sortBy === col.key
                      ? sortOrder === 'asc'
                        ? <HiChevronUp   className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        : <HiChevronDown className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      : <HiChevronUpDown className="w-3.5 h-3.5 opacity-40" />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {children}
        </tbody>
      </table>
    </div>
  )
}

// ── UserRow ───────────────────────────────────────────────────────────────────
function UserRow({ user, onAction }) {
  const isBanned   = user.status === USER_STATUS.BANNED
  const isDonor    = user.role   === ROLES.DONOR
  const isVerified = user.isVerified === true

  // Avatar colour per role
  const avatarBg = {
    [ROLES.ADMIN]:     'bg-purple-500',
    [ROLES.DONOR]:     'bg-[var(--color-primary)]',
    [ROLES.REQUESTER]: 'bg-[var(--color-secondary)]',
  }[user.role] ?? 'bg-[var(--color-text-muted)]'

  return (
    <tr className="hover:bg-[var(--color-surface-raised)]/60 transition-colors group">

      {/* User */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${avatarBg} text-white flex items-center justify-center text-xs font-bold shrink-0 select-none`}>
            {getInitials(user.name)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-medium text-[var(--color-text)] truncate max-w-[140px]">
                {user.name || '—'}
              </p>
              <VerifyBadge verified={isVerified} size="sm" />
            </div>
            <p className="text-xs text-[var(--color-text-muted)] truncate max-w-[180px]">
              {user.email || '—'}
            </p>
          </div>
        </div>
      </td>

      {/* Role */}
      <td className="px-4 py-3">
        <Badge text={user.role} styleClass={ROLE_STYLES[user.role]} />
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <Badge text={user.status} styleClass={STATUS_STYLES[user.status]} />
      </td>

      {/* Verified */}
      <td className="px-4 py-3">
        <VerifyBadge verified={isVerified} showFalse size="sm" withLabel />
      </td>

      {/* Blood group */}
      <td className="px-4 py-3 text-[var(--color-text-muted)] font-medium">
        {user.bloodGroup || '—'}
      </td>

      {/* Joined */}
      <td className="px-4 py-3 text-xs text-[var(--color-text-muted)] whitespace-nowrap">
        {formatDate(user.createdAt) || '—'}
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">

          {/* Verify — only for unverified donors */}
          {isDonor && !isVerified && (
            <ActionBtn
              label="Verify"
              color="text-[var(--color-secondary)] hover:bg-blue-50 dark:hover:bg-blue-950"
              onClick={() => onAction?.(user, 'verify')}
            />
          )}

          {/* Ban / Unban */}
          {isBanned ? (
            <ActionBtn
              label="Unban"
              color="text-[var(--color-success)] hover:bg-green-50 dark:hover:bg-green-950"
              onClick={() => onAction?.(user, 'unban')}
            />
          ) : (
            <ActionBtn
              label="Ban"
              color="text-[var(--color-warning)] hover:bg-orange-50 dark:hover:bg-orange-950"
              onClick={() => onAction?.(user, 'ban')}
            />
          )}

          {/* Delete */}
          <ActionBtn
            label="Delete"
            color="text-[var(--color-danger)] hover:bg-red-50 dark:hover:bg-red-950"
            onClick={() => onAction?.(user, 'delete')}
          />
        </div>
      </td>
    </tr>
  )
}

// ── Small helpers ─────────────────────────────────────────────────────────────
function Badge({ text, styleClass = '' }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${styleClass}`}>
      {text || '—'}
    </span>
  )
}

function ActionBtn({ label, color, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-2.5 py-1 text-xs font-medium rounded-md
        transition-colors duration-150 cursor-pointer
        ${color}
      `}
    >
      {label}
    </button>
  )
}

export default AdminUserTable
