import { NextResponse, type NextRequest } from "next/server";

/**
 * One link for the ads, several versions behind it. Each person gets one at random and keeps it.
 * To start the 50/50 test, add "dolor" here (src/app/entrada/dolor).
 */
const VERSIONS = ["directa"];
const COOKIE = "ld-version";

export function proxy(request: NextRequest) {
  const saved = request.cookies.get(COOKIE)?.value;
  const version = saved && VERSIONS.includes(saved) ? saved : VERSIONS[Math.floor(Math.random() * VERSIONS.length)];

  const url = request.nextUrl.clone();
  url.pathname = `/entrada/${version}`;
  const response = NextResponse.rewrite(url);
  if (saved !== version) {
    response.cookies.set(COOKIE, version, { path: "/", maxAge: 60 * 60 * 24 * 90, sameSite: "lax", httpOnly: true, secure: url.protocol === "https:" });
  }
  return response;
}

export const config = { matcher: "/entrada" };
