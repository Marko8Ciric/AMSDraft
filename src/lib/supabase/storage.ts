import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

const STORAGE_PUBLIC_SEGMENT = '/storage/v1/object/public/exams/'
const STORAGE_SIGNED_SEGMENT = '/storage/v1/object/sign/exams/'

function normalizeStoragePath(path: string): string {
  return path.replace(/^\/+/, '')
}

export function getStoragePath(value: string | null): string | null {
  if (!value) return null

  if (!value.startsWith('http')) {
    return normalizeStoragePath(value)
  }

  try {
    const url = new URL(value)
    const pathname = url.pathname

    if (pathname.includes(STORAGE_PUBLIC_SEGMENT)) {
      return normalizeStoragePath(pathname.split(STORAGE_PUBLIC_SEGMENT)[1] ?? '')
    }

    if (pathname.includes(STORAGE_SIGNED_SEGMENT)) {
      return normalizeStoragePath(pathname.split(STORAGE_SIGNED_SEGMENT)[1] ?? '')
    }
  } catch {
    return value
  }

  return value
}

export async function createSignedFileUrl(
  supabase: SupabaseClient<Database>,
  value: string | null,
  expiresIn = 60 * 60
) {
  if (!value) return null

  const path = getStoragePath(value)

  if (!path) return null

  const { data, error } = await supabase.storage
    .from('exams')
    .createSignedUrl(path, expiresIn)

  if (error) {
    return value.startsWith('http') ? value : null
  }

  return data.signedUrl
}
