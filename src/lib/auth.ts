// UBC email validation
export function isUBCEmail(email: string): boolean {
  const ubcDomains = ['@student.ubc.ca', '@ubc.ca']
  return ubcDomains.some(domain => email.toLowerCase().endsWith(domain))
}

export function validateUBCEmail(email: string): { valid: boolean; error?: string } {
  if (!email) {
    return { valid: false, error: 'Email is required' }
  }

  if (!isUBCEmail(email)) {
    return {
      valid: false,
      error: 'Please use your UBC email address (@student.ubc.ca or @ubc.ca)'
    }
  }

  return { valid: true }
}
