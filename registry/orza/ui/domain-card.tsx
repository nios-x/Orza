"use client"

import { CheckIcon, CopyIcon, GlobeIcon, RefreshCwIcon } from "lucide-react"
import { useEffect, useId, useState, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"
import { Button } from "@/registry/orza/ui/button"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export type DomainStatus = "pending" | "verified" | "error"

export type DnsRecord = {
  type: string
  name: string
  value: string
  ttl?: string | number
}

const statuses: Record<DomainStatus | "checking", { beacon: ComponentProps<typeof Beacon>["status"]; label: string; tone: string }> = {
  pending: { beacon: "warning", label: "Pending", tone: "text-sail" },
  checking: { beacon: "live", label: "Checking", tone: "text-sail" },
  verified: { beacon: "success", label: "Verified", tone: "text-success" },
  error: { beacon: "danger", label: "Invalid configuration", tone: "text-danger" },
}

/** The value is the button: click it to copy. It turns to ink and says so for 1.5s. */
function CopyValue({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <button
      type="button"
      data-copied={copied ? "" : undefined}
      aria-label={copied ? `Copied ${value}` : `${label}: ${value}`}
      onClick={() => {
        void navigator.clipboard?.writeText(value)
        setCopied(true)
      }}
      className={cn(
        "group/copy -mx-2 inline-flex min-h-8 max-w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1 text-left font-mono text-mono-md text-primary",
        "transition-colors duration-150 ease-standard hover:bg-surface-raised data-copied:bg-primary data-copied:text-on-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-flare [&_svg]:size-3.5 [&_svg]:shrink-0"
      )}
    >
      <span className="break-all">{value}</span>
      {copied ? (
        <CheckIcon aria-hidden strokeWidth={3} className="text-sail-inverse" />
      ) : (
        <CopyIcon aria-hidden strokeWidth={2} className="text-tertiary group-hover/copy:text-sail-text" />
      )}
    </button>
  )
}

/**
 * A custom domain and the DNS records it needs. The status is a Beacon in a
 * live region: Pending, Checking while a check runs, then Verified or
 * Invalid configuration. Every record name and value copies on click.
 */
export function DomainCard({
  domain,
  status,
  records,
  description,
  onVerify,
  actions,
  className,
  ...props
}: ComponentProps<"article"> & {
  domain: string
  status: DomainStatus
  /** The records to add at the DNS provider. Hidden once the domain is verified. */
  records: DnsRecord[]
  /** One line under the domain. Defaults to advice that fits the status. */
  description?: ReactNode
  /** Runs a check. The button shows a spinner until the promise settles. */
  onVerify?: () => void | Promise<void>
  /** Extra buttons in the header, such as Remove. */
  actions?: ReactNode
}) {
  const [checking, setChecking] = useState(false)
  const titleId = useId()
  const { beacon, label, tone } = statuses[checking ? "checking" : status]
  const showRecords = status !== "verified" && records.length > 0
  const advice =
    description ??
    (status === "verified"
      ? "DNS is set up. Traffic to this domain reaches your deployment."
      : status === "error"
        ? "The records below do not match yet. Check them at your DNS provider, then check again."
        : "Add these records at your DNS provider. Changes can take up to an hour to show.")

  async function verify() {
    if (!onVerify) return
    setChecking(true)
    try {
      await onVerify()
    } finally {
      setChecking(false)
    }
  }

  return (
    <article
      data-slot="domain-card"
      data-status={status}
      aria-labelledby={titleId}
      className={cn("@container relative flex flex-col overflow-hidden rounded-lg bg-surface-overlay shadow-hairline", className)}
      {...props}
    >
      <header className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 p-4 @lg:grid-cols-[auto_minmax(0,1fr)_auto] @lg:p-5">
        <span aria-hidden className={cn("dark flex size-11 items-center justify-center rounded-md bg-background", tone)}>
          <GlobeIcon className="size-5" strokeWidth={2} />
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 id={titleId} className="min-w-0 truncate text-headline-sm text-primary">
              {status === "verified" ? (
                <a
                  href={`https://${domain}`}
                  className="rounded-sm underline decoration-sail decoration-2 underline-offset-4 hover:text-sail-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
                >
                  {domain}
                </a>
              ) : (
                domain
              )}
            </h3>
            <span role="status">
              <Beacon status={beacon} solid={checking || status !== "pending"}>
                {label}
              </Beacon>
            </span>
          </div>
          <p className="max-w-[56ch] text-body-sm text-secondary">{advice}</p>
        </div>
        {actions || (onVerify && status !== "verified") ? (
          <div className="col-start-2 flex shrink-0 items-start gap-2 @lg:col-start-3">
            {actions}
            {onVerify && status !== "verified" ? (
              <Button size="sm" loading={checking} onClick={verify}>
                <RefreshCwIcon aria-hidden strokeWidth={2} />
                Check again
              </Button>
            ) : null}
          </div>
        ) : null}
      </header>

      {showRecords ? (
        <>
          <div
            role="region"
            aria-label={`DNS records for ${domain}`}
            tabIndex={0}
            className="overflow-x-auto border-t border-border pb-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
          >
            <table className="w-full min-w-xl border-collapse text-left">
              <thead>
                <tr className="[&>th]:px-4 [&>th]:pt-3 [&>th]:pb-1.5 [&>th]:text-label-sm [&>th]:text-tertiary [&>th]:first:pl-5">
                  <th scope="col">Type</th>
                  <th scope="col">Name</th>
                  <th scope="col">Value</th>
                  {records.some((record) => record.ttl !== undefined) ? <th scope="col">TTL</th> : null}
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={`${record.type}-${record.name}-${record.value}`} className="align-middle [&>td]:px-4 [&>td]:py-1.5 [&>td]:first:pl-5">
                    <td>
                      <span className="inline-flex h-6 items-center rounded-xs bg-primary px-2 font-mono text-mono-md font-medium text-on-primary">
                        {record.type}
                      </span>
                    </td>
                    <td>
                      <CopyValue value={record.name} label={`Copy name of ${record.type} record ${record.name}`} />
                    </td>
                    <td>
                      <CopyValue value={record.value} label={`Copy value of ${record.type} record ${record.name}`} />
                    </td>
                    {records.some((item) => item.ttl !== undefined) ? (
                      <td className="font-mono text-mono-md text-secondary tabular-nums">{record.ttl ?? "Auto"}</td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
      {/* The edge: molten while a check runs, chrome under the pointer otherwise. */}
      <Quicksilver ring={2} heat={checking ? 0.85 : 0.06} flow={checking ? 2 : 1} onHover={!checking} />
    </article>
  )
}
