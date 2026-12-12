import { LazyDemo } from "@/components/demos/lazy"
import { BlockFrame } from "@/components/docs/block-frame"
import type { ComponentDoc } from "@/lib/docs/types"

/** The part of a component's docs a preview needs, small enough to send to the client. */
export type DemoSummary = Pick<ComponentDoc, "slug" | "name" | "kind" | "tile"> & { demo: string }

/**
 * A component's first demo, scaled to fit a small stage. Blocks render in a
 * desktop-width frame. The docs set a scale for gallery tiles; on a wider
 * stage, pass its inner `width` and the demo fills it.
 */
export function DemoStage({ doc, width }: { doc: DemoSummary; width?: number }) {
  if (doc.kind === "block") {
    return <BlockFrame src={`/preview/${doc.slug}/${doc.demo}`} title={`${doc.name} preview`} fit="crop" />
  }
  const demo = <LazyDemo component={doc.slug} demo={doc.demo} />
  if (!doc.tile) return demo
  const scale = width && doc.tile.width ? Math.min(0.8, width / doc.tile.width) : doc.tile.scale
  return (
    <div className="flex shrink-0 justify-center" style={{ width: doc.tile.width, scale }}>
      {demo}
    </div>
  )
}
