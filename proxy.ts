import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const url = request.nextUrl;
  const pathname = request.nextUrl.pathname;

  const adminHost = "job-board-blush-sigma-admin.vercel.app";
  const clientHost = "job-board-blush-sigma.vercel.app";

  // ADMIN WEBSITE
  if (host === adminHost) {
    // Only rewrite the homepage to the dashboard.
    // Do NOT rewrite /dashboard to itself.
    if (pathname === "/") {
      const destination = request.nextUrl.clone();
      destination.pathname = "/dashboard";

      return NextResponse.rewrite(destination);
    }

    return NextResponse.next();
  }

  // CLIENT WEBSITE
  if (host === clientHost) {
    // Send dashboard visitors to the separate admin website.
    

      return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|sw\\.js).*)"],
};
