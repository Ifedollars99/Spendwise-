import { Card } from '../ui/Card'
import { Skeleton } from '../ui/Skeleton'

export function TransactionsSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading transactions">
      <Card className="p-3">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.6fr)_repeat(3,minmax(120px,1fr))_auto]">
          <Skeleton className="h-10 rounded-xl sm:col-span-2 xl:col-span-1" />
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="hidden h-10 rounded-xl xl:block xl:w-20" />
        </div>
      </Card>

      <div className="flex items-center justify-between px-1">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="hidden h-3.5 w-28 sm:block" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center gap-4 border-b border-line bg-surface-2/60 px-5 py-3.5">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="ml-auto h-3 w-16" />
          <Skeleton className="hidden h-3 w-20 sm:block" />
        </div>
        <div>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
            <div
              key={row}
              className="flex items-center gap-3.5 border-b border-line px-4 py-4 last:border-b-0 sm:px-5"
            >
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="min-w-0 flex-1">
                <Skeleton className="h-3.5 w-2/5 max-w-[220px]" />
                <Skeleton className="mt-2 h-3 w-1/4 max-w-[110px]" />
              </div>
              <Skeleton className="hidden h-3.5 w-24 sm:block" />
              <Skeleton className="hidden h-3.5 w-16 md:block" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3.5">
          <Skeleton className="h-3.5 w-36" />
          <Skeleton className="h-8 w-40 rounded-lg" />
        </div>
      </Card>
    </div>
  )
}
