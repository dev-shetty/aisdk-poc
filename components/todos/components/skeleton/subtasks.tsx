import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonSubtasks() {
  return (
    <div className="pl-8 mb-2 grid gap-2">
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-full max-w-[500px]" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-full max-w-[400px]" />
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-full max-w-[300px]" />
      </div>
    </div>
  )
}
