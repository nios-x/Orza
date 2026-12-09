"use client"

import { useState } from "react"

import { DomainCard, type DomainStatus } from "@/registry/orza/ui/domain-card"

export default function DomainCardDefault() {
  const [status, setStatus] = useState<DomainStatus>("pending")

  return (
    <DomainCard
      domain="docs.halyard.dev"
      status={status}
      records={[
        { type: "CNAME", name: "docs", value: "cname.rwaft.live" },
        { type: "TXT", name: "_rwaft.docs", value: "rwaft-verify=4f1c9a2e7b" },
      ]}
      // A real check calls your API; this one takes a moment, then passes.
      onVerify={async () => {
        await new Promise((resolve) => setTimeout(resolve, 1200))
        setStatus("verified")
      }}
      className="w-full max-w-2xl"
    />
  )
}
