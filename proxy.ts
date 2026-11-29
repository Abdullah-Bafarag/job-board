import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    const host = (request.headers.get('host') ?? "").toLowerCase();

    const url = request.nextUrl;

    const pathname = url.pathname;

    console.log(`Proxy request: ${host} ${pathname}`);

    const isAdminHost = host.includes(
      "job-board-blush-sigma-admin.vercel.app",
    );
    if (isAdminHost) {
        console.log("[isAdminHost] Redirecting to dashboard page");
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    const isMainDomain = host.includes("job-board-blush-sigma.vercel.app");
    if (isMainDomain && pathname.includes('/dashboard')) {
        console.log("[isMainDomain] Redirecting to home page");
        return NextResponse.redirect(new URL("/", request.url),);
    }

    return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|sw\\.js).*)"],
};