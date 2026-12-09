"use client"

import { EnvTable } from "@/registry/orza/ui/env-table"

export default function EnvTableDefault() {
  return (
    <EnvTable
      label="Production variables"
      defaultValue={[
        { key: "DATABASE_URL", value: "postgres://app@db.internal:5432/app" },
        { key: "NEXT_PUBLIC_SITE_URL", value: "https://orza.rwaft.live" },
        { key: "SESSION_SECRET", value: "example-only-not-a-real-secret" },
      ]}
      className="w-full max-w-2xl"
    />
  )
}
