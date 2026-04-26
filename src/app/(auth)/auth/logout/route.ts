import { NextResponse } from 'next/server'
import { SESSION_EMAIL_COOKIE, SESSION_ROLE_COOKIE } from '@/lib/session'

export async function POST() {
  const response = NextResponse.json({ ok: true })

  response.cookies.set(SESSION_EMAIL_COOKIE, '', {
    path: '/',
    maxAge: 0,
  })

  response.cookies.set(SESSION_ROLE_COOKIE, '', {
    path: '/',
    maxAge: 0,
  })

  return response
}
