"use client"

import { ArrowDownIcon, CheckIcon, CopyIcon } from "lucide-react"
import {
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"
import { Button } from "@/registry/orza/ui/button"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export type LogStatus = "connecting" | "streaming" | "done" | "error"

/* ANSI ------------------------------------------------------------------ */

export type AnsiSegment = { text: string; className?: string }

/** ANSI colours mapped to orza tokens, no hex. Cyan, which tools use for commands and paths, is orange. */
const ansiColours: Record<number, string> = {
  30: "text-tertiary",
  31: "text-danger",
  32: "text-success",
  33: "text-warning",
  34: "text-info",
  35: "text-sail-text",
  36: "text-sail-text",
  37: "text-primary",
  90: "text-tertiary",
  91: "text-danger",
  92: "text-success",
  93: "text-warning",
  94: "text-info",
  95: "text-sail-text",
  96: "text-sail-text",
  97: "text-primary",
}

// SGR sequences carry style; every other escape sequence (cursor moves,
// erase line) is dropped.
const escapes = /\x1b\[([0-9;]*)([A-Za-z])/g

/**
 * Splits one line of terminal output into styled segments. Handles colours
 * (30–37, 90–97), bold, dim, italic, underline and resets. A carriage
 * return keeps only what was written after it, as a terminal would.
 */
export function parseAnsi(line: string): AnsiSegment[] {
  const text = line.slice(line.lastIndexOf("\r") + 1)
  const segments: AnsiSegment[] = []
  let colour: string | undefined
  let bold = false
  let dim = false
  let italic = false
  let underline = false
  let last = 0

  const push = (chunk: string) => {
    if (!chunk) return
    // Dim is the tertiary token, not opacity, so it keeps AA contrast.
    const className = cn(colour ?? (dim ? "text-tertiary" : undefined), bold && "font-semibold", italic && "italic", underline && "underline") || undefined
    segments.push({ text: chunk, className })
  }

  for (const match of text.matchAll(escapes)) {
    push(text.slice(last, match.index))
    last = match.index + match[0].length
    if (match[2] !== "m") continue
    const codes = match[1] === "" ? [0] : match[1].split(";").map(Number)
    for (let i = 0; i < codes.length; i++) {
      const code = codes[i]
      if (code === 0) [colour, bold, dim, italic, underline] = [undefined, false, false, false, false]
      else if (code === 1) bold = true
      else if (code === 2) dim = true
      else if (code === 3) italic = true
      else if (code === 4) underline = true
      else if (code === 22) [bold, dim] = [false, false]
      else if (code === 23) italic = false
      else if (code === 24) underline = false
      else if (code === 39) colour = undefined
      else if (code === 38 || code === 48) i += codes[i + 1] === 5 ? 2 : 4 // 256-colour and RGB: skipped
      else if (ansiColours[code]) colour = ansiColours[code]
    }
  }
  push(text.slice(last))
  return segments
}

/** The line without escape codes, for copying. */
export function stripAnsi(line: string) {
  return line.slice(line.lastIndexOf("\r") + 1).replace(escapes, "")
}

/* Streaming ---------------------------------------------------------------- */

/**
 * Streams log lines from a URL. Server-Sent Events by default: each `data`
 * message is one or more lines, and an `event: done` message ends the build.
 * With `transport: "websocket"` each message is one or more lines and a
 * normal close (code 1000) ends it.
 */
export function useLogStream(
  url: string | null,
  { transport = "sse", maxLines = 5000 }: { transport?: "sse" | "websocket"; maxLines?: number } = {}
) {
  const [lines, setLines] = useState<string[]>([])
  const [status, setStatus] = useState<LogStatus>("connecting")

  useEffect(() => {
    if (!url) return
    let finished = false
    const append = (data: string) => {
      setStatus("streaming")
      setLines((current) => {
        const next = current.concat(data.split("\n"))
        return next.length > maxLines ? next.slice(-maxLines) : next
      })
    }
    const finish = (result: LogStatus) => {
      finished = true
      setStatus(result)
    }

    if (transport === "websocket") {
      const socket = new WebSocket(url)
      socket.onmessage = (event) => append(String(event.data))
      socket.onclose = (event) => finish(event.code === 1000 ? "done" : "error")
      return () => {
        finished = true
        socket.close()
      }
    }

    const source = new EventSource(url)
    source.onmessage = (event) => append(event.data)
    source.addEventListener("done", () => {
      finish("done")
      source.close()
    })
    // EventSource reconnects on its own, which would replay the build.
    source.onerror = () => {
      if (finished) return
      finish("error")
      source.close()
    }
    return () => {
      finished = true
      source.close()
    }
  }, [url, transport, maxLines])

  return { lines, status }
}

/* Component ------------------------------------------------------------------ */

const statuses: Record<LogStatus, { beacon: ComponentProps<typeof Beacon>["status"]; label: string }> = {
  connecting: { beacon: "idle", label: "Connecting" },
  streaming: { beacon: "live", label: "Streaming" },
  done: { beacon: "success", label: "Done" },
  error: { beacon: "danger", label: "Failed" },
}

/** A line with red in it is a failure, one with yellow a warning: the whole row says so. */
function lineTone(segments: AnsiSegment[]) {
  if (segments.some((segment) => segment.className?.includes("text-danger"))) return "danger"
  if (segments.some((segment) => segment.className?.includes("text-warning"))) return "warning"
  return undefined
}

const Line = memo(function Line({ number, line }: { number: number; line: string }) {
  const segments = parseAnsi(line)
  const tone = lineTone(segments)
  return (
    <div
      data-slot="build-log-line"
      data-tone={tone}
      className="group/line grid grid-cols-[3.25rem_1fr] hover:bg-surface-raised data-[tone=danger]:bg-danger/12"
    >
      <span
        aria-hidden
        className="mr-3 pr-2.5 text-right text-tertiary tabular-nums select-none group-hover/line:text-sail-text group-data-[tone=danger]/line:text-danger group-data-[tone=warning]/line:text-warning"
      >
        {number}
      </span>
      <span className="min-w-0 pr-4 [overflow-wrap:anywhere] whitespace-pre-wrap">
        {segments.map((segment, index) => (
          <span key={index} className={segment.className}>
            {segment.text}
          </span>
        ))}
      </span>
    </div>
  )
})

/** The edge of the panel: molten while lines arrive, then it cools, or stays hot in red. */
const edges: Record<LogStatus, { heat: number; flow: number; color?: string }> = {
  connecting: { heat: 0.2, flow: 0.6 },
  streaming: { heat: 0.85, flow: 2 },
  done: { heat: 0.1, flow: 0.5 },
  error: { heat: 0.7, flow: 0.5, color: "--danger" },
}

/**
 * Logbook's signature piece: a terminal that streams a build. It colours
 * ANSI output with orza's status tokens and follows new lines until you
 * scroll up; then a Jump down button brings you back. Feed it lines
 * yourself, or from `useLogStream`.
 */
export function BuildLog({
  lines,
  status = "streaming",
  title = "Build log",
  actions,
  className,
  ...props
}: Omit<ComponentProps<"section">, "title"> & {
  /** Raw lines, ANSI codes included. */
  lines: string[]
  status?: LogStatus
  title?: ReactNode
  /** Extra buttons in the header, before Copy. */
  actions?: ReactNode
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [following, setFollowing] = useState(true)
  const [seen, setSeen] = useState(lines.length)
  const [copied, setCopied] = useState(false)
  const titleId = useId()
  const { beacon, label } = statuses[status]

  // Follow the end while the reader is there.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (following && scroller) scroller.scrollTop = scroller.scrollHeight
  }, [lines, following])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  const onScroll = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const atEnd = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 8
    setFollowing(atEnd)
    if (atEnd) setSeen(lines.length)
  }, [lines.length])

  const unseen = following ? 0 : lines.length - seen

  // Following again scrolls to the end (see the layout effect), instantly,
  // so it reads the same with reduced motion.
  function jumpDown() {
    setFollowing(true)
    setSeen(lines.length)
    scrollerRef.current?.focus()
  }

  return (
    <section
      data-slot="build-log"
      data-status={status}
      aria-labelledby={titleId}
      // Always ink, as a terminal is, whatever the page around it.
      className={cn("dark relative flex flex-col overflow-hidden rounded-lg bg-surface text-primary shadow-hairline", className)}
      {...props}
    >
      <header className="flex h-13 shrink-0 items-center gap-3 border-b border-border pr-2.5 pl-4">
        <h3 id={titleId} className="min-w-0 truncate text-title-md text-primary">
          {title}
        </h3>
        <span role="status">
          <Beacon status={beacon} solid>
            {label}
          </Beacon>
        </span>
        <span className="ml-auto shrink-0 font-mono text-mono-md text-tertiary tabular-nums">{lines.length} lines</span>
        {actions}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? "Copied" : "Copy log"}
          disabled={lines.length === 0}
          onClick={() => {
            void navigator.clipboard?.writeText(lines.map(stripAnsi).join("\n"))
            setCopied(true)
          }}
        >
          {copied ? <CheckIcon aria-hidden strokeWidth={1.5} /> : <CopyIcon aria-hidden strokeWidth={1.5} />}
        </Button>
      </header>

      {/* A log region that does not announce every line; the status above does the talking. */}
      <div
        ref={scrollerRef}
        role="log"
        aria-live="off"
        aria-labelledby={titleId}
        tabIndex={0}
        onScroll={onScroll}
        className="h-80 overflow-y-auto py-3 font-mono text-mono-md text-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
      >
        {lines.length === 0 ? (
          <p className="px-4 text-tertiary">{status === "connecting" ? "Waiting for output…" : "No output."}</p>
        ) : (
          lines.map((line, index) => <Line key={index} number={index + 1} line={line} />)
        )}
        {/* The prompt: a solid orange block where the next line will land. */}
        {status === "streaming" ? (
          <div aria-hidden className="grid grid-cols-[3.25rem_1fr]">
            <span className="mr-3 pr-2.5 text-right text-sail-text tabular-nums">{lines.length + 1}</span>
            <span className="my-0.5 h-4 w-[1ch] bg-sail motion-safe:animate-cursor [[data-orza-paused]_&]:[animation-play-state:paused]" />
          </div>
        ) : null}
      </div>

      {!following ? (
        <Button
          variant="flare"
          size="sm"
          onClick={jumpDown}
          className="absolute right-3 bottom-3"
        >
          <ArrowDownIcon aria-hidden strokeWidth={1.5} />
          Jump down
          {unseen > 0 ? (
            <span className="tabular-nums">
              {unseen}
              <span className="sr-only"> new lines</span>
            </span>
          ) : null}
        </Button>
      ) : null}
      <Quicksilver ring={2} {...edges[status]} />
    </section>
  )
}
