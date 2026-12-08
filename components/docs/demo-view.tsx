import { notFound } from "next/navigation"
import { createElement } from "react"

import { demos } from "@/components/demos"

/** Renders one demo from the generated index, or 404s. */
export function DemoView({ component, demo }: { component: string; demo: string }) {
  const Demo = demos[component]?.[demo]
  if (!Demo) notFound()
  return createElement(Demo)
}
