"use client"

import { GitBranchIcon } from "lucide-react"
import { useState } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/registry/orza/ui/alert"
import { Button } from "@/registry/orza/ui/button"

export default function AlertVariants() {
  const [shown, setShown] = useState(true)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert icon={<GitBranchIcon aria-hidden strokeWidth={1.5} />}>
        <AlertTitle>Previews are on for every branch</AlertTitle>
      </Alert>
      <Alert variant="info">
        <AlertTitle>Node 24 is now the default runtime</AlertTitle>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Domain verified</AlertTitle>
      </Alert>
      {shown ? (
        <Alert variant="danger" onDismiss={() => setShown(false)}>
          <AlertTitle>Build failed at step 3</AlertTitle>
          <AlertDescription>Check the log for the first error.</AlertDescription>
        </Alert>
      ) : (
        <Button variant="secondary" size="sm" className="self-start" onClick={() => setShown(true)}>
          Show it again
        </Button>
      )}
    </div>
  )
}
