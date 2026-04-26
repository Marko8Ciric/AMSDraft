'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface Course {
  id: string
  code: string
  title: string
}

interface ExamFiltersProps {
  courses: Course[]
  years: number[]
  currentFilters: {
    course?: string
    year?: number
    term?: string
    type?: string
  }
}

export function ExamFilters({ courses, years, currentFilters }: ExamFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())

      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }

      router.push(`/exams?${params.toString()}`)
    },
    [router, searchParams]
  )

  const clearFilters = () => {
    router.push('/exams')
  }

  const hasFilters = Object.values(currentFilters).some(Boolean)

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">Filters</h2>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[var(--ams-royal-blue)] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <p className="text-sm text-[var(--color-muted)]">
        Search across {courses.length} course{courses.length !== 1 ? 's' : ''}.
      </p>

      {/* Course Filter */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-muted)] mb-2">
          Course Code
        </label>
        <input
          type="text"
          placeholder="e.g., MATH 100"
          defaultValue={currentFilters.course || ''}
          onChange={(e) => updateFilter('course', e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        />
      </div>

      {/* Year Filter */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-muted)] mb-2">
          Year
        </label>
        <select
          value={currentFilters.year || ''}
          onChange={(e) => updateFilter('year', e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        >
          <option value="">All years</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Term Filter */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-muted)] mb-2">
          Term
        </label>
        <select
          value={currentFilters.term || ''}
          onChange={(e) => updateFilter('term', e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        >
          <option value="">All terms</option>
          <option value="W1">Winter Term 1 (W1)</option>
          <option value="W2">Winter Term 2 (W2)</option>
          <option value="S1">Summer Term 1 (S1)</option>
          <option value="S2">Summer Term 2 (S2)</option>
        </select>
      </div>

      {/* Exam Type Filter */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-muted)] mb-2">
          Exam Type
        </label>
        <select
          value={currentFilters.type || ''}
          onChange={(e) => updateFilter('type', e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        >
          <option value="">All types</option>
          <option value="midterm">Midterm</option>
          <option value="final">Final</option>
          <option value="quiz">Quiz</option>
          <option value="practice">Practice</option>
        </select>
      </div>
    </div>
  )
}
