"use client"

import { useState } from "react"

import { CopyButton } from "@/components/site/copy-button"
import { CommandBox } from "@/components/site/home/command-box"
import { cn } from "@/lib/orza-utils"
import { Aurora } from "@/registry/orza/ui/aurora"
import { Button } from "@/registry/orza/ui/button"
import { Silk } from "@/registry/orza/ui/silk"
import { Slider } from "@/registry/orza/ui/slider"

type Values = { scale: number; intensity: number; speed: number; grain: number }

/** Token palettes, so the copied code has no hex values either. */
const palettes = {
  Aurora: ["--aurora-1", "--aurora-2", "--aurora-3", "--aurora-4"],
  Silk: ["--silk-1", "--silk-2", "--silk-3", "--silk-4"],
  Dusk: ["--aurora-1", "--aurora-3", "--silk-4", "--silk-2"],
  Reef: ["--aurora-1", "--aurora-2", "--silk-3", "--silk-4"],
}
type Palette = keyof typeof palettes

/** Each shader with the defaults it ships with. */
const shaders = {
  Aurora: { slug: "aurora", Shader: Aurora, values: { scale: 1.3, intensity: 0.5, speed: 1, grain: 0.16 }, palette: "Aurora" },
  Silk: { slug: "silk", Shader: Silk, values: { scale: 1.5, intensity: 0.55, speed: 1, grain: 0.04 }, palette: "Silk" },
} as const
type ShaderName = keyof typeof shaders

const settings: { name: keyof Values; label: string; min: number; max: number; step: number }[] = [
  { name: "scale", label: "Scale", min: 0.6, max: 3, step: 0.1 },
  { name: "intensity", label: "Intensity", min: 0, max: 1, step: 0.05 },
  { name: "speed", label: "Speed", min: 0, max: 4, step: 0.25 },
  { name: "grain", label: "Grain", min: 0, max: 0.5, step: 0.02 },
]

/**
 * A shader edge to edge, and every prop it takes on the sheet beside it. The
 * code at the bottom is what you would paste.
 */
export function ShaderTuner({ id, title }: { id: string; title: string }) {
  const [name, setName] = useState<ShaderName>("Aurora")
  const { slug, Shader, values: defaults, palette: ownPalette } = shaders[name]
  const [values, setValues] = useState<Values>(defaults)
  const [palette, setPalette] = useState<Palette>(ownPalette)

  const reset = (next: ShaderName) => {
    setName(next)
    setValues(shaders[next].values)
    setPalette(shaders[next].palette)
  }

  const changed = palette !== ownPalette || settings.some((setting) => values[setting.name] !== defaults[setting.name])
  const colors = palette === ownPalette ? [] : [`colors={[${palettes[palette].map((token) => `"${token}"`).join(", ")}]}`]
  const props = [...settings.map((setting) => `${setting.name}={${values[setting.name]}}`), ...colors]
  const code = `<${name}\n${props.map((prop) => `  ${prop}`).join("\n")}\n/>`

  return (
    <section aria-labelledby={id} className="@container relative isolate overflow-hidden bg-background pt-72 lg:pt-28">
      <Shader key={name} {...values} colors={palettes[palette]} className="motion-safe:animate-fade-in" />

      {/* The sheet: page colour, flush with the page below and to the left, its content on the page margin. */}
      <div className="flex flex-col gap-7 bg-background px-4 pt-8 sm:px-6 lg:w-[calc(max(24px,(100cqw-1152px)/2)+520px)] lg:pt-10 lg:pr-10 lg:pl-[max(24px,calc((100cqw-1152px)/2))]">
        <h2 id={id} className="text-headline-md text-balance text-primary sm:text-headline-lg">
          {title}
        </h2>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <fieldset>
            <legend className="mb-2 text-label-sm text-secondary">Shader</legend>
            <div className="flex w-fit rounded-md bg-surface-raised p-0.5">
              {(Object.keys(shaders) as ShaderName[]).map((item) => (
                <label
                  key={item}
                  className={cn(
                    "flex h-8 cursor-pointer items-center rounded-[8px] px-3.5 text-label-md text-secondary transition-colors duration-150 ease-standard select-none hover:text-primary",
                    "has-checked:bg-surface-overlay has-checked:text-primary has-checked:shadow-hairline",
                    "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-flare"
                  )}
                >
                  <input type="radio" name="tuner-shader" checked={name === item} onChange={() => reset(item)} className="sr-only" />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-label-sm text-secondary">Colours</legend>
            <div className="flex gap-2.5">
              {(Object.keys(palettes) as Palette[]).map((item) => (
                <label
                  key={item}
                  title={item}
                  className={cn(
                    "size-9 cursor-pointer rounded-md",
                    "has-checked:shadow-[0_0_0_2px_var(--background),0_0_0_3.5px_var(--primary)]",
                    "has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-flare"
                  )}
                  style={{ backgroundImage: `linear-gradient(115deg, ${palettes[item].map((token) => `var(${token})`).join(", ")})` }}
                >
                  <input type="radio" name="tuner-palette" checked={palette === item} onChange={() => setPalette(item)} className="sr-only" />
                  <span className="sr-only">{item}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {settings.map(({ name: setting, label, ...range }) => (
            <Slider
              key={setting}
              label={label}
              {...range}
              value={[values[setting]]}
              onValueChange={([value]) => setValues((current) => ({ ...current, [setting]: value }))}
              format={(value) => value.toFixed(2)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <CommandBox command={`npx shadcn@latest add @orza/${slug}`} label={`Copy install command for ${name}`} className="bg-surface" />
          <div className="relative rounded-lg bg-surface shadow-hairline">
            <pre
              tabIndex={0}
              aria-label="Code for these settings"
              className="h-46 overflow-auto p-4 pr-12 font-mono text-mono-md text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"
            >
              {code}
            </pre>
            <CopyButton value={code} label={`Copy ${name} code`} className="absolute top-2 right-2 bg-surface" />
          </div>
          <Button variant="ghost" disabled={!changed} onClick={() => reset(name)} className="self-start">
            Reset
          </Button>
        </div>
      </div>
    </section>
  )
}
