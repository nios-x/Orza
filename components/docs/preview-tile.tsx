import Link from "next/link"

import { DemoStage } from "@/components/docs/demo-stage"
import { TilePlayer } from "@/components/docs/tile-player"
import { CopyPromptButton } from "@/components/docs/copy-prompt-button"
import { CopyButton } from "@/components/site/copy-button"
import { buildPrompt, installCommand } from "@/lib/docs/prompt"
import type { ComponentDoc } from "@/lib/docs/types"
import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/**
 * Gallery tile (DESIGN.md, Preview tile): a 280px stage with the live demo,
 * then name, Copy prompt and Install on one line, and author and tags under it. The whole tile
 * links to the component page; the stage itself is inert. TilePlayer mounts
 * the demo once it is in view and plays it on hover.
 */
export function PreviewTile({ doc }: { doc: ComponentDoc }) {
  const block = doc.kind === "block"
  return (
    <TilePlayer
      // min-w-0: a wide demo (scaled down visually) must not widen the grid track.
      className="group relative flex min-w-0 flex-col gap-4"
      // A block frame is a whole page: remounting it on hover would reload it.
      replay={!block}
      stageClassName={cn(
        "stage-grid flex h-70 items-center justify-center overflow-hidden rounded-xl shadow-hairline transition-shadow duration-150",
        block ? "items-stretch" : "p-6"
      )}
      stage={<DemoStage doc={{ slug: doc.slug, name: doc.name, kind: doc.kind, tile: doc.tile, demo: doc.demos[0].slug }} />}
    >
      {/* The stage's edge, above the demo: liquid metal under the pointer. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-70 rounded-xl">
        <Quicksilver ring={2} heat={0.06} onHover hover="article" />
      </div>
      <div className="flex min-w-0 flex-col px-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 truncate text-title-md text-primary">
            <Link
              href={`/components/${doc.slug}`}
              className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {doc.name}
            </Link>
          </h3>
          <div className="relative z-10 flex shrink-0 items-center">
            <CopyPromptButton prompt={buildPrompt(doc)} name={doc.name} variant="ghost" size="icon-sm" iconOnly />
            <CopyButton value={installCommand(doc)} label={`Copy install command for ${doc.name}`} />
          </div>
        </div>
        <p className="truncate text-body-sm text-tertiary">
          {doc.author} · {doc.tags.join(", ")}
        </p>
      </div>
    </TilePlayer>
  )
}
