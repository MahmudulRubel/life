import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // ── Security Headers ──
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload",
  );

  // ── Block /admin in production ──
  if (pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // ── Rate limit API routes (basic IP-based) ──
  if (pathname.startsWith("/api/")) {
    const ip = request.ip || request.headers.get("x-forwarded-for") || "unknown";
    const rateLimitKey = `rate_limit:${ip}`;
    const now = Date.now();
    const windowMs = 60_000; // 1 minute
    const maxRequests = 60;

    // Read current count from header (simple in-memory approach via cookies)
    const cookieValue = request.cookies.get(rateLimitKey)?.value;
    const rateData = cookieValue ? JSON.parse(cookieValue) : { count: 0, start: now };

    if (now - rateData.start > windowMs) {
      rateData.count = 0;
      rateData.start = now;
    }

    rateData.count += 1;

    if (rateData.count > maxRequests) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    response.cookies.set(rateLimitKey, JSON.stringify(rateData), {
      maxAge: 60,
      httpOnly: true,
    });

    // ── CORS for API routes ──
    const origin = request.headers.get("origin");
    const allowedOrigins = ["https://www.lifetimedealreview.xyz", "https://lifetimedealreview.xyz", "http://localhost:3000"];
    if (origin && allowedOrigins.includes(origin)) {
      response.headers.set("Access-Control-Allow-Origin", origin);
    }
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  }

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files, images, and SEO-critical files
    "/((?!_next/static|_next/image|favicon.ico|robots\\.txt|sitemap\\.xml|site\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
