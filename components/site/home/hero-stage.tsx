"use client"

import { useCallback, useEffect, useState } from "react"

import { CommandBox } from "@/components/site/home/command-box"
import { cn } from "@/lib/orza-utils"
import { Aurora } from "@/registry/orza/ui/aurora"
import { Badge } from "@/registry/orza/ui/badge"
import { Bioluminescence } from "@/registry/orza/ui/bioluminescence"
import { BuildLog, useLogStream, type LogStatus } from "@/registry/orza/ui/build-log"
import { Button } from "@/registry/orza/ui/button"
import { Checkbox } from "@/registry/orza/ui/checkbox"
import { DeployStatus, type DeployState } from "@/registry/orza/ui/deploy-status"
import { Input } from "@/registry/orza/ui/input"
import { Progress } from "@/registry/orza/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/orza/ui/select"
import { Silk } from "@/registry/orza/ui/silk"
import { Switch } from "@/registry/orza/ui/switch"
import { Toaster, toast } from "@/registry/orza/ui/toast"

const backdrops = [
  { slug: "silk", name: "Silk", Backdrop: Silk },
  { slug: "aurora", name: "Aurora", Backdrop: Aurora },
  { slug: "bioluminescence", name: "Bioluminescence", Backdrop: Bioluminescence },
] as const

type BackdropSlug = (typeof backdrops)[number]["slug"]

const environments = { production: "Production", preview: "Preview" } as const
type Environment = keyof typeof environments

/** Lines in the sample build (app/api/build-log), for the progress bar. */
const BUILD_LINES = 20

const states: Record<LogStatus, DeployState> = {
  connecting: "queued",
  streaming: "building",
  done: "ready",
  error: "error",
}

type Deploy = { run: number; branch: string; environment: Environment }

/** One run of the sample build. Remounted (by key) for each deploy. */
function DeployRun({ deploy, onProgress }: { deploy: Deploy; onProgress: (status: LogStatus, lines: number) => void }) {
  const query = new URLSearchParams({ branch: deploy.branch, run: String(deploy.run) })
  const { lines, status } = useLogStream(`/api/build-log?${query}`)

  useEffect(() => onProgress(status, lines.length), [onProgress, status, lines.length])

  return (
    <>
      <DeployStatus
        state={states[status]}
        title="Add yearly billing"
        branch={deploy.branch}
        commit="7f33860"
        startedAt={status === "done" ? 0 : undefined}
        finishedAt={status === "done" ? 22_000 : undefined}
        error="The sample stream did not connect. Deploy again to retry."
        actions={<Badge variant="outline">{environments[deploy.environment]}</Badge>}
        className="bg-surface-overlay shadow-overlay"
      />
      <BuildLog
        lines={lines}
        status={status}
        title={`${environments[deploy.environment]} build`}
        className="bg-surface-overlay shadow-overlay [&_[role=log]]:h-64"
      />
    </>
  )
}

/**
 * The first thing on the page is the library at work: a shader backdrop with
 * orza's own controls on it, wired together. Deploy streams a real build from
 * /api/build-log; while it runs the cloth behind it moves faster.
 */
export function HeroStage() {
  const [backdrop, setBackdrop] = useState<BackdropSlug>("silk")
  const [branch, setBranch] = useState("feat/pricing")
  const [environment, setEnvironment] = useState<Environment>("production")
  const [deploy, setDeploy] = useState<Deploy>({ run: 0, branch, environment })
  const [progress, setProgress] = useState<{ status: LogStatus; lines: number }>({ status: "connecting", lines: 0 })

  const report = useCallback((status: LogStatus, lines: number) => setProgress({ status, lines }), [])
  const building = progress.status === "connecting" || progress.status === "streaming"
  const { Backdrop } = backdrops.find((item) => item.slug === backdrop)!

  // Announce only the deploys someone asked for, not the one that runs on load.
  const finished = progress.status === "done" && deploy.run > 0
  const target = environments[deploy.environment].toLowerCase()
  useEffect(() => {
    if (finished) toast.success(`Deployed to ${target}`, { id: "hero-deploy", description: "A sample build, streamed from this site." })
  }, [finished, target, deploy.run])

  return (
    <section aria-label="orza components working together" className="relative isolate overflow-hidden bg-background">
      <Backdrop key={backdrop} {...(backdrop === "bioluminescence" ? {} : { speed: building ? 2.4 : 1 })} className="motion-safe:animate-fade-in" />

      <div className="mx-auto flex max-w-page flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:gap-16 lg:py-20">
        <div className="grid items-start gap-5 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-6">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (building) return
              setProgress({ status: "connecting", lines: 0 })
              setDeploy({ run: deploy.run + 1, branch: branch.trim() || "main", environment })
            }}
            className="flex flex-col gap-5 rounded-lg bg-surface-overlay p-5 shadow-overlay lg:mt-12"
          >
            <p className="text-title-md text-primary">New deployment</p>
            <div className="flex flex-col gap-2">
              <label htmlFor="stage-branch" className="text-label-sm text-secondary">
                Branch
              </label>
              <Input
                id="stage-branch"
                value={branch}
                onChange={(event) => setBranch(event.target.value)}
                maxLength={40}
                spellCheck={false}
                autoComplete="off"
                className="font-mono text-mono-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span id="stage-environment" className="text-label-sm text-secondary">
                Environment
              </span>
              <Select value={environment} onValueChange={(value) => setEnvironment(value as Environment)}>
                <SelectTrigger aria-labelledby="stage-environment">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(environments).map(([value, name]) => (
                    <SelectItem key={value} value={value}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="stage-cache" className="text-label-md text-primary">
                Use build cache
              </label>
              <Switch id="stage-cache" defaultChecked />
            </div>
            <div className="flex items-center gap-3">
              <Checkbox id="stage-checks" defaultChecked />
              <label htmlFor="stage-checks" className="text-label-md text-primary">
                Wait for checks to pass
              </label>
            </div>
            <Button type="submit" size="lg" loading={building} className="w-full">
              Deploy
            </Button>
            <Progress
              value={Math.min(progress.lines, BUILD_LINES)}
              max={BUILD_LINES}
              variant={progress.status === "done" ? "success" : progress.status === "error" ? "danger" : "flare"}
              label={progress.status === "done" ? "Build finished" : progress.status === "error" ? "Build stopped" : "Building"}
              showValue
            />
          </form>

          <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
            <DeployRun key={deploy.run} deploy={deploy} onProgress={report} />
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <fieldset className="flex min-w-0 rounded-lg bg-surface-overlay p-1 shadow-raised">
            <legend className="sr-only">Backdrop</legend>
            {backdrops.map((item) => (
              <label
                key={item.slug}
                className={cn(
                  "flex h-8 cursor-pointer items-center rounded-[10px] px-3 text-label-md text-secondary transition-colors duration-150 ease-standard select-none hover:text-primary max-md:flex-1 max-md:justify-center",
                  "has-checked:bg-primary has-checked:text-on-primary",
                  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-flare"
                )}
              >
                <input
                  type="radio"
                  name="stage-backdrop"
                  value={item.slug}
                  checked={backdrop === item.slug}
                  onChange={() => setBackdrop(item.slug)}
                  className="sr-only"
                />
                {item.name}
              </label>
            ))}
          </fieldset>
          <CommandBox command={`npx shadcn@latest add @orza/${backdrop}`} className="shadow-raised md:w-104" />
        </div>
      </div>
      <Toaster />
    </section>
  )
}
