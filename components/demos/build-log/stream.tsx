"use client"

import { BuildLog, useLogStream } from "@/registry/orza/ui/build-log"

export default function BuildLogStream() {
  // Streams a sample build over Server-Sent Events from this site.
  const { lines, status } = useLogStream("/api/build-log")
  return <BuildLog lines={lines} status={status} title="Production build" className="w-full max-w-2xl" />
}
