"use client"

import { Slider } from "@/registry/orza/ui/slider"

export default function SliderDefault() {
  return (
    <Slider label="Memory limit" defaultValue={[512]} min={128} max={2048} step={128} format={(value) => `${value} MB`} className="max-w-sm" />
  )
}
