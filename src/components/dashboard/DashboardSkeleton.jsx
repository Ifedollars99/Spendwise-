import { Card } from '../ui/Card'
import { Skeleton } from '../ui/Skeleton'

export function DashboardSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12"
      aria-busy="true"
      aria-label="Loading your overview"
    >
      <div className="lg:col-span-1 xl:col-span-7">
        <div className="flex h-full min-h-[310px] flex-col justify-between rounded-[26px] border border-line bg-surface p-6 sm:p-7">
          <Skeleton className="h-4 w-40" />
          <div>
            <Skeleton className="h-11 w-[68%] max-w-[360px]" />
            <Skeleton className="mt-4 h-7 w-56 rounded-full" />
          </div>
          <div className="grid grid-cols-2 gap-5 border-t border-line pt-5">
            <div>
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-2.5 h-4 w-28" />
            </div>
            <div>
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-2.5 h-4 w-28" />
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 xl:col-span-5">
        <Card className="flex h-full min-h-[310px] flex-col p-6">
          <div className="flex items-start justify-between">
            <div>
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-2.5 h-5 w-36" />
            </div>
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <Skeleton className="h-4 w-20" />
              <Skeleton className="mt-3 h-6 w-32" />
            </div>
            <div>
              <Skeleton className="h-4 w-20" />
              <Skeleton className="mt-3 h-6 w-32" />
            </div>
          </div>
          <Skeleton className="mt-7 h-2 w-full rounded-full" />
          <div className="mt-auto flex items-end justify-between border-t border-line pt-5">
            <div>
              <Skeleton className="h-3 w-16" />
              <Skeleton className="mt-2.5 h-6 w-32" />
            </div>
            <div>
              <Skeleton className="h-3 w-16" />
              <Skeleton className="mt-2.5 h-6 w-16" />
            </div>
          </div>
        </Card>
      </div>
      <div className="lg:col-span-1 xl:col-span-7">
        <Card className="h-full p-5 sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <Skeleton className="h-5 w-44" />
              <Skeleton className="mt-2 h-3 w-56" />
            </div>
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
          <Skeleton className="mt-8 h-[280px] w-full rounded-2xl" />
        </Card>
      </div>
      <div className="lg:col-span-1 xl:col-span-5">
        <Card className="h-full p-5 sm:p-6">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mt-2 h-3 w-44" />
          <Skeleton className="mx-auto mt-6 h-[190px] w-[190px] rounded-full" />
          <div className="mt-5 space-y-3">
            {[0, 1, 2, 3].map((row) => (
              <Skeleton key={row} className="h-3.5 w-full" />
            ))}
          </div>
        </Card>
      </div>
      <div className="lg:col-span-1 xl:col-span-7">
        <Card className="h-full p-5 sm:p-6">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="mt-2 h-3 w-52" />
          <div className="mt-5 space-y-3">
            {[0, 1, 2, 3, 4].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="flex-1">
                  <Skeleton className="h-3.5 w-2/5" />
                  <Skeleton className="mt-2 h-3 w-1/4" />
                </div>
                <Skeleton className="h-3.5 w-20" />
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="lg:col-span-1 xl:col-span-5">
        <Card className="h-full p-5 sm:p-6">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-3 w-48" />
          <div className="mt-5 space-y-4">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="flex-1">
                  <Skeleton className="h-3.5 w-1/2" />
                  <Skeleton className="mt-2 h-3 w-1/4" />
                </div>
                <Skeleton className="h-3.5 w-16" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
