"use client"

import { Command } from "cmdk"
import { ActivityIcon, GlobeIcon, HouseIcon, RocketIcon, SettingsIcon, TerminalIcon } from "lucide-react"
import { useInView } from "motion/react"
import Link from "next/link"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"

import { CopyText } from "@/components/site/home/copy-text"
import { useSail } from "@/components/site/home/sail-state"
import { cn } from "@/lib/orza-utils"
import { BuildLog, useLogStream } from "@/registry/orza/ui/build-log"
import { Compass, CompassEmpty, CompassInput, CompassItem, CompassItemHint, CompassList } from "@/registry/orza/ui/compass"
import { Dock, DockItem } from "@/registry/orza/ui/dock"
import { NumberTicker } from "@/registry/orza/ui/number-ticker"
import { Sail } from "@/registry/orza/ui/sail"
import { Slider } from "@/registry/orza/ui/slider"
import { SonarButton } from "@/registry/orza/ui/sonar-button"
import { Switch } from "@/registry/orza/ui/switch"
import { TideText } from "@/registry/orza/ui/tide-text"
import { toast } from "@/registry/orza/ui/toast"

/** One panel: a component at work, its name, and its install command. Loops inside wait until it is in view. */
function Panel({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  const { entries } = useSail()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const entry = entries.find((item) => item.slug === slug)
  if (!entry) return null

  return (
    <article
      ref={ref}
      data-orza-paused={inView ? undefined : ""}
      className={cn("relative isolate flex min-w-0 flex-col gap-6 overflow-hidden bg-background p-(--gutter) pb-5.5 text-primary", className)}
    >
      <div className="flex min-w-0 flex-auto flex-col justify-center">{children}</div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="min-w-0 truncate font-sail text-[22px] leading-7 font-bold tracking-[-0.02em]">
          <Link
            href={`/components/${entry.slug}`}
            className="rounded-sm decoration-2 underline-offset-5 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
          >
            @orza/{entry.registry}
          </Link>
        </h2>
        <CopyText value={`npx shadcn@latest add @orza/${entry.registry}`} label={`Copy install command for ${entry.name}`} />
      </div>
    </article>
  )
}

/** One run of the sample build. Remounted (by key) for each deploy; the first runs on load and says nothing. */
function Build({ run }: { run: number }) {
  const { lines, status } = useLogStream(`/api/build-log?run=${run}`)
  useEffect(() => {
    if (status === "done" && run > 0) toast.success("Deployed to production", { id: "home-deploy", description: "A sample build, streamed from this site." })
  }, [status, run])
  return <BuildLog lines={lines} status={status} title="Production build" className="w-full [&_[role=log]]:h-66" />
}

function Price() {
  const [yearly, setYearly] = useState(true)
  const id = useId()
  return (
    <div className="flex flex-col gap-5.5">
      <p className="flex items-baseline gap-3.5">
        <NumberTicker
          value={yearly ? 16 : 20}
          locale="en-US"
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          className="text-[clamp(96px,10vw,144px)] leading-none font-semibold tracking-[-0.05em]"
        />
        <span className="text-[17px] text-secondary">a month</span>
      </p>
      <div className="flex min-h-11 items-center gap-7">
        <Switch id={id} checked={yearly} onCheckedChange={setYearly} className="origin-left scale-140" />
        <label htmlFor={id} className="cursor-pointer text-[17px] font-medium">
          Bill yearly
        </label>
      </div>
    </div>
  )
}

function Wind() {
  const { wind, setWind } = useSail()
  return (
    <>
      <Sail wind={wind} />
      <Slider
        label="Wind"
        min={0}
        max={30}
        step={1}
        value={[wind]}
        onValueChange={([value]) => setWind(value)}
        format={(value) => `${value} kn`}
        // On the orange cloth the range has to be ink.
        className="gap-3 [--sail:var(--pitch)] [&>div>span]:text-[22px] [&>div>span]:leading-8 [&>div>span]:font-semibold [&>div>span]:text-primary"
      />
    </>
  )
}

/** cmdk's value for "nothing selected". */
const NOTHING = "-"

/**
 * Compass without its dialog: the same parts, open in the page. Choosing a
 * name prints it on the sail. cmdk scrolls its selected row into view, which
 * on load would scroll the page here, so nothing is selected until focus.
 */
function Palette() {
  const { entries, print } = useSail()
  const [selected, setSelected] = useState(NOTHING)
  return (
    <Compass open={false} hotkey={false}>
      <Command
        label="Search components"
        loop
        value={selected}
        onValueChange={setSelected}
        onFocus={() => setSelected((value) => (value === NOTHING ? entries[0].registry : value))}
        className="flex w-full flex-col overflow-hidden rounded-xl bg-surface-overlay shadow-hairline [&_kbd]:hidden"
      >
        <CompassInput placeholder="Search components" />
        <CompassList className="h-54 max-h-none">
          <CompassEmpty>No components match. Try another word.</CompassEmpty>
          {entries.map((entry) => (
            <CompassItem
              key={entry.slug}
              value={entry.registry}
              keywords={[entry.name, entry.family]}
              closeOnSelect={false}
              onSelect={() => {
                print(entry.slug)
                document.getElementById("sail")?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                })
              }}
            >
              {entry.registry}
              <CompassItemHint>{entry.family}</CompassItemHint>
            </CompassItem>
          ))}
        </CompassList>
      </Command>
    </Compass>
  )
}

