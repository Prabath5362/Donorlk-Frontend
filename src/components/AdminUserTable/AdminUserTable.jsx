import { useState, useMemo } from 'react'
import { HiChevronUp, HiChevronDown, HiMagnifyingGlass } from 'react-icons/hi2'
import VerifyBadge from '../VerifyBadge/VerifyBadge'
import { getInitials, timeAgo } from '../../utils/helpers'
import { USER_STATUS } from '../../utils/constants'
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner'

// ── AdminUserTable ────────────────────────────────────────────────────────────
/**
 * @param {object[]}  users      - Array of user objects
 * @param {boolean}   loading    - Show loading state
 * @param {function}  onAction   - Called with (userId, action) where action ∈ 'verify'|'suspend'|'delete'
 */
function AdminUserTable({ users = [], loading = false, onAction }) {
  const [search, setSearch]       = useState('')
  const [sortKey, setSortKey]     = useState('createdAt')
  const [sortDir, setSortDir]     = useState('desc')

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return users
      .filter(
        (u) =>
          u.name?.toLowerCase().includes(q) ||
          u.email?.toLowerCase().includes(q) ||
          u.role?.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const av = a[sortKey] ?? ''
        const bv = b[sortKey] ?? ''
        const cmp = av < bv ? -1 : av > bv ? 1 : 0
        return sortDir === 'asc' ? cmp : -cmp
      })
  }, [users, search, sortKey, sortDir])

  const SortIcon = ({ col }) =>
    sortKey === col ? (
      sortDir === 'asc' ? <HiChevronUp className="w-3.5 h-3.5" /> : <HiChevronDown className="w-3.5 h-3.5" />
    ) : null

  const statusBadge = (status) => {
    const cfg = {
      [USER_STATUS.ACTIVE]:   'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      [USER_STATUS.SUSPENDED]:'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
      [USER_STATUS.BANNED]:   'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
      [USER_STATUS.PENDING]:  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    }
    return (
      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg[status] ?? cfg.pending}`}>
        {status}
      </span>
    )
  }

  if (loading) return <LoadingSpinner message="Loading users…" />

  return (
    <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] overflow-hidden">
      {/* Search bar */}
      <div className="p-4 border-b border-[var(--color-border)]">
        <div className="relative max-w-xs">
          <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-subtle)]" />
          <input
            type="text"
            placeholder="Search users…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:outline-none focus:border-[var(--color-primary)]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]">
            <tr>
              {[
                { key: 'name',      label: 'User'        },
                { key: 'role',      label: 'Role'        },
                { key: 'status',    label: 'Status'      },
                { key: 'createdAt', label: 'Joined'      },
                { key: null,        label: 'Actions'     },
              ].map(({ key, label }) => (
                <th
                  key={label}
                  onClick={() => key && handleSort(key)}
                  className={`px-4 py-3 text-left font-medium text-xs uppercase tracking-wide ${key ? 'cursor-pointer hover:text-[var(--color-text)]' : ''}`}
                >
                  <span className="flex items-center gap-1">
                    {label}
                    {key && <SortIcon col={key} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--color-border)]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[var(--color-text-subtle)]">
                  No users found.
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user._id} className="hover:bg-[var(--color-surface-raised)] transition-colors">
                  {/* User */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex-center text-xs font-bold shrink-0">
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <div className="font-medium text-[var(--color-text)] flex items-center gap-1">
                          {user.name}
                          <VerifyBadge verified={user.isVerified} size="sm" />
                        </div>
                        <div className="text-xs text-[var(--color-text-subtle)]">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  {/* Role */}
                  <td className="px-4 py-3 capitalize text-[var(--color-text-muted)]">{user.role}</td>
                  {/* Status */}
                  <td className="px-4 py-3">{statusBadge(user.status)}</td>
                  {/* Joined */}
                  <td className="px-4 py-3 text-[var(--color-text-subtle)]">{timeAgo(user.createdAt)}</td>
                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {!user.isVerified && (
                        <button
                          onClick={() => onAction?.(user._id, 'verify')}
                          className="text-xs text-[var(--color-secondary)] hover:underline"
                        >
                          Verify
                        </button>
                      )}
                      <button
                        onClick={() => onAction?.(user._id, 'suspend')}
                        className="text-xs text-[var(--color-warning)] hover:underline"
                      >
                        Suspend
                      </button>
                      <button
                        onClick={() => onAction?.(user._id, 'delete')}
                        className="text-xs text-[var(--color-danger)] hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer count */}
      <div className="px-4 py-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-subtle)]">
        Showing {filtered.length} of {users.length} users
      </div>
    </div>
  )
}

export default AdminUserTable
