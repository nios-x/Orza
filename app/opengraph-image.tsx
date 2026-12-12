import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

// The card a shared link shows: the install command, printed on the sail.
export const alt = "orza: React components with the motion worked out. npx shadcn@latest add @orza/sonar-button"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const fonts = join(process.cwd(), "node_modules", "geist", "dist", "fonts")
const [bold, mono] = await Promise.all([
  readFile(join(fonts, "geist-sans", "Geist-Bold.ttf")),
  readFile(join(fonts, "geist-mono", "GeistMono-Medium.ttf")),
])

// Brand colours from app/globals.css: sail, and the pitch ink that sits on it.
const sail = "#ff5417"
const pitch = "#0e0a08"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: sail,
          color: pitch,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 44, letterSpacing: -1.5 }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill={pitch}>
            <path d="M13 2.5c4.6 4.2 7.6 9.4 8.5 15.5H13Z" />
            <path d="M10.75 7.5V18H3C4.4 13.7 7 10.2 10.75 7.5Z" />
            <rect x="3" y="20" width="18.5" height="2" rx="1" />
          </svg>
          orza
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.02, letterSpacing: -3.4, maxWidth: 980 }}>
          React components with the motion worked out
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Geist Mono",
            fontSize: 32,
            paddingTop: 22,
            borderTop: `3px solid ${pitch}`,
          }}
        >
          npx shadcn@latest add @orza/sonar-button
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    }
  )
}
