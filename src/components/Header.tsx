import Link from 'next/link'
import { cookies } from 'next/headers'
import {
  getRoleForEmail,
  isAllowedEmail,
  SESSION_EMAIL_COOKIE,
} from '@/lib/session'
import { SignOutButton } from './SignOutButton'

export async function Header() {
  const cookieStore = await cookies()
  const email = cookieStore.get(SESSION_EMAIL_COOKIE)?.value ?? null
  const isSignedIn = !!email && isAllowedEmail(email)
  const isAdmin = isSignedIn && getRoleForEmail(email) === 'admin'

  return (
    <header className="bg-[var(--ams-dark-navy)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-display text-xl font-bold">
              AMS Exam Database
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            {isSignedIn ? (
              <>
                <Link
                  href="/exams"
                  className="text-white/90 hover:text-white transition"
                >
                  Browse Exams
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="text-white/90 hover:text-white transition"
                  >
                    Admin
                  </Link>
                )}
                <SignOutButton />
              </>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-royal-blue)]/90 rounded-lg transition"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
