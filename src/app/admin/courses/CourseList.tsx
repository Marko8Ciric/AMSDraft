'use client'

import { Course } from '@/types/database'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface CourseListProps {
  courses: Course[]
}

export function CourseList({ courses }: CourseListProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course? This will also delete all associated exams.')) {
      return
    }

    setDeletingId(courseId)
    const supabase = createClient()

    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', courseId)

    if (error) {
      alert('Failed to delete course: ' + error.message)
    } else {
      router.refresh()
    }

    setDeletingId(null)
  }

  if (courses.length === 0) {
    return (
      <div className="p-8 text-center text-[var(--color-muted)]">
        No courses added yet. Use the form to add your first course.
      </div>
    )
  }

  return (
    <div className="divide-y divide-[var(--color-border)]">
      {courses.map((course) => (
        <div
          key={course.id}
          className="p-4 hover:bg-[var(--color-surface)]/50 flex items-start justify-between gap-4"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-sm text-[var(--ams-royal-blue)] font-medium">
                {course.code}
              </span>
            </div>
            <h3 className="font-medium truncate">{course.title}</h3>
            <p className="text-sm text-[var(--color-muted)]">
              {course.department} · {course.faculty}
            </p>
          </div>
          <button
            onClick={() => handleDelete(course.id)}
            disabled={deletingId === course.id}
            className="p-2 text-[var(--color-muted)] hover:text-red-600 transition disabled:opacity-50"
            title="Delete course"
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}
