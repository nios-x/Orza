"use client"

import { CheckIcon, CopyIcon, RefreshCwIcon } from "lucide-react"
import { useEffect, useId, useState, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"
import { Button } from "@/registry/orza/ui/button"

export type DomainStatus = "pending" | "verified" | "error"

export type DnsRecord = {
  type: string
  name: string
  value: string
  ttl?: string | number
}

const statuses: Record<DomainStatus | "checking", { beacon: ComponentProps<typeof Beacon>["status"]; label: string }> = {
  pending: { beacon: "warning", label: "Pending" },
  checking: { beacon: "live", label: "Checking" },
  verified: { beacon: "success", label: "Verified" },
  error: { beacon: "danger", label: "Invalid configuration" },
}

/** An icon button that copies `value` and shows a check for 1.5s. */
function CopyValue({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={copied ? "Copied" : label}
      onClick={() => {
        void navigator.clipboard?.writeText(value)
        setCopied(true)
      }}
    >
      {copied ? <CheckIcon aria-hidden strokeWidth={1.5} /> : <CopyIcon aria-hidden strokeWidth={1.5} />}
    </Button>
  )
}

/**
 * A custom domain and the DNS records it needs. The status is a Beacon in a
 * live region: Pending, Checking while a check runs, then Verified or
 * Invalid configuration. Every record name and value has a copy button.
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
  const { beacon, label } = statuses[checking ? "checking" : status]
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
      className={cn("flex flex-col overflow-hidden rounded-lg bg-surface shadow-hairline", className)}
      {...props}
    >
      <header className="flex flex-wrap items-start justify-between gap-4 p-4 sm:p-5">
        <div className="flex min-w-0 flex-col gap-2">
          <h3 id={titleId} className="truncate font-mono text-title-md text-primary">
            {status === "verified" ? (
              <a
                href={`https://${domain}`}
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
              >
                {domain}
              </a>
            ) : (
              domain
            )}
          </h3>
          <span role="status">
            <Beacon status={beacon} className={cn(status === "error" && !checking && "text-danger")}>
              {label}
            </Beacon>
          </span>
          <p className="max-w-[60ch] text-body-sm text-secondary">{advice}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {actions}
          {onVerify && status !== "verified" ? (
            <Button variant="secondary" size="sm" loading={checking} onClick={verify}>
              <RefreshCwIcon aria-hidden strokeWidth={1.5} />
              Check again
            </Button>
          ) : null}
        </div>
      </header>

      {showRecords ? (
        <div
          role="region"
          aria-label={`DNS records for ${domain}`}
          tabIndex={0}
          className="overflow-x-auto border-t border-border focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
        >
          <table className="w-full min-w-xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase sm:pl-5">
                  Type
                </th>
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">
                  Name
                </th>
                <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">
                  Value
                </th>
                {records.some((record) => record.ttl !== undefined) ? (
                  <th scope="col" className="px-4 py-2.5 font-mono text-eyebrow text-tertiary uppercase">
                    TTL
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={`${record.type}-${record.name}-${record.value}`} className="border-b border-border align-middle last:border-0">
                  <td className="px-4 py-2 font-mono text-mono-md text-primary sm:pl-5">{record.type}</td>
                  <td className="px-4 py-2">
                    <span className="flex items-center gap-1 font-mono text-mono-md text-secondary">
                      <span className="break-all">{record.name}</span>
                      <CopyValue value={record.name} label={`Copy name of ${record.type} record ${record.name}`} />
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <span className="flex items-center gap-1 font-mono text-mono-md text-secondary">
                      <span className="break-all">{record.value}</span>
                      <CopyValue value={record.value} label={`Copy value of ${record.type} record ${record.name}`} />
                    </span>
                  </td>
                  {records.some((item) => item.ttl !== undefined) ? (
                    <td className="px-4 py-2 font-mono text-mono-md text-tertiary">{record.ttl ?? "Auto"}</td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </article>
  )
}
