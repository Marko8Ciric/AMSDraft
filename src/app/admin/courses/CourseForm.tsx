'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function CourseForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [formData, setFormData] = useState({
    code: '',
    title: '',
    department: '',
    faculty: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const supabase = createClient()

    const { error } = await supabase.from('courses').insert({
      code: formData.code.toUpperCase().trim(),
      title: formData.title.trim(),
      department: formData.department.trim(),
      faculty: formData.faculty.trim(),
    })

    if (error) {
      if (error.code === '23505') {
        setMessage({ type: 'error', text: 'A course with this code already exists.' })
      } else {
        setMessage({ type: 'error', text: error.message })
      }
    } else {
      setMessage({ type: 'success', text: 'Course added successfully!' })
      setFormData({ code: '', title: '', department: '', faculty: '' })
      router.refresh()
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">
          Course Code <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.code}
          onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          placeholder="e.g., MATH 100"
          required
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g., Differential Calculus"
          required
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Department <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.department}
          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          placeholder="e.g., Mathematics"
          required
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Faculty <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.faculty}
          onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
          placeholder="e.g., Science"
          required
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--ams-royal-blue)] focus:border-transparent text-sm"
        />
      </div>

      {message && (
        <div
          className={`p-3 rounded-lg text-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 px-4 bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-dark-navy)] text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        {loading ? 'Adding...' : 'Add Course'}
      </button>
    </form>
  )
}
