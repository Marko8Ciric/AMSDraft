'use client'

import { useState } from 'react'
import { validateUBCEmail } from '@/lib/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface LoginFormProps {
  authError?: string
  redirectTo?: string
}

export function LoginForm({ authError, redirectTo = '/exams' }: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)

    const validation = validateUBCEmail(email)
    if (!validation.valid) {
      setError(validation.error!)
      return
    }

    setLoading(true)

    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      }),
    })

    const data = (await response.json()) as { error?: string }

    if (!response.ok) {
      setError(data.error ?? 'Unable to sign in.')
      setLoading(false)
      return
    }

    setMessage('Email accepted. Redirecting...')
    setLoading(false)
    router.push(redirectTo)
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[var(--ams-dark-navy)]">
              AMS Exam Database
            </h1>
            <p className="text-[var(--color-muted)] mt-2">
              Enter your UBC email to continue
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[var(--ams-dark-navy)] mb-2"
              >
                UBC Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@student.ubc.ca"
                required
                className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent transition"
              />
            </div>

            {(error || authError) && (
              <div className="p-4 rounded-lg text-sm bg-red-50 text-red-800 border border-red-200">
                {error || authError}
              </div>
            )}

            {!error && message && (
              <div className="p-4 rounded-lg text-sm bg-green-50 text-green-800 border border-green-200">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-dark-navy)] text-white font-semibold rounded-lg transition"
            >
              {loading ? 'Checking...' : 'Continue'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-[var(--color-muted)]">
            <p>Only UBC students and staff can access this resource.</p>
            <p className="mt-1 text-xs">This checks the email domain only. It does not verify mailbox ownership.</p>
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/"
              className="text-sm text-[var(--ams-royal-blue)] hover:underline"
            >
              &larr; Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
