import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { CourseForm } from './CourseForm'
import { CourseList } from './CourseList'

export default async function CoursesPage() {
  const supabase = await createClient()

  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .order('code')

  return (
    <>
      <Header />
      <main className="flex-1 bg-[var(--color-surface)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
              <li className="text-[var(--color-muted)]">Manage Courses</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-[var(--color-border)]">
                  <h2 className="font-semibold text-lg">Add New Course</h2>
                </div>
                <div className="p-6">
                  <CourseForm />
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-[var(--color-border)]">
                  <h2 className="font-semibold text-lg">All Courses</h2>
                  <p className="text-sm text-[var(--color-muted)]">
                    {courses?.length || 0} courses in the database
                  </p>
                </div>
                <CourseList courses={courses || []} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
