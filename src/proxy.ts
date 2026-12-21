import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/lib/data";

const known = new Set(projects.map((p) => p.slug));

// With Cache Components, a page that calls notFound() still answers 200 (with noindex),
// because the static shell is already streaming. Checking the slug here first lets
// unknown projects return a real 404 status, which crawlers and analytics expect.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !known.has(decodeURIComponent(slug))) {
    // Any unmatched path renders app/not-found.tsx with a 404 status; the visitor keeps their URL.
    return NextResponse.rewrite(new URL("/_unknown-project", request.url));
  }
}

export const config = {
  matcher: "/projects/:slug",
};
