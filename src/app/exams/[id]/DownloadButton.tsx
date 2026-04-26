'use client'

import { createClient } from '@/lib/supabase/client'

interface DownloadButtonProps {
  examId: string
  fileUrl: string
  label: string
  primary?: boolean
  userEmail?: string | null
}

export function DownloadButton({
  examId,
  fileUrl,
  label,
  primary = false,
  userEmail,
}: DownloadButtonProps) {
  const handleDownload = async () => {
    const supabase = createClient()

    if (userEmail) {
      await supabase.from('download_logs').insert({
        exam_id: examId,
        user_email: userEmail,
      })
    }

    window.open(fileUrl, '_blank')
  }

  return (
    <button
      onClick={handleDownload}
      className={`
        inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition
        ${
          primary
            ? 'bg-[var(--ams-royal-blue)] hover:bg-[var(--ams-dark-navy)] text-white'
            : 'bg-[var(--color-surface)] hover:bg-[var(--color-border)] text-[var(--color-text)]'
        }
      `}
    >
      <svg
        className="w-5 h-5 mr-2"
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
      {label}
    </button>
  )
}
