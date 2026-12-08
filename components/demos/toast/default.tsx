"use client"

import { Button } from "@/registry/orza/ui/button"
import { Toaster, toast } from "@/registry/orza/ui/toast"

export default function ToastDefault() {
  return (
    <>
      <Button
        onClick={() =>
          toast.success("Deployed to production", {
            description: "orza-docs is live at orza.rwaft.live.",
          })
        }
      >
        Deploy
      </Button>
      <Toaster />
    </>
  )
}
