import { connection } from "next/server"

// A sample build, streamed as Server-Sent Events for the Live Build Log demo.
// One `data` message per line, then `event: done`.

const dim = (text: string) => `\x1b[2m${text}\x1b[22m`
const green = (text: string) => `\x1b[32m${text}\x1b[39m`
const cyan = (text: string) => `\x1b[36m${text}\x1b[39m`
const yellow = (text: string) => `\x1b[33m${text}\x1b[39m`
const bold = (text: string) => `\x1b[1m${text}\x1b[22m`

const build = (branch: string) => [
  `${dim("09:41:02")} Cloning nios-x/orza ${dim(`(branch: ${branch}, commit: 7f33860)`)}`,
  `${dim("09:41:03")} Restored build cache ${dim("from the last deployment")}`,
  `${dim("09:41:03")} Running ${cyan("pnpm install --frozen-lockfile")}`,
  `${dim("09:41:05")} Lockfile is up to date, resolution step is skipped`,
  `${dim("09:41:06")} Packages: ${green("+412")}`,
  `${dim("09:41:08")} ${green("✓")} Dependencies installed in 4.8s`,
  `${dim("09:41:08")} Running ${cyan("pnpm build")}`,
  `${dim("09:41:09")} ${bold("▲ Next.js 16")} (Turbopack)`,
  `${dim("09:41:09")}   Creating an optimized production build ...`,
  `${dim("09:41:13")} ${green("✓")} Compiled successfully in 4.1s`,
  `${dim("09:41:13")}   Running TypeScript ...`,
  `${dim("09:41:16")} ${yellow("⚠")} 1 route uses a deprecated config option`,
  `${dim("09:41:16")}   Generating static pages (0/135) ...`,
  `${dim("09:41:18")}   Generating static pages (68/135) ...`,
  `${dim("09:41:20")} ${green("✓")} Generating static pages (135/135)`,
  `${dim("09:41:20")}   Finalizing page optimization ...`,
  `${dim("09:41:21")} Uploading build output ${dim("(18.4 MB)")}`,
  `${dim("09:41:23")} ${green("✓")} Uploaded in 1.9s`,
  `${dim("09:41:23")} Assigning domain ${cyan("orza.rwaft.live")}`,
  `${dim("09:41:24")} ${green(bold("Ready"))} https://orza.rwaft.live ${dim("in 22s")}`,
]

export async function GET(request: Request) {
  // Each request streams a fresh build, so this route never prerenders.
  await connection()
  // Only characters a branch name uses: the value is echoed into the stream.
  const asked = new URL(request.url).searchParams.get("branch") ?? ""
  const branch = /^[\w./-]{1,40}$/.test(asked) ? asked : "main"
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const line of build(branch)) {
        if (request.signal.aborted) return controller.close()
        controller.enqueue(encoder.encode(`data: ${line}\n\n`))
        await new Promise((resolve) => setTimeout(resolve, 140))
      }
      controller.enqueue(encoder.encode("event: done\ndata: \n\n"))
      controller.close()
    },
  })
  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
    },
  })
}
