"use client"

import { useSyncExternalStore } from "react"

import { Button } from "@/registry/orza/ui/button"
import { DeployStatus } from "@/registry/orza/ui/deploy-status"

// The build "started" 38 seconds before the page opened. The time is read in
// the browser only: a prerendered page cannot know when it will be opened.
let start: number | undefined
const startedAtStore = {
  subscribe: () => () => {},
  get: () => (start ??= Date.now() - 38_000),
  server: () => undefined,
}

export default function DeployStatusDefault() {
  const startedAt = useSyncExternalStore(startedAtStore.subscribe, startedAtStore.get, startedAtStore.server)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <DeployStatus
        state="building"
        title="Add yearly billing"
        branch="feat/pricing"
        commit="3f9a2c1"
        startedAt={startedAt}
        actions={
          <Button variant="secondary" size="sm">
            View log
          </Button>
        }
      />
      <DeployStatus
        state="ready"
        title="Fix nav blur on Safari"
        branch="main"
        commit="7f33860"
        url="https://orza.rwaft.live"
        startedAt={0}
        finishedAt={22_000}
      />
      <DeployStatus
        state="error"
        title="Upgrade to Next.js 16"
        branch="chore/next-16"
        commit="a41d09e"
        startedAt={0}
        finishedAt={64_000}
        error="Build failed at step 3. Check the log."
        actions={
          <Button variant="secondary" size="sm">
            Redeploy
          </Button>
        }
      />
    </div>
  )
}
