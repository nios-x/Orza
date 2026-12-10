"use client"

import { useState } from "react"

import { CopyButton } from "@/components/site/copy-button"
import { cn } from "@/lib/orza-utils"
import { Aurora } from "@/registry/orza/ui/aurora"
import { Button } from "@/registry/orza/ui/button"
import { Slider } from "@/registry/orza/ui/slider"

const defaults = { scale: 1.3, intensity: 0.5, speed: 1, grain: 0.16 }
type Setting = keyof typeof defaults

const settings: { name: Setting; label: string; min: number; max: number; step: number }[] = [
  { name: "scale", label: "Scale", min: 0.6, max: 3, step: 0.1 },
  { name: "intensity", label: "Intensity", min: 0, max: 1, step: 0.05 },
  { name: "speed", label: "Speed", min: 0, max: 4, step: 0.25 },
  { name: "grain", label: "Grain", min: 0, max: 0.5, step: 0.02 },
]

/** Token palettes, so the copied code has no hex values either. */
const palettes = [
  { name: "Aurora", colors: ["--aurora-1", "--aurora-2", "--aurora-3", "--aurora-4"] },
  { name: "Silk", colors: ["--silk-1", "--silk-2", "--silk-3", "--silk-4"] },
  { name: "Dusk", colors: ["--aurora-1", "--aurora-3", "--silk-4", "--silk-2"] },
  { name: "Reef", colors: ["--aurora-1", "--aurora-2", "--silk-3", "--silk-4"] },
]

/** Aurora with every prop on a slider. The code underneath is what you would paste. */
export function ShaderTuner() {
  const [values, setValues] = useState(defaults)
  const [palette, setPalette] = useState(palettes[0])

  const changed = palette !== palettes[0] || settings.some(({ name }) => values[name] !== defaults[name])
  const colors = palette === palettes[0] ? [] : [`colors={[${palette.colors.map((token) => `"${token}"`).join(", ")}]}`]
  const props = [...settings.map(({ name }) => `${name}={${values[name]}}`), ...colors]
  const code = `<Aurora\n${props.map((prop) => `  ${prop}`).join("\n")}\n/>`

  return (
    <div className="grid overflow-hidden rounded-xl bg-surface-overlay shadow-hairline lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="relative isolate min-h-80 sm:min-h-120">
        <Aurora {...values} colors={palette.colors} />
      </div>

      <div className="flex flex-col gap-6 p-5 sm:p-6">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-label-sm text-secondary">Colours</legend>
          <div className="grid grid-cols-4 gap-2">
            {palettes.map((item) => (
              <label
                key={item.name}
                className={cn(
                  "flex cursor-pointer flex-col gap-1.5 text-center text-label-sm text-secondary has-checked:text-primary",
                  "[&:has(:checked)>span:first-of-type]:shadow-[0_0_0_2px_var(--surface-overlay),0_0_0_3.5px_var(--primary)]",
                  "[&:has(:focus-visible)>span:first-of-type]:outline-2 [&:has(:focus-visible)>span:first-of-type]:outline-offset-4 [&:has(:focus-visible)>span:first-of-type]:outline-flare"
                )}
              >
                <input
                  type="radio"
                  name="tuner-palette"
                  checked={palette === item}
                  onChange={() => setPalette(item)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className="h-9 rounded-md"
                  style={{ backgroundImage: `linear-gradient(to right, ${item.colors.map((token) => `var(${token})`).join(", ")})` }}
                />
                <span>{item.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {settings.map(({ name, label, ...range }) => (
          <Slider
            key={name}
            label={label}
            {...range}
            value={[values[name]]}
            onValueChange={([value]) => setValues((current) => ({ ...current, [name]: value }))}
            format={(value) => value.toFixed(2)}
          />
        ))}

        <div className="relative mt-auto rounded-lg bg-surface shadow-hairline">
          <pre tabIndex={0} aria-label="Code for these settings" className="h-46 overflow-auto p-4 pr-12 font-mono text-mono-md text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare">
            {code}
          </pre>
          <CopyButton value={code} label="Copy Aurora code" className="absolute top-2 right-2 bg-surface" />
        </div>
        <Button
          variant="secondary"
          disabled={!changed}
          onClick={() => {
            setValues(defaults)
            setPalette(palettes[0])
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
