import { NextResponse, type NextRequest } from 'next/server'
import {
  getRoleForEmail,
  isAllowedEmail,
  SESSION_EMAIL_COOKIE,
  SESSION_ROLE_COOKIE,
} from '@/lib/session'

export async function proxy(request: NextRequest) {
  const email = request.cookies.get(SESSION_EMAIL_COOKIE)?.value
  const role = request.cookies.get(SESSION_ROLE_COOKIE)?.value
  const pathname = request.nextUrl.pathname

  const isProtectedPath = pathname.startsWith('/exams') || pathname.startsWith('/admin')

  if (!isProtectedPath) {
    return NextResponse.next()
  }

  if (!email || !isAllowedEmail(email)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(url)
  }

  if (pathname.startsWith('/admin')) {
    const effectiveRole = role === 'admin' ? 'admin' : getRoleForEmail(email)

    if (effectiveRole !== 'admin') {
      const url = request.nextUrl.clone()
      url.pathname = '/exams'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
