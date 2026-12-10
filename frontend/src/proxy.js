
import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  console.log("PROXY RUNNING:", pathname);

  const userCookie = request.cookies.get("user");
  let user = null;

  if (userCookie?.value) {
    try {
      user = JSON.parse(userCookie.value);
    } catch {
      user = null;
    }
  }

  // All admin pages: Only Admin
  if (pathname.startsWith("/admin")) {
    if (!user || user.role !== "Admin") {
      return NextResponse.redirect(
        new URL("/login", request.url)
      );
    }
  }

  // Travel Agent pages: Only Agent
  const agentRoutes = [
    "/travel-agents",
    "/travel-agents-documents",
    "/travel-agents-photo-gallery",
  ];

  if (
    agentRoutes.some(
      (route) =>
        pathname === route ||
        pathname.startsWith(`${route}/`)
    )
  ) {
    if (!user || user.role !== "Agent") {
      return NextResponse.redirect(
        new URL("/login", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/travel-agents/:path*",
    "/travel-agents-documents/:path*",
    "/travel-agents-photo-gallery/:path*",
  ],
};
