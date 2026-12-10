"use client"

import { Slider } from "@/registry/orza/ui/slider"

export default function SliderStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider aria-label="Volume" defaultValue={[40]} />
      <Slider label="Build timeout" defaultValue={[15]} max={60} format={(value) => `${value} min`} disabled />
    </div>
  )
}
