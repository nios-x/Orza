import { BuildLog } from "@/registry/orza/ui/build-log"

const lines = [
  "\x1b[2m09:52:10\x1b[22m Running \x1b[36mpnpm build\x1b[39m",
  "\x1b[2m09:52:11\x1b[22m \x1b[1m▲ Next.js 16\x1b[22m (Turbopack)",
  "\x1b[2m09:52:15\x1b[22m \x1b[32m✓\x1b[39m Compiled successfully in 3.8s",
  "\x1b[2m09:52:15\x1b[22m   Running TypeScript ...",
  "\x1b[2m09:52:18\x1b[22m \x1b[31mType error:\x1b[39m Property 'plan' does not exist on type 'Props'.",
  "\x1b[2m09:52:18\x1b[22m   \x1b[2mat\x1b[22m app/pricing/page.tsx:42:17",
  "\x1b[2m09:52:18\x1b[22m \x1b[31m\x1b[1mBuild failed\x1b[22m\x1b[39m at step 3. Fix the type error, then push again.",
]

export default function BuildLogFailed() {
  return <BuildLog lines={lines} status="error" title="Preview build" className="w-full max-w-2xl" />
}
