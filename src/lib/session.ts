export const SESSION_EMAIL_COOKIE = 'ams_user_email'
export const SESSION_ROLE_COOKIE = 'ams_user_role'

export type SessionRole = 'admin' | 'student'

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export function isAllowedEmail(email: string) {
  const normalized = normalizeEmail(email)
  return normalized.endsWith('@student.ubc.ca') || normalized.endsWith('@ubc.ca')
}

export function getRoleForEmail(email: string): SessionRole {
  return normalizeEmail(email).endsWith('@ubc.ca') ? 'admin' : 'student'
}
