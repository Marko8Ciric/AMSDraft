import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { UploadForm } from './UploadForm'
import { SESSION_EMAIL_COOKIE } from '@/lib/session'

export default async function UploadPage() {
  const supabase = await createClient()
  const cookieStore = await cookies()
  const userEmail = cookieStore.get(SESSION_EMAIL_COOKIE)?.value ?? ''

  const { data: courses } = await supabase
    .from('courses')
    .select('id, code, title')
    .order('code')

  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--color-surface)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="mb-6">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link
                  href="/admin"
                  className="text-[var(--ams-royal-blue)] hover:underline"
                >
                  Admin
                </Link>
              </li>
              <li className="text-[var(--color-muted)]">/</li>
              <li className="text-[var(--color-muted)]">Upload Exam</li>
            </ol>
          </nav>

          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-[var(--color-border)]">
              <h1 className="text-2xl font-bold">Upload New Exam</h1>
              <p className="text-[var(--color-muted)] mt-1">
                Upload a past exam PDF and fill in the metadata.
              </p>
            </div>
            <div className="p-6">
              <UploadForm courses={courses || []} userEmail={userEmail} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
