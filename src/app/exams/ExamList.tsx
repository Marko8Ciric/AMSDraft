import Link from 'next/link'
import { ExamWithCourse } from '@/types/database'

interface ExamListProps {
  exams: ExamWithCourse[]
}

const examTypeLabels: Record<string, string> = {
  midterm: 'Midterm',
  final: 'Final',
  quiz: 'Quiz',
  practice: 'Practice',
}

const termLabels: Record<string, string> = {
  W1: 'Winter 1',
  W2: 'Winter 2',
  S1: 'Summer 1',
  S2: 'Summer 2',
}

export function ExamList({ exams }: ExamListProps) {
  if (exams.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <svg
          className="w-16 h-16 mx-auto text-[var(--color-muted)] mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h3 className="text-lg font-semibold mb-2">No exams found</h3>
        <p className="text-[var(--color-muted)]">
          Try adjusting your filters or check back later for more exams.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--color-muted)]">
        {exams.length} exam{exams.length !== 1 ? 's' : ''} found
      </p>

      <div className="grid gap-4">
        {exams.map((exam) => (
          <Link
            key={exam.id}
            href={`/exams/${exam.id}`}
            className="block bg-white rounded-lg shadow hover:shadow-md transition p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                {/* Course Info */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm text-[var(--ams-royal-blue)] font-medium">
                    {exam.courses?.code}
                  </span>
                  <span className="text-[var(--color-muted)]">&middot;</span>
                  <span className="text-sm text-[var(--color-muted)]">
                    {exam.year} {termLabels[exam.term]}
                  </span>
                </div>

                {/* Course Title */}
                <h3 className="font-semibold text-lg mb-2 truncate">
                  {exam.courses?.title}
                </h3>

                {/* Exam Details */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--ams-royal-blue)]/10 text-[var(--ams-royal-blue)]">
                    {examTypeLabels[exam.exam_type]}
                  </span>

                  {exam.has_solutions && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Solutions included
                    </span>
                  )}

                  {exam.instructor && (
                    <span className="text-sm text-[var(--color-muted)]">
                      {exam.instructor}
                    </span>
                  )}
                </div>
              </div>

              {/* Download Icon */}
              <div className="flex-shrink-0">
                <svg
                  className="w-6 h-6 text-[var(--color-muted)]"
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
