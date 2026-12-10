"use client"

import { useRef, type CSSProperties, type KeyboardEvent } from "react"

import { cn } from "@/lib/orza-utils"

/** Letters typed within this long of each other make one search. */
const TYPING_MS = 800

/**
 * The [component] part of the command: every name on one strip that rolls to
 * the chosen one. It is a listbox, so the arrow keys, Home, End and typing a
 * name all work, and a click takes you to any name you can see.
 *
 * The parent sets `--row` (a row's height) and `--lead` (how many rows show
 * above the chosen one); this fills the height it is given.
 */
export function NameWheel({
  names,
  index,
  onIndexChange,
  onEnter,
  className,
}: {
  names: string[]
  index: number
  onIndexChange: (index: number) => void
  /** Enter, as at a prompt. */
  onEnter?: () => void
  className?: string
}) {
  const typed = useRef({ text: "", at: 0 })

  const find = (text: string) => {
    const starts = names.findIndex((name) => name.startsWith(text))
    return starts >= 0 ? starts : names.findIndex((name) => name.includes(text))
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const last = names.length - 1
    const moves: Record<string, number> = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      PageUp: index - 5,
      PageDown: index + 5,
      Home: 0,
      End: last,
    }
    if (event.key in moves) {
      event.preventDefault()
      onIndexChange(Math.min(last, Math.max(0, moves[event.key])))
    } else if (event.key === "Enter") {
      event.preventDefault()
      onEnter?.()
    } else if (/^[a-z -]$/i.test(event.key)) {
      event.preventDefault()
      const { text, at } = typed.current
      const letter = event.key.toLowerCase().replace(" ", "-")
      const next = event.timeStamp - at < TYPING_MS ? text + letter : letter
      typed.current = { text: next, at: event.timeStamp }
      const match = find(next)
      if (match >= 0) onIndexChange(match)
    }
  }

  return (
    <div
      role="listbox"
      aria-label="Component"
      aria-activedescendant={`wheel-${names[index]}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn("group/wheel relative outline-none", className)}
    >
      <div
        role="presentation"
        className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent)] lg:[mask-image:linear-gradient(to_bottom,transparent,black_38%,black_62%,transparent)]"
      >
        <div
          role="presentation"
          style={{ "--index": index } as CSSProperties}
          className="[translate:0_calc((var(--lead)-var(--index))*var(--row))] transition-[translate] duration-700 ease-reveal motion-reduce:transition-none"
        >
          {names.map((name, i) => (
            <div
              key={name}
              id={`wheel-${name}`}
              role="option"
              aria-selected={i === index}
              onClick={() => onIndexChange(i)}
              className={cn(
                "h-(--row) w-fit cursor-pointer leading-(--row) whitespace-nowrap text-tertiary transition-colors duration-200 ease-standard hover:text-primary",
                i === index && "text-primary"
              )}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
      {/* The focus ring goes around the chosen name, not the whole strip. */}
      <div
        role="presentation"
        className="pointer-events-none absolute -left-px -right-1 top-[calc(var(--lead)*var(--row))] h-(--row) rounded-sm outline-offset-0 outline-flare group-focus-visible/wheel:outline-2"
      />
    </div>
  )
}
