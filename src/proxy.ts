import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/** Last path segment has a file extension (public/ assets, e.g. icon.png). */
function isPublicAsset(pathname: string) {
  const segment = pathname.split("/").pop() ?? "";
  return /\.[a-z0-9]+$/i.test(segment);
}

// 'unsafe-inline' in script-src is required for Next.js App Router hydration
// bootstrapping and JSON-LD script tags. The proper upgrade path is nonces.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "media-src 'self'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  // grid.aliskeps.com: the GB grid pipeline's status file, read by its project row.
  "connect-src 'self' https://grid.aliskeps.com",
  "upgrade-insecure-requests",
].join("; ");

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (request.nextUrl.hostname === "www.aliskeps.com") {
    const url = request.nextUrl.clone();
    url.hostname = "aliskeps.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 301);
  }

  if (isPublicAsset(pathname)) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
