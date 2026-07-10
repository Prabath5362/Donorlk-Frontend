import { useState } from 'react'
import showToast from '../../components/ToastNotification/ToastNotification'

// ── AdminSettingsPage ─────────────────────────────────────────────────────────
// Scaffold — API calls (getSettings / updateSettings) will be wired later.
function AdminSettingsPage() {
  const [saving, setSaving] = useState(false)

  // Placeholder settings groups
  const sections = [
    {
      id:       'general',
      title:    'General',
      description: 'Basic platform configuration',
      fields: [
        { id: 'app_name',    label: 'Platform Name',      type: 'text',   placeholder: 'DonorLK' },
        { id: 'support_email', label: 'Support Email',    type: 'email',  placeholder: 'support@donorlk.lk' },
        { id: 'maintenance', label: 'Maintenance Mode',   type: 'toggle' },
      ],
    },
    {
      id:       'notifications',
      title:    'Notifications',
      description: 'Control email and SMS notifications',
      fields: [
        { id: 'email_notify', label: 'Email Notifications', type: 'toggle' },
        { id: 'sms_notify',   label: 'SMS Notifications',   type: 'toggle' },
      ],
    },
    {
      id:       'registration',
      title:    'Registration',
      description: 'User registration controls',
      fields: [
        { id: 'open_registration', label: 'Open Registration', type: 'toggle' },
        { id: 'verify_required',  label: 'Require Email Verification', type: 'toggle' },
      ],
    },
  ]

  const handleSave = async () => {
    setSaving(true)
    try {
      // TODO: gather form values and call adminService.updateSettings(payload)
      await new Promise((r) => setTimeout(r, 800)) // stub delay
      showToast.success('Settings saved successfully.')
    } catch (err) {
      showToast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[var(--color-text)]">Settings</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Manage platform-wide configuration.
        </p>
      </div>

      {/* Setting sections */}
      {sections.map((section) => (
        <div
          key={section.id}
          className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] p-6 space-y-5"
        >
          <div className="pb-3 border-b border-[var(--color-border)]">
            <h2 className="text-sm font-semibold text-[var(--color-text)]">{section.title}</h2>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{section.description}</p>
          </div>

          {section.fields.map((field) => (
            <div key={field.id} className="flex-between gap-4">
              <label
                htmlFor={field.id}
                className="text-sm text-[var(--color-text)] cursor-pointer"
              >
                {field.label}
              </label>
              {field.type === 'toggle' ? (
                <button
                  id={field.id}
                  role="switch"
                  aria-checked="false"
                  className="relative w-10 h-5 rounded-full bg-[var(--color-border)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <span className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform" />
                </button>
              ) : (
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-56 px-3 py-2 text-sm rounded-lg bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
              )}
            </div>
          ))}
        </div>
      ))}

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}

export default AdminSettingsPage
