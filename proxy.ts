import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken, sessionCookieName } from "@/lib/session";

const PUBLIC_PATHS = ["/unlock"];

function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.match(/\.(?:svg|png|jpg|jpeg|gif|webp|ico)$/)
  ) {
    return NextResponse.next();
  }

  const unlocked = await verifySessionToken(request.cookies.get(sessionCookieName)?.value);

  if (!unlocked && !isPublicPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/unlock";
    return NextResponse.redirect(url);
  }

  if (unlocked && pathname === "/unlock") {
    const url = request.nextUrl.clone();
    url.pathname = "/recipes";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image).*)"],
};
