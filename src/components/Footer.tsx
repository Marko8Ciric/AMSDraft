import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[var(--color-muted)]">
            &copy; {new Date().getFullYear()} AMS of UBC. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm">
            <Link
              href="mailto:communications@ams.ubc.ca"
              className="text-[var(--ams-royal-blue)] hover:underline"
            >
              Report a Problem
            </Link>
            <Link
              href="https://www.ams.ubc.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ams-royal-blue)] hover:underline"
            >
              AMS Website
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
