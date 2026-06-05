import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Next.js 16: the "middleware" file convention was renamed to "proxy".
// Note: this only checks for a token's presence (it can't read emailVerified
// from the cookie). The real verification gate lives in app/app/layout.tsx,
// which redirects unverified users to /verify-email.
export function proxy(request: NextRequest) {
  const token = request.cookies.get("nomad_token")?.value
  // /app and /verify-email are logged-in-only — bounce to /signin without a token.
  const path = request.nextUrl.pathname
  if ((path.startsWith("/app") || path.startsWith("/verify-email")) && !token) {
    return NextResponse.redirect(new URL("/signin", request.url))
  }
  return NextResponse.next()
}

export const config = { matcher: ["/app/:path*", "/verify-email"] }
