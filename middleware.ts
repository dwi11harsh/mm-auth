import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET); // Use your JWT secret key

export default async function middleware(request: NextRequest) {
  const cookie = cookies().get("__session_token")?.value;

  if (cookie) {
    try {
      const { payload } = await jwtVerify(cookie, secretKey);
      if (payload.is_admin) {
        if (request.nextUrl.pathname === "/") {
          const url = new URL("/dashboard", request.url);
          return NextResponse.redirect(url);
        }
        return NextResponse.next();
      }
    } catch (err) {
      const url = new URL("/", request.url);
      return NextResponse.redirect(url);
    }
  }

  if (request.nextUrl.pathname !== "/") {
    const url = new URL("/", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/api/:path*", "/create-new-user", "/"],
};
