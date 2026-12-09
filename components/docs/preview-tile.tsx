import Link from "next/link"

import { BlockFrame } from "@/components/docs/block-frame"
import { LazyDemo } from "@/components/demos/lazy"
import { TilePlayer } from "@/components/docs/tile-player"
import { CopyPromptButton } from "@/components/docs/copy-prompt-button"
import { CopyButton } from "@/components/site/copy-button"
import { buildPrompt, installCommand } from "@/lib/docs/prompt"
import type { ComponentDoc } from "@/lib/docs/types"
import { cn } from "@/lib/orza-utils"

/**
 * Gallery tile (DESIGN.md, Preview tile): a 280px stage with the live demo,
 * then name, author and tags, then Copy prompt and Install. The whole tile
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
        "stage-grid flex h-70 items-center justify-center overflow-hidden rounded-xl shadow-hairline transition-shadow duration-150 group-hover:shadow-raised",
        block ? "items-stretch" : "p-6"
      )}
      stage={
        block ? (
          <BlockFrame src={`/preview/${doc.slug}/${doc.demos[0].slug}`} title={`${doc.name} preview`} fit="crop" />
        ) : doc.tile ? (
          <div className="flex shrink-0 justify-center" style={{ width: doc.tile.width, scale: doc.tile.scale }}>
            <LazyDemo component={doc.slug} demo={doc.demos[0].slug} />
          </div>
        ) : (
          <LazyDemo component={doc.slug} demo={doc.demos[0].slug} />
        )
      }
    >
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-title-md text-primary">
            <Link
              href={`/components/${doc.slug}`}
              className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {doc.name}
            </Link>
          </h3>
          <p className="text-body-sm text-tertiary">
            {doc.author} · {doc.tags.join(", ")}
          </p>
        </div>
        <div className="relative z-10 flex shrink-0 items-center gap-1">
          <CopyPromptButton prompt={buildPrompt(doc)} name={doc.name} variant="ghost" size="sm" />
          <CopyButton value={installCommand(doc)} label={`Copy install command for ${doc.name}`} />
        </div>
      </div>
    </TilePlayer>
  )
}
