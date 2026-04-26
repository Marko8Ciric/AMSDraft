import { NextResponse } from 'next/server'
import {
  getRoleForEmail,
  isAllowedEmail,
  normalizeEmail,
  SESSION_EMAIL_COOKIE,
  SESSION_ROLE_COOKIE,
} from '@/lib/session'

export async function POST(request: Request) {
  const { email } = (await request.json()) as { email?: string }

  if (!email || !isAllowedEmail(email)) {
    return NextResponse.json(
      { error: 'Please use a UBC email address (@student.ubc.ca or @ubc.ca).' },
      { status: 400 }
    )
  }

  const normalizedEmail = normalizeEmail(email)
  const role = getRoleForEmail(normalizedEmail)
  const response = NextResponse.json({ ok: true, role })

  response.cookies.set(SESSION_EMAIL_COOKIE, normalizedEmail, {
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30,
  })

  response.cookies.set(SESSION_ROLE_COOKIE, role, {
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30,
  })

  return response
}
