import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[var(--ams-dark-navy)] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              AMS Exam Database
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Access past exams from UBC courses. A free resource brought to you
              by AMS Tutoring.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center px-6 py-3 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-royal-blue)]/90 text-white font-semibold rounded-lg transition"
            >
              Sign in with your UBC email
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              How it works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[var(--ams-royal-blue)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Sign in with UBC email</h3>
                <p className="text-[var(--color-muted)]">
                  Use your @student.ubc.ca or @ubc.ca email to access the exam archive.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[var(--ams-royal-blue)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Search & filter</h3>
                <p className="text-[var(--color-muted)]">
                  Find exams by course code, year, term, or exam type.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[var(--ams-royal-blue)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Download & study</h3>
                <p className="text-[var(--color-muted)]">
                  Download exam PDFs and answer keys to help you prepare.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[var(--color-surface)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to ace your exams?</h2>
            <p className="text-[var(--color-muted)] mb-6">
              Join thousands of UBC students using the AMS Exam Database to prepare.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center px-6 py-3 bg-[var(--ams-warm-red)] hover:bg-[var(--ams-warm-red)]/90 text-white font-semibold rounded-lg transition"
            >
              Get Started
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
