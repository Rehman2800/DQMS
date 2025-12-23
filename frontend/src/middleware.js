import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  const userCookie = request.cookies.get('user')?.value

  // 1. Safely parse the user
  let user = null
  try {
    user = userCookie ? JSON.parse(userCookie) : null
  } catch (e) {
    user = null
  }

  // 2. Define your Public Whitelist
  // Guests can access these without being logged in
  const isPublicRoute =
    pathname === '/' ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/register' || pathname.startsWith('forgot-password'))

  // 3. ALLOW GUESTS
  if (isPublicRoute) {
    return NextResponse.next()
  }

  // 4. PROTECT EVERYTHING ELSE
  // If not a public route and no user exists, send to login
  if (!user) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // 5. EMPLOYEE-ONLY FOLDERS
  const role = user?.employees?.role
  const isEmployeeRoute = ['/admin', '/manager', '/service-agent'].some(path => pathname.startsWith(path))

  if (isEmployeeRoute) {
    // If logged in but not an employee, kick back to home
    if (!user.is_employee) {
      return NextResponse.redirect(new URL('/', request.url))
    }

    // Role-specific check
    if (pathname.startsWith('/admin') && role !== 'admin') {
      if (role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url))
      } else if (role === 'manager') {
        return NextResponse.redirect(new URL('/manager', request.url))
      } else if (role === 'service-agent') {
        return NextResponse.redirect(new URL('/service-agent', request.url))
      }
    }
    if (pathname.startsWith('/manager') && role !== 'manager') {
      return NextResponse.redirect(new URL('/', request.url))
    }
    if (pathname.startsWith('/service-agent') && role !== 'service-agent') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // 6. ALL OTHER ROUTES (User routes like /booked-token)
  // If we got here, the user is logged in and the route is allowed
  return NextResponse.next()
}

export const config = {
  // Catch every route EXCEPT for internal Next.js files and static assets
  matcher: ['/admin/:path*', '/manager/:path*', '/service-agent/:path*']
}
