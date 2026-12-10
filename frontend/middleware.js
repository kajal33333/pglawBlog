import { NextResponse } from 'next/server';

export function middleware(req) {
    const { pathname } = req.nextUrl;
    const userCookie = req.cookies.get('user');
    let user = null;
    if (userCookie) {
        try {
            user = JSON.parse(userCookie.value);
        } catch (error) {
            // If parsing fails, treat as no user token available.
            user = null;
        }
    }

    // Protect /admin routes: only allow Admin role
    if (pathname.startsWith('/admin')) {
        if (!user || user.role !== 'Admin') {
            return NextResponse.redirect(new URL('/', req.url));
        }
    }

    // Protect travel agent routes: only allow Agent role
    const travelAgentRoutes = [
        '/travel-agents',
        '/travel-agents-documents',
        '/travel-agents-photo-gallery'
    ];
    if (travelAgentRoutes.some(route => pathname.startsWith(route))) {
        if (!user || user.role !== 'Agent') {
            return NextResponse.redirect(new URL('/', req.url));
        }
    }

    // Prevent authenticated users from accessing authentication pages
    const authPages = [
        '/login',
        '/signup',
        '/forgot-password',
        '/reset-password'
    ];
    if (authPages.includes(pathname)) {
        if (user) {
            return NextResponse.redirect(new URL('/', req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/travel-agents/:path*',
        '/travel-agents-documents/:path*',
        '/travel-agents-photo-gallery/:path*',
        '/login',
        '/signup',
        '/forgot-password',
        '/reset-password'
    ],
};
