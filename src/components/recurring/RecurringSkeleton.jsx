import { Card } from '../ui/Card'
import { Skeleton } from '../ui/Skeleton'

export function RecurringSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading recurring expenses">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[0, 1, 2].map((card) => (
          <Card key={card} className="p-5">
            <div className="flex items-start justify-between">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-8 w-8 rounded-[10px]" />
            </div>
            <Skeleton className="mt-5 h-8 w-3/4" />
            <Skeleton className="mt-4 h-3 w-2/3" />
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-start justify-between px-5 py-4">
          <div>
            <Skeleton className="h-5 w-48" />
            <Skeleton className="mt-2 h-3 w-64" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <div className="border-t border-line">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              className="flex items-center gap-3.5 border-b border-line px-5 py-4 last:border-b-0"
            >
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1">
                <Skeleton className="h-3.5 w-2/5 max-w-[220px]" />
                <Skeleton className="mt-2 h-3 w-1/4 max-w-[130px]" />
              </div>
              <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
              <Skeleton className="hidden h-3.5 w-24 md:block" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
