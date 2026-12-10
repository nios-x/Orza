"use client"

import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { useEffect, useId, useRef, useState, type ClipboardEvent, type ComponentProps, type FormEvent } from "react"

import { cn } from "@/lib/orza-utils"
import { Button } from "@/registry/orza/ui/button"
import { Input } from "@/registry/orza/ui/input"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export type EnvVar = { key: string; value: string }

/** Letters, digits and underscores, not starting with a digit. */
const keyPattern = /^[A-Za-z_][A-Za-z0-9_]*$/

/**
 * Reads the text of a .env file: KEY=value lines, with or without `export` and
 * quotes. Blank lines, comments and lines it cannot read are left out, and a
 * key set twice keeps its last value.
 */
export function parseEnv(text: string): EnvVar[] {
  const found = new Map<string, string>()
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
    if (!match) continue
    const quoted = match[2].match(/^(["'])(.*)\1$/)
    found.set(match[1], quoted ? quoted[2] : match[2].replace(/\s+#.*$/, ""))
  }
  return [...found].map(([key, value]) => ({ key, value }))
}

function useCopied() {
  const [copied, setCopied] = useState<string | null>(null)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])
  return [copied, setCopied] as const
}

/**
 * Environment variables for a project. Values are sealed under a bar of liquid
 * metal, all the same length so it gives nothing away, until you reveal them
 * one at a time; each
 * can be copied without revealing it. Add rows at the bottom, or paste a whole
 * .env file into Key, and delete them per row. Works controlled (`value` and
 * `onValueChange`) or uncontrolled (`defaultValue`).
 */
export function EnvTable({
  value,
  defaultValue = [],
  onValueChange,
  label = "Environment variables",
  readOnly = false,
  className,
  ...props
}: Omit<ComponentProps<"div">, "defaultValue"> & {
  value?: EnvVar[]
  defaultValue?: EnvVar[]
  onValueChange?: (value: EnvVar[]) => void
  /** Names the table for screen readers. */
  label?: string
  /** Hides the add form and the delete buttons. */
  readOnly?: boolean
}) {
  const [inner, setInner] = useState(defaultValue)
  const rows = value ?? inner
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set())
  const [copied, setCopied] = useCopied()
  const [draft, setDraft] = useState({ key: "", value: "" })
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState("")
  const keyRef = useRef<HTMLInputElement>(null)
  const tableRef = useRef<HTMLTableElement>(null)
  const ids = { title: useId(), key: useId(), value: useId(), error: useId(), hint: useId() }

  function commit(next: EnvVar[]) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  function toggle(key: string) {
    setRevealed((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function remove(index: number) {
    const key = rows[index].key
    commit(rows.filter((_, i) => i !== index))
    setRevealed((current) => {
      const next = new Set(current)
      next.delete(key)
      return next
    })
    // Keep focus in the table: the next row's delete button, else the form.
    requestAnimationFrame(() => {
      const buttons = tableRef.current?.querySelectorAll<HTMLButtonElement>("[data-slot=env-delete]")
      const target = buttons?.[Math.min(index, (buttons?.length ?? 1) - 1)]
      ;(target ?? keyRef.current)?.focus()
    })
  }

  /** A pasted .env file becomes rows; anything else pastes as usual. */
  function paste(event: ClipboardEvent<HTMLInputElement>) {
    const text = event.clipboardData.getData("text")
    const pasted = parseEnv(text)
    if (pasted.length === 0) return
    event.preventDefault()
    const fresh = pasted.filter((item) => !rows.some((row) => row.key === item.key))
    const skipped = pasted.length - fresh.length
    if (fresh.length > 0) commit([...rows, ...fresh])
    setError(null)
    setNotice(`Added ${fresh.length}.${skipped ? ` Skipped ${skipped} that already ${skipped === 1 ? "exists" : "exist"}.` : ""}`)
  }

  function add(event: FormEvent) {
    event.preventDefault()
    setNotice("")
    const key = draft.key.trim()
    if (!keyPattern.test(key)) {
      setError("Use letters, digits and underscores, and do not start with a digit.")
      keyRef.current?.focus()
      return
    }
    if (rows.some((row) => row.key === key)) {
      setError(`${key} already exists. Delete it first to replace it.`)
      keyRef.current?.focus()
      return
    }
    commit([...rows, { key, value: draft.value }])
    setDraft({ key: "", value: "" })
    setError(null)
    keyRef.current?.focus()
  }

  return (
    <div
      data-slot="env-table"
      className={cn("flex flex-col overflow-hidden rounded-lg bg-surface-overlay shadow-hairline", className)}
      {...props}
    >
      <div className="flex h-13 shrink-0 items-center gap-3 px-4 sm:px-5">
        <p id={ids.title} className="min-w-0 truncate text-title-md text-primary">
          {label}
        </p>
        <span
          aria-label={`${rows.length} ${rows.length === 1 ? "variable" : "variables"}`}
          role="img"
          className="font-mono text-mono-md text-tertiary tabular-nums"
        >
          {rows.length}
        </span>
      </div>
      <div
        role="region"
        aria-labelledby={ids.title}
        tabIndex={0}
        className="overflow-x-auto border-t border-border focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
      >
        <table ref={tableRef} aria-labelledby={ids.title} className="w-full min-w-lg border-collapse text-left">
          <thead className="sr-only">
            <tr>
              <th scope="col">Key</th>
              <th scope="col">Value</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-body-sm text-secondary sm:px-5">
                  No variables yet. Add one below, or paste a .env file.
                </td>
              </tr>
            ) : null}
            {rows.map((row, index) => {
              const shown = revealed.has(row.key)
              return (
                <tr key={row.key} data-slot="env-row" className="group/row border-b border-border align-middle last:border-0">
                  <th scope="row" className="w-2/5 px-4 py-2.5 font-mono text-mono-md font-medium break-all text-primary sm:pl-5">
                    {row.key}
                  </th>
                  <td className="px-4 py-2.5 font-mono text-mono-md break-all">
                    {shown ? (
                      row.value ? (
                        <span className="text-primary motion-safe:animate-fade-in">{row.value}</span>
                      ) : (
                        <span className="text-tertiary">Empty</span>
                      )
                    ) : (
                      <>
                        {/* Sealed: one length for every value. It heats where you are. */}
                        <span aria-hidden data-slot="env-seal" className="relative block h-3.5 w-36 max-w-full rounded-xs">
                          <Quicksilver heat={0.08} size={44} hover="[data-slot=env-row]" />
                        </span>
                        <span className="sr-only">Hidden</span>
                      </>
                    )}
                  </td>
                  <td className="px-4 py-1.5 sm:pr-4">
                    <div className="flex items-center justify-end gap-0.5">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Show value of ${row.key}`}
                        aria-pressed={shown}
                        className="aria-pressed:bg-primary aria-pressed:text-sail-inverse"
                        onClick={() => toggle(row.key)}
                      >
                        {shown ? <EyeOffIcon aria-hidden strokeWidth={1.75} /> : <EyeIcon aria-hidden strokeWidth={1.75} />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        data-copied={copied === row.key ? "" : undefined}
                        aria-label={copied === row.key ? "Copied" : `Copy value of ${row.key}`}
                        className="data-copied:bg-primary data-copied:text-sail-inverse data-copied:hover:bg-primary data-copied:hover:text-sail-inverse"
                        onClick={() => {
                          void navigator.clipboard?.writeText(row.value)
                          setCopied(row.key)
                        }}
                      >
                        {copied === row.key ? <CheckIcon aria-hidden strokeWidth={3} /> : <CopyIcon aria-hidden strokeWidth={1.75} />}
                      </Button>
                      {readOnly ? null : (
                        <Button
                          data-slot="env-delete"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${row.key}`}
                          className="not-disabled:hover:bg-danger/12 not-disabled:hover:text-danger"
                          onClick={() => remove(index)}
                        >
                          <Trash2Icon aria-hidden strokeWidth={1.75} />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {readOnly ? null : (
        <form onSubmit={add} aria-label="Add a variable" className="flex flex-col gap-3 bg-surface-raised p-4 sm:px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor={ids.key} className="text-label-sm text-primary">
                Key
              </label>
              <Input
                ref={keyRef}
                id={ids.key}
                value={draft.key}
                placeholder="DATABASE_URL"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? ids.error : ids.hint}
                className="bg-surface-overlay font-mono"
                onPaste={paste}
                onChange={(event) => {
                  setDraft((current) => ({ ...current, key: event.target.value }))
                  setError(null)
                }}
              />
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor={ids.value} className="text-label-sm text-primary">
                Value
              </label>
              <Input
                id={ids.value}
                value={draft.value}
                autoComplete="off"
                spellCheck={false}
                className="bg-surface-overlay font-mono"
                onChange={(event) => setDraft((current) => ({ ...current, value: event.target.value }))}
              />
            </div>
            <Button type="submit" variant="flare">
              <PlusIcon aria-hidden strokeWidth={2.5} />
              Add
            </Button>
          </div>
          {error ? (
            <p id={ids.error} role="alert" className="text-body-sm text-danger">
              {error}
            </p>
          ) : (
            <p id={ids.hint} className="text-body-sm text-secondary">
              Paste a whole .env file into Key to add every line.
            </p>
          )}
          <p role="status" className="text-body-sm font-medium text-primary empty:hidden">
            {notice}
          </p>
        </form>
      )}
    </div>
  )
}
