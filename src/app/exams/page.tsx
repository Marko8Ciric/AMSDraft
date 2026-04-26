import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ExamFilters } from './ExamFilters'
import { ExamList } from './ExamList'
import { ExamType, ExamWithCourse, Term } from '@/types/database'
import { createClient } from '@/lib/supabase/server'

export default async function ExamsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const supabase = await createClient()

  const courseFilter = typeof params.course === 'string' ? params.course.trim() : undefined
  const yearFilter = typeof params.year === 'string' ? parseInt(params.year, 10) : undefined
  const termFilter = typeof params.term === 'string' ? params.term : undefined
  const typeFilter = typeof params.type === 'string' ? params.type : undefined

  let courseIds: string[] | null = null

  if (courseFilter) {
    const { data: matchingCourses } = await supabase
      .from('courses')
      .select('id')
      .ilike('code', `%${courseFilter}%`)

    courseIds = (matchingCourses ?? []).map((course) => course.id)
  }

  let query = supabase
    .from('exams')
    .select('*, courses(*)')
    .eq('is_active', true)
    .order('year', { ascending: false })
    .order('uploaded_at', { ascending: false })

  if (courseIds) {
    if (courseIds.length === 0) {
      query = query.in('course_id', ['00000000-0000-0000-0000-000000000000'])
    } else {
      query = query.in('course_id', courseIds)
    }
  }

  if (Number.isInteger(yearFilter)) {
    query = query.eq('year', yearFilter as number)
  }

  if (termFilter) {
    query = query.eq('term', termFilter as Term)
  }

  if (typeFilter) {
    query = query.eq('exam_type', typeFilter as ExamType)
  }

  const [{ data: exams }, { data: courses }, { data: yearsData }] = await Promise.all([
    query,
    supabase.from('courses').select('id, code, title').order('code'),
    supabase
      .from('exams')
      .select('year')
      .eq('is_active', true)
      .order('year', { ascending: false }),
  ])

  const years = Array.from(new Set((yearsData ?? []).map((exam) => exam.year)))

  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Browse Exams</h1>
            <p className="text-[var(--color-muted)]">
              Search and filter past exams by course, year, term, or type.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <ExamFilters
                courses={courses ?? []}
                years={years}
                currentFilters={{
                  course: courseFilter,
                  year: yearFilter,
                  term: termFilter,
                  type: typeFilter,
                }}
              />
            </div>

            <div className="lg:col-span-3">
              <ExamList exams={(exams ?? []) as ExamWithCourse[]} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
