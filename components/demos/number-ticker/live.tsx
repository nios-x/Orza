"use client"

import { useState } from "react"

import { Button } from "@/registry/orza/ui/button"
import { NumberTicker } from "@/registry/orza/ui/number-ticker"

export default function NumberTickerLive() {
  const [count, setCount] = useState(1284)
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-display-lg text-primary">
        <NumberTicker value={count} locale="en-US" />
      </p>
      <Button variant="secondary" size="sm" onClick={() => setCount((value) => value + 17)}>
        Add builds
      </Button>
    </div>
  )
}
