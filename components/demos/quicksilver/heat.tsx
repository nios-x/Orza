"use client"

import { useState } from "react"

import { Quicksilver } from "@/registry/orza/ui/quicksilver"
import { Slider } from "@/registry/orza/ui/slider"

export default function QuicksilverHeat() {
  const [heat, setHeat] = useState(0.45)
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <div aria-hidden className="relative h-24 rounded-xl">
        <Quicksilver heat={heat} size={64} />
      </div>
      <Slider label="Heat" min={0} max={1} step={0.05} value={[heat]} onValueChange={([value]) => setHeat(value)} format={(value) => value.toFixed(2)} />
    </div>
  )
}
