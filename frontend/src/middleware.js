import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  const userCookie = request.cookies.get('user')?.value

  let user = null
  try {
    user = userCookie ? JSON.parse(userCookie) : null
  } catch (e) {
    user = null
  }

  const isPublicRoute =
    pathname === '/' ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/register' || pathname.startsWith('forgot-password'))

  if (isPublicRoute) {
    return NextResponse.next()
  }

  if (!user) {
    return NextResponse.redirect(new URL('/login', request.url))
  }


  const role = user?.employees?.role
  // The .some() method is a JavaScript array function that tests whether at least one element in the array
  // passes the test implemented by the provided function
  const isEmployeeRoute = ['/admin', '/manager', '/service-agent', '/user'].some(path => pathname.startsWith(path))

  if (isEmployeeRoute) {
    // If logged in but not an employee, kick back to home
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url))
    }


    if (pathname.startsWith('/admin') && role !== 'admin') {
      if (role === 'manager') {
        return NextResponse.redirect(new URL('/manager', request.url))
      } else if (role === 'service_agent') {
        return NextResponse.redirect(new URL('/service-agent', request.url))
      } else {
        return NextResponse.redirect(new URL('/', request.url))
      }
    }

    if (pathname.startsWith('/manager') && role !== 'manager') {
      if (role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url))
      } else if (role === 'service_agent') {
        return NextResponse.redirect(new URL('/service-agent', request.url))
      } else {
        return NextResponse.redirect(new URL('/', request.url))
      }
    }

    if (pathname.startsWith('/service-agent') && role !== 'service_agent') {
      if (role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url))
      } else if (role === 'manager') {
        return NextResponse.redirect(new URL('/manager', request.url))
      } else {
        return NextResponse.redirect(new URL('/', request.url))
      }
    }
  }

  // 6. ALL OTHER ROUTES (User routes like /booked-token)
  // If we got here, the user is logged in and the route is allowed
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/manager/:path*', '/service-agent/:path*' , '/user/:path*']
}
