import { console } from "inspector";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const pathname = request.nextUrl.pathname;
  const url = request.nextUrl;
  // const adminHost = "job-board-blush-sigma-admin.vercel.app";
  // const clientHost = "job-board-blush-sigma.vercel.app";

  const isAdminHost = host === "job-board-blush-sigma-admin.vercel.app";
  if (isAdminHost && pathname.startsWith("/dashboard")) {
    console.log("[isAdminHost] Redirecting to dashboard");
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const isClientHost = host === "job-board-blush-sigma.vercel.app";
  if (isClientHost && pathname.startsWith("/dashboard")) {
    console.log("[isClientHost] Redirecting to home");
    return NextResponse.redirect(new URL("/", request.url));
  }
 

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon\\.ico|sw\\.js).*)"],
};
