import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { createSignedFileUrl } from '@/lib/supabase/storage'
import { DownloadButton } from './DownloadButton'
import { Course, ExamWithCourse } from '@/types/database'
import { SESSION_EMAIL_COOKIE } from '@/lib/session'

const examTypeLabels: Record<string, string> = {
  midterm: 'Midterm',
  final: 'Final',
  quiz: 'Quiz',
  practice: 'Practice',
}

const termLabels: Record<string, string> = {
  W1: 'Winter Term 1',
  W2: 'Winter Term 2',
  S1: 'Summer Term 1',
  S2: 'Summer Term 2',
}

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const cookieStore = await cookies()
  const userEmail = cookieStore.get(SESSION_EMAIL_COOKIE)?.value ?? null

  const { data: examData } = await supabase
    .from('exams')
    .select('*, courses(*)')
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle()

  const exam = examData as ExamWithCourse | null

  if (!exam || !exam.courses) {
    notFound()
  }

  const course = exam.courses as Course

  const [examDownloadUrl, answerKeyDownloadUrl, relatedResult] = await Promise.all([
    createSignedFileUrl(supabase, exam.file_url),
    createSignedFileUrl(supabase, exam.answer_key_url),
    supabase
      .from('exams')
      .select('id, course_id, year, term, exam_type')
      .eq('course_id', exam.course_id)
      .eq('is_active', true)
      .neq('id', exam.id)
      .order('year', { ascending: false })
      .limit(5),
  ])

  const relatedExams = relatedResult.data ?? []

  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--color-surface)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="mb-6">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/exams" className="text-[var(--ams-royal-blue)] hover:underline">
                  Exams
                </Link>
              </li>
              <li className="text-[var(--color-muted)]">/</li>
              <li className="text-[var(--color-muted)] truncate">{exam.courses.code}</li>
            </ol>
          </nav>

          <div className="bg-white rounded-lg shadow p-8">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-sm text-[var(--ams-royal-blue)] font-medium">
                  {exam.courses.code}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--ams-royal-blue)]/10 text-[var(--ams-royal-blue)]">
                  {examTypeLabels[exam.exam_type]}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{exam.courses.title}</h1>
              <p className="text-[var(--color-muted)]">
                {exam.year} {termLabels[exam.term]}
                {exam.instructor && ` · ${exam.instructor}`}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-8 p-4 bg-[var(--color-surface)] rounded-lg">
              <div>
                <dt className="text-sm text-[var(--color-muted)]">Department</dt>
                <dd className="font-medium">{course.department}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-muted)]">Faculty</dt>
                <dd className="font-medium">{course.faculty}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-muted)]">Academic Year</dt>
                <dd className="font-medium">{exam.year}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-muted)]">Solutions</dt>
                <dd className="font-medium">
                  {exam.has_solutions ? (
                    <span className="text-green-600">Included</span>
                  ) : (
                    <span className="text-[var(--color-muted)]">Not available</span>
                  )}
                </dd>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {examDownloadUrl && (
                <DownloadButton
                  examId={exam.id}
                  fileUrl={examDownloadUrl}
                  label="Download Exam"
                  primary
                  userEmail={userEmail}
                />
              )}
              {answerKeyDownloadUrl && (
                <DownloadButton
                  examId={exam.id}
                  fileUrl={answerKeyDownloadUrl}
                  label="Download Answer Key"
                  userEmail={userEmail}
                />
              )}
            </div>

            {relatedExams.length > 0 && (
              <div className="border-t border-[var(--color-border)] pt-8">
                <h2 className="font-semibold text-lg mb-4">More exams from {exam.courses.code}</h2>
                <div className="space-y-2">
                  {relatedExams.map((related) => (
                    <Link
                      key={related.id}
                      href={`/exams/${related.id}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--color-surface)] transition"
                    >
                      <span>
                        {related.year} {termLabels[related.term]} - {examTypeLabels[related.exam_type]}
                      </span>
                      <svg className="w-5 h-5 text-[var(--color-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <Link href="/exams" className="inline-flex items-center text-[var(--ams-royal-blue)] hover:underline">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to all exams
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
