"use client"

import { Button } from "@/registry/orza/ui/button"
import { Toaster, toast } from "@/registry/orza/ui/toast"

export default function ToastVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="secondary"
        onClick={() =>
          toast.danger("Build failed at step 3", {
            description: "Check the log for the failing command.",
            action: { label: "Retry", altText: "Retry from the Deployments page", onClick: () => toast.info("Build queued") },
          })
        }
      >
        Fail
      </Button>
      <Button variant="secondary" onClick={() => toast.warning("Usage at 90%", { description: "Builds pause at 100%." })}>
        Warn
      </Button>
      <Button variant="secondary" onClick={() => toast.info("Build queued", { description: "2 builds ahead of yours." })}>
        Queue
      </Button>
      <Button variant="secondary" onClick={() => toast("Link copied")}>
        Copy
      </Button>
      <Toaster />
    </div>
  )
}
