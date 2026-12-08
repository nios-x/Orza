import { Skeleton, SkeletonText } from "@/registry/orza/ui/skeleton"

export default function SkeletonDefault() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading project" className="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-surface p-5 shadow-hairline">
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}
