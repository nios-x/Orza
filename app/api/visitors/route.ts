import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

import { addVisitor, getVisitors, visitorsEnabled } from "@/lib/visitors"

const COOKIE = "orza-visitor"
const YEAR = 60 * 60 * 24 * 365

// next dev, next start and Playwright run on these: they read the count but never add to it.
const isLocal = (host: string | null) => !host || /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)

/**
 * Counts a browser once, by a year-long cookie, and returns the total. Only
 * browsers that run the page's script call it, so most crawlers are not
 * counted.
 */
export async function POST(request: NextRequest) {
  if (!visitorsEnabled()) return Response.json({ count: null }, { status: 503 })

  const cookieStore = await cookies()
  const seen = cookieStore.has(COOKIE)
  try {
    const count = seen || isLocal(request.headers.get("host")) ? await getVisitors() : await addVisitor()
    if (!seen) {
      cookieStore.set(COOKIE, "1", {
        maxAge: YEAR,
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      })
    }
    return Response.json({ count }, { headers: { "cache-control": "no-store" } })
  } catch {
    return Response.json({ count: null }, { status: 502 })
  }
}
