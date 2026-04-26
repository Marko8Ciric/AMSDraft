'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface Course {
  id: string
  code: string
  title: string
}

interface UploadFormProps {
  courses: Course[]
  userEmail: string
}

export function UploadForm({ courses, userEmail }: UploadFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [formData, setFormData] = useState({
    courseId: '',
    year: new Date().getFullYear(),
    term: 'W1' as 'W1' | 'W2' | 'S1' | 'S2',
    examType: 'midterm' as 'midterm' | 'final' | 'quiz' | 'practice',
    instructor: '',
    hasSolutions: false,
  })

  const [examFile, setExamFile] = useState<File | null>(null)
  const [answerKeyFile, setAnswerKeyFile] = useState<File | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    if (!examFile) {
      setMessage({ type: 'error', text: 'Please select an exam file to upload.' })
      setLoading(false)
      return
    }

    if (!formData.courseId) {
      setMessage({ type: 'error', text: 'Please select a course.' })
      setLoading(false)
      return
    }

    const supabase = createClient()

    try {
      // Get course code for filename
      const course = courses.find(c => c.id === formData.courseId)
      const courseCode = course?.code.replace(/\s+/g, '') || 'UNKNOWN'

      // Upload exam file
      const examFileName = `${courseCode}-${formData.year}${formData.term}-${formData.examType}-${Date.now()}.pdf`
      const { data: examUpload, error: examUploadError } = await supabase.storage
        .from('exams')
        .upload(examFileName, examFile)

      if (examUploadError) throw examUploadError

      // Upload answer key if provided
      let answerKeyPath: string | null = null
      if (answerKeyFile) {
        const answerKeyFileName = `${courseCode}-${formData.year}${formData.term}-${formData.examType}-answers-${Date.now()}.pdf`
        const { data: answerUpload, error: answerUploadError } = await supabase.storage
          .from('exams')
          .upload(answerKeyFileName, answerKeyFile)

        if (answerUploadError) throw answerUploadError

        answerKeyPath = answerUpload.path
      }

      // Create exam record
      const { error: insertError } = await supabase.from('exams').insert({
        course_id: formData.courseId,
        year: formData.year,
        term: formData.term,
        exam_type: formData.examType,
        instructor: formData.instructor || null,
        file_url: examUpload.path,
        answer_key_url: answerKeyPath,
        has_solutions: formData.hasSolutions,
        uploaded_by: userEmail,
      })

      if (insertError) throw insertError

      setMessage({ type: 'success', text: 'Exam uploaded successfully!' })

      // Reset form
      setFormData({
        courseId: '',
        year: new Date().getFullYear(),
        term: 'W1',
        examType: 'midterm',
        instructor: '',
        hasSolutions: false,
      })
      setExamFile(null)
      setAnswerKeyFile(null)

      // Redirect after a short delay
      setTimeout(() => router.push('/admin'), 1500)
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to upload exam.',
      })
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Course Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Course <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.courseId}
          onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
          required
          className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        >
          <option value="">Select a course...</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.code} - {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Year and Term */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Year <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1990"
            max="2100"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
            required
            className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Term <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.term}
            onChange={(e) => setFormData({ ...formData, term: e.target.value as typeof formData.term })}
            required
            className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
          >
            <option value="W1">Winter Term 1 (W1)</option>
            <option value="W2">Winter Term 2 (W2)</option>
            <option value="S1">Summer Term 1 (S1)</option>
            <option value="S2">Summer Term 2 (S2)</option>
          </select>
        </div>
      </div>

      {/* Exam Type */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Exam Type <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.examType}
          onChange={(e) => setFormData({ ...formData, examType: e.target.value as typeof formData.examType })}
          required
          className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        >
          <option value="midterm">Midterm</option>
          <option value="final">Final</option>
          <option value="quiz">Quiz</option>
          <option value="practice">Practice</option>
        </select>
      </div>

      {/* Instructor */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Instructor (optional)
        </label>
        <input
          type="text"
          value={formData.instructor}
          onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
          placeholder="e.g., Dr. Smith"
          className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent"
        />
      </div>

      {/* Exam File Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Exam PDF <span className="text-red-500">*</span>
        </label>
        <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-6 text-center">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setExamFile(e.target.files?.[0] || null)}
            className="hidden"
            id="exam-file"
          />
          <label
            htmlFor="exam-file"
            className="cursor-pointer"
          >
            {examFile ? (
              <div className="flex items-center justify-center gap-2 text-[var(--ams-royal-blue)]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>{examFile.name}</span>
              </div>
            ) : (
              <div>
                <svg className="w-12 h-12 mx-auto text-[var(--color-muted)] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <p className="text-[var(--color-muted)]">
                  Click to upload exam PDF
                </p>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Answer Key File Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Answer Key PDF (optional)
        </label>
        <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-6 text-center">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setAnswerKeyFile(e.target.files?.[0] || null)}
            className="hidden"
            id="answer-file"
          />
          <label
            htmlFor="answer-file"
            className="cursor-pointer"
          >
            {answerKeyFile ? (
              <div className="flex items-center justify-center gap-2 text-[var(--ams-royal-blue)]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>{answerKeyFile.name}</span>
              </div>
            ) : (
              <div>
                <p className="text-[var(--color-muted)]">
                  Click to upload answer key PDF
                </p>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Has Solutions Checkbox */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="has-solutions"
          checked={formData.hasSolutions}
          onChange={(e) => setFormData({ ...formData, hasSolutions: e.target.checked })}
          className="w-4 h-4 text-[var(--ams-royal-blue)] rounded focus:ring-[var(--ams-royal-blue)]"
        />
        <label htmlFor="has-solutions" className="text-sm">
          Exam includes solutions
        </label>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`p-4 rounded-lg text-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Submit Button */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 py-3 px-4 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-dark-navy)] text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Uploading...' : 'Upload Exam'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 bg-[var(--color-surface)] hover:bg-[var(--color-border)] text-[var(--color-text)] font-semibold rounded-lg transition"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
