import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { AdminExamList } from './AdminExamList'
import { ExamWithCourse } from '@/types/database'

export default async function AdminPage() {
  const supabase = await createClient()

  const [{ data: exams }, { count: totalCourses }, { count: totalDownloads }] = await Promise.all([
    supabase
      .from('exams')
      .select('*, courses(id, code, title)')
      .order('uploaded_at', { ascending: false }),
    supabase.from('courses').select('*', { count: 'exact', head: true }),
    supabase.from('download_logs').select('*', { count: 'exact', head: true }),
  ])

  const examRows = (exams ?? []) as ExamWithCourse[]
  const totalExams = examRows.filter((exam) => exam.is_active).length

  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-[var(--color-muted)]">
                Manage exams, courses, and uploads.
              </p>
            </div>
            <Link
              href="/admin/upload"
              className="inline-flex items-center px-4 py-2 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-dark-navy)] text-white font-semibold rounded-lg transition"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Upload New Exam
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-[var(--color-muted)]">Active Exams</div>
              <div className="text-3xl font-bold text-[var(--ams-dark-navy)]">{totalExams}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-[var(--color-muted)]">Total Courses</div>
              <div className="text-3xl font-bold text-[var(--ams-dark-navy)]">{totalCourses ?? 0}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-sm text-[var(--color-muted)]">Total Downloads</div>
              <div className="text-3xl font-bold text-[var(--ams-dark-navy)]">{totalDownloads ?? 0}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <Link
              href="/admin/courses"
              className="flex items-center gap-4 bg-white rounded-lg shadow p-6 hover:shadow-md transition"
            >
              <div className="w-12 h-12 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[var(--ams-royal-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Manage Courses</h3>
                <p className="text-sm text-[var(--color-muted)]">Add or edit course information</p>
              </div>
            </Link>
            <Link
              href="/admin/upload"
              className="flex items-center gap-4 bg-white rounded-lg shadow p-6 hover:shadow-md transition"
            >
              <div className="w-12 h-12 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[var(--ams-royal-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Upload Exams</h3>
                <p className="text-sm text-[var(--color-muted)]">Upload new exam PDFs</p>
              </div>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-[var(--color-border)]">
              <h2 className="font-semibold text-lg">All Exams</h2>
            </div>
            <AdminExamList exams={examRows} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
