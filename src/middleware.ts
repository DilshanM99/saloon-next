import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || "super-secret-key-that-is-at-least-32-characters-long"
);

export async function middleware(request: NextRequest) {
  // 1. Get the token from secure cookies
  const token = request.cookies.get("auth-token")?.value;

  // 2. Intercept admin routes
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!token) {
      // Redirect to login if token is missing
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      // Verify signature
      await jwtVerify(token, SECRET_KEY);
      return NextResponse.next(); // Proceed to page
    } catch {
      // If signature is invalid (tampered or expired), clear cookie and redirect
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("auth-token");
      return response;
    }
  }

  return NextResponse.next();
}

// Ensure the middleware runs only on /admin pages
export const config = {
  matcher: ["/admin/:path*"],
};