/**
 * The library at work, edge to edge: every panel is the component it names.
 * Deploy runs the build log, and the slider sets the wind in the sail.
 */
export function Workbench() {
  const [run, setRun] = useState(0)

  return (
    <section aria-label="Components at work" className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-15">
      <Panel slug="build-log" className="dark min-h-118 md:col-span-6 xl:col-span-9">
        <Build key={run} run={run} />
      </Panel>
      <Panel slug="dock" className="on-cloth min-h-118 bg-sail max-md:min-h-80 md:col-span-6 xl:col-span-6">
        <div className="flex justify-center">
          <Dock aria-label="Sample project" className="origin-center sm:scale-130">
            <DockItem label="Overview" active>
              <HouseIcon strokeWidth={1.5} />
            </DockItem>
            <DockItem label="Deployments">
              <RocketIcon strokeWidth={1.5} />
            </DockItem>
            <DockItem label="Logs">
              <TerminalIcon strokeWidth={1.5} />
            </DockItem>
            <DockItem label="Domains">
              <GlobeIcon strokeWidth={1.5} />
            </DockItem>
            <DockItem label="Usage">
              <ActivityIcon strokeWidth={1.5} />
            </DockItem>
            <DockItem label="Settings">
              <SettingsIcon strokeWidth={1.5} />
            </DockItem>
          </Dock>
        </div>
      </Panel>

      <Panel slug="number-ticker" className="min-h-110 md:col-span-3 xl:col-span-5">
        <Price />
      </Panel>
      <Panel slug="sonar-button" className="on-cloth min-h-110 bg-(--fog) max-md:min-h-80 md:col-span-3 xl:col-span-5">
        <div className="flex justify-center">
          <SonarButton variant="flare" size="lg" onClick={() => setRun((value) => value + 1)} className="h-19 rounded-[18px] px-11 text-[22px]">
            Deploy now
          </SonarButton>
        </div>
      </Panel>
      <Panel slug="slider" className="on-cloth min-h-110 max-md:min-h-80 md:col-span-6 xl:col-span-5">
        <Wind />
      </Panel>

      <Panel slug="tide-text" className="on-cloth min-h-120 bg-(--ensign) max-md:min-h-80 md:col-span-6 xl:col-span-9">
        <p className="text-[clamp(54px,8.2vw,118px)] leading-none font-semibold tracking-[-0.05em]">
          Ship it
          <br />
          <TideText words={["calmly", "daily", "anywhere"]} />
        </p>
      </Panel>
      <Panel slug="compass" className="dark min-h-120 md:col-span-6 xl:col-span-6">
        <Palette />
      </Panel>
    </section>
  )
}
