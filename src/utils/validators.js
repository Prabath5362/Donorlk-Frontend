// ── Form Validators ───────────────────────────────────────────────────────────
// Used with react-hook-form's `validate` option or standalone.

export const validators = {
  required: (fieldName = 'This field') => ({
    required: `${fieldName} is required`,
  }),

  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address',
    },
  },

  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: 'Password must contain uppercase, lowercase and a number',
    },
  },

  phone: {
    pattern: {
      value: /^(\+94|0)[0-9]{9}$/,
      message: 'Please enter a valid Sri Lankan phone number',
    },
  },

  nic: {
    pattern: {
      value: /^([0-9]{9}[vVxX]|[0-9]{12})$/,
      message: 'Please enter a valid NIC number',
    },
  },

  username: {
    required: 'Username is required',
    minLength: { value: 3, message: 'Username must be at least 3 characters' },
    maxLength: { value: 30, message: 'Username must not exceed 30 characters' },
    pattern: {
      value: /^[a-zA-Z0-9_]+$/,
      message: 'Username can only contain letters, numbers and underscores',
    },
  },
}

// ── Standalone Validation Functions ──────────────────────────────────────────

/**
 * Check if a string is a valid email.
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

/**
 * Check if a string is a valid Sri Lankan phone number.
 * @param {string} phone
 * @returns {boolean}
 */
export const isValidPhone = (phone) =>
  /^(\+94|0)[0-9]{9}$/.test(phone)

/**
 * Check if a password meets minimum requirements.
 * @param {string} password
 * @returns {boolean}
 */
export const isStrongPassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)
