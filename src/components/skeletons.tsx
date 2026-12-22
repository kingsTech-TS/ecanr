// Server-safe skeletons (pure CSS shimmer) — used by loading.tsx routes and the explorer's first paint.

export function DatabaseCardSkeleton() {
  return (
    <div className="flex flex-col border border-forest/15 bg-paper-50">
      <div className="flex items-center gap-3 px-6 pt-5">
        <div className="skeleton h-3.5 w-3.5 rounded-full" />
        <div className="skeleton h-3 w-28" />
      </div>
      <div className="skeleton mx-6 mt-4 h-32" />
      <div className="px-6 pt-5">
        <div className="skeleton h-7 w-1/2" />
        <div className="skeleton mt-2 h-3 w-1/3" />
        <div className="mt-4 space-y-2">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-11/12" />
          <div className="skeleton h-3 w-4/5" />
        </div>
        <div className="mt-5 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-3" />
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-forest/15 px-6 py-4">
        <div className="skeleton h-4 w-28" />
        <div className="skeleton h-5 w-5" />
      </div>
    </div>
  )
}

export function DatabaseGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading resources">
      {Array.from({ length: count }).map((_, i) => (
        <DatabaseCardSkeleton key={i} />
      ))}
    </div>
  )
}

/** Full-page skeleton mirroring the masthead + hero layout. */
export function PageSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[90rem] px-4 pt-5 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between border-t border-forest/80 py-4">
          <div className="flex items-center gap-4">
            <div className="skeleton h-14 w-14 rounded-full" />
            <div className="skeleton h-5 w-56" />
          </div>
          <div className="skeleton h-10 w-32 rounded-full" />
        </div>
        <div className="rule-double" />
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-8">
          <div className="skeleton h-3 w-64" />
          <div className="skeleton mt-6 h-24 w-4/5" />
          <div className="skeleton mt-3 h-24 w-3/5" />
          <div className="skeleton mt-8 h-4 w-full max-w-xl" />
          <div className="skeleton mt-2 h-4 w-3/4 max-w-xl" />
          <div className="skeleton mt-10 h-12 max-w-2xl" />
        </div>
        <div className="rounded-b-2xl rounded-t-[999px] bg-forest p-7 pt-44 lg:col-span-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton skeleton-dark mt-3 h-10" />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
        <div className="skeleton h-3 w-40" />
        <div className="skeleton mb-10 mt-3 h-12 w-72" />
        <DatabaseGridSkeleton />
      </div>
    </div>
  )
}
