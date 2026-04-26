'use client'

import { ExamWithCourse, Database } from '@/types/database'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { getStoragePath } from '@/lib/supabase/storage'

type ExamUpdate = Database['public']['Tables']['exams']['Update']

interface AdminExamListProps {
  exams: ExamWithCourse[]
}

const examTypeLabels: Record<string, string> = {
  midterm: 'Midterm',
  final: 'Final',
  quiz: 'Quiz',
  practice: 'Practice',
}

const termLabels: Record<string, string> = {
  W1: 'W1',
  W2: 'W2',
  S1: 'S1',
  S2: 'S2',
}

export function AdminExamList({ exams }: AdminExamListProps) {
  const router = useRouter()

  const openExamFile = async (fileValue: string) => {
    const supabase = createClient()
    const path = getStoragePath(fileValue)

    if (!path) return

    const { data, error } = await supabase.storage
      .from('exams')
      .createSignedUrl(path, 60 * 10)

    if (!error && data?.signedUrl) {
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
      return
    }

    if (fileValue.startsWith('http')) {
      window.open(fileValue, '_blank', 'noopener,noreferrer')
    }
  }

  const toggleActive = async (examId: string, currentStatus: boolean) => {
    const supabase = createClient()
    const update: ExamUpdate = { is_active: !currentStatus }
    await supabase
      .from('exams')
      .update(update)
      .eq('id', examId)

    router.refresh()
  }

  if (exams.length === 0) {
    return (
      <div className="p-8 text-center text-[var(--color-muted)]">
        No exams uploaded yet. Click &quot;Upload New Exam&quot; to get started.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left text-sm text-[var(--color-muted)] bg-[var(--color-surface)]">
            <th className="px-6 py-3 font-medium">Course</th>
            <th className="px-6 py-3 font-medium">Year/Term</th>
            <th className="px-6 py-3 font-medium">Type</th>
            <th className="px-6 py-3 font-medium">Status</th>
            <th className="px-6 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {exams.map((exam) => (
            <tr key={exam.id} className="hover:bg-[var(--color-surface)]/50">
              <td className="px-6 py-4">
                <div className="font-medium">{exam.courses?.code}</div>
                <div className="text-sm text-[var(--color-muted)] truncate max-w-xs">
                  {exam.courses?.title}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="font-mono text-sm">
                  {exam.year} {termLabels[exam.term]}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--ams-royal-blue)]/10 text-[var(--ams-royal-blue)]">
                  {examTypeLabels[exam.exam_type]}
                </span>
              </td>
              <td className="px-6 py-4">
                {exam.is_active ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    Inactive
                  </span>
                )}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openExamFile(exam.file_url)}
                    className="p-2 text-[var(--color-muted)] hover:text-[var(--ams-royal-blue)] transition"
                    title="View PDF"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => toggleActive(exam.id, exam.is_active)}
                    className={`p-2 transition ${
                      exam.is_active
                        ? 'text-[var(--color-muted)] hover:text-red-600'
                        : 'text-[var(--color-muted)] hover:text-green-600'
                    }`}
                    title={exam.is_active ? 'Deactivate' : 'Activate'}
                  >
                    {exam.is_active ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
