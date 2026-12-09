"use client"

import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent } from "react"

import { cn } from "@/lib/orza-utils"
import { Button } from "@/registry/orza/ui/button"
import { Input } from "@/registry/orza/ui/input"

export type EnvVar = { key: string; value: string }

/** Letters, digits and underscores, not starting with a digit. */
const keyPattern = /^[A-Za-z_][A-Za-z0-9_]*$/

/** The same twelve dots for every hidden value, so length gives nothing away. */
const MASK = "••••••••••••"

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
 * Environment variables for a project. Values stay masked until you reveal
 * them one at a time; each can be copied without revealing it. Add rows at
 * the bottom and delete them per row. Works controlled (`value` and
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
  const keyRef = useRef<HTMLInputElement>(null)
  const tableRef = useRef<HTMLTableElement>(null)
  const ids = { key: useId(), value: useId(), error: useId() }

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

  function add(event: FormEvent) {
    event.preventDefault()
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
      className={cn("flex flex-col overflow-hidden rounded-lg bg-surface shadow-hairline", className)}
      {...props}
    >
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
      >
        <table ref={tableRef} className="w-full min-w-lg border-collapse text-left">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-2/5 px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase sm:pl-5">
                Key
              </th>
              <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">
                Value
              </th>
              <th scope="col" className="px-4 py-2.5 sm:pr-5">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-body-sm text-tertiary sm:px-5">
                  No variables yet.
                </td>
              </tr>
            ) : null}
            {rows.map((row, index) => {
              const shown = revealed.has(row.key)
              return (
                <tr key={row.key} data-slot="env-row" className="border-b border-border align-middle last:border-0">
                  <th scope="row" className="px-4 py-2 font-mono text-mono-md font-normal break-all text-primary sm:pl-5">
                    {row.key}
                  </th>
                  <td className="px-4 py-2 font-mono text-mono-md break-all text-secondary">
                    {shown ? (
                      row.value || <span className="text-tertiary">Empty</span>
                    ) : (
                      <>
                        <span aria-hidden className="tracking-widest text-tertiary">
                          {MASK}
                        </span>
                        <span className="sr-only">Hidden</span>
                      </>
                    )}
                  </td>
                  <td className="px-4 py-2 sm:pr-5">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Show value of ${row.key}`}
                        aria-pressed={shown}
                        onClick={() => toggle(row.key)}
                      >
                        {shown ? <EyeOffIcon aria-hidden strokeWidth={1.5} /> : <EyeIcon aria-hidden strokeWidth={1.5} />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={copied === row.key ? "Copied" : `Copy value of ${row.key}`}
                        onClick={() => {
                          void navigator.clipboard?.writeText(row.value)
                          setCopied(row.key)
                        }}
                      >
                        {copied === row.key ? <CheckIcon aria-hidden strokeWidth={1.5} /> : <CopyIcon aria-hidden strokeWidth={1.5} />}
                      </Button>
                      {readOnly ? null : (
                        <Button
                          data-slot="env-delete"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${row.key}`}
                          className="not-disabled:hover:text-danger"
                          onClick={() => remove(index)}
                        >
                          <Trash2Icon aria-hidden strokeWidth={1.5} />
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
        <form
          onSubmit={add}
          aria-label="Add a variable"
          className="flex flex-col gap-3 border-t border-border p-4 sm:flex-row sm:flex-wrap sm:items-start sm:px-5"
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor={ids.key} className="text-label-sm text-secondary">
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
              aria-describedby={error ? ids.error : undefined}
              className="font-mono"
              onChange={(event) => {
                setDraft((current) => ({ ...current, key: event.target.value }))
                setError(null)
              }}
            />
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor={ids.value} className="text-label-sm text-secondary">
              Value
            </label>
            <Input
              id={ids.value}
              value={draft.value}
              autoComplete="off"
              spellCheck={false}
              className="font-mono"
              onChange={(event) => setDraft((current) => ({ ...current, value: event.target.value }))}
            />
          </div>
          <Button type="submit" variant="secondary" className="sm:mt-6.5">
            <PlusIcon aria-hidden strokeWidth={1.5} />
            Add
          </Button>
          {error ? (
            <p id={ids.error} role="alert" className="text-body-sm text-danger sm:basis-full">
              {error}
            </p>
          ) : null}
        </form>
      )}
    </div>
  )
}
