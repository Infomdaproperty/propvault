import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const { pathname } = req.nextUrl
  const isAuthPage = pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")
  const isDashboard =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/properties") ||
    pathname.startsWith("/tenants") ||
    pathname.startsWith("/compliance") ||
    pathname.startsWith("/expenses")

  if (isDashboard && !isLoggedIn) return NextResponse.redirect(new URL("/sign-in", req.url))
  if (isAuthPage && isLoggedIn) return NextResponse.redirect(new URL("/dashboard", req.url))
  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
