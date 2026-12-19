import { Card } from '../ui/Card'
import { Skeleton } from '../ui/Skeleton'

export function AnalyticsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading spending analytics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((card) => (
          <Card key={card} className="p-5">
            <div className="flex items-start justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-8 rounded-[10px]" />
            </div>
            <Skeleton className="mt-5 h-8 w-3/4" />
            <Skeleton className="mt-4 h-3 w-2/3" />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
        <div className="lg:col-span-1 xl:col-span-8">
          <Card className="h-full p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <Skeleton className="h-5 w-48" />
                <Skeleton className="mt-2 h-3 w-60" />
              </div>
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <Skeleton className="mt-8 h-[280px] w-full rounded-2xl" />
          </Card>
        </div>
        <div className="lg:col-span-1 xl:col-span-4">
          <Card className="h-full p-5 sm:p-6">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="mt-2 h-3 w-52" />
            <div className="mt-6 space-y-6">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex gap-3">
                  <Skeleton className="h-8 w-8 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="mt-2.5 h-1.5 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="lg:col-span-1 xl:col-span-7">
          <Card className="h-full p-5 sm:p-6">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="mt-2 h-3 w-64" />
            <div className="mt-5 space-y-5">
              {[0, 1, 2, 3, 4, 5].map((row) => (
                <div key={row} className="flex gap-3">
                  <Skeleton className="h-8 w-8 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-1/3" />
                    <Skeleton className="mt-2.5 h-1.5 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="lg:col-span-1 xl:col-span-5">
          <Card className="h-full p-5 sm:p-6">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="mt-2 h-3 w-52" />
            <div className="mt-6 space-y-5">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex gap-3">
                  <Skeleton className="h-9 w-9 rounded-xl" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-2/3" />
                    <Skeleton className="mt-2 h-3 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
