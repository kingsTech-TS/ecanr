// Server-safe skeletons (pure CSS shimmer) — used by loading.tsx routes and the explorer's first paint.

export function DatabaseCardSkeleton() {
  return (
    <div className="flex flex-col rounded-[1.75rem] border border-charcoal/10 bg-ivory-50 p-6">
      <div className="flex items-start justify-between">
        <div className="skeleton h-14 w-20 rounded-xl" />
        <div className="skeleton h-14 w-24 rounded-xl" />
      </div>
      <div className="skeleton mt-5 h-6 w-1/2" />
      <div className="skeleton mt-2 h-3 w-1/3" />
      <div className="mt-4 space-y-2">
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-11/12" />
        <div className="skeleton h-3 w-4/5" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-y border-charcoal/10 py-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-9" />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {[64, 80, 56, 72].map((w, i) => (
          <div key={i} className="skeleton h-6 rounded-md" style={{ width: w }} />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="skeleton h-4 w-28" />
        <div className="skeleton h-11 w-11 rounded-full" />
      </div>
    </div>
  )
}

export function DatabaseGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3" aria-busy="true" aria-label="Loading resources">
      {Array.from({ length: count }).map((_, i) => (
        <DatabaseCardSkeleton key={i} />
      ))}
    </div>
  )
}

/** Full-page skeleton mirroring the sidebar + bento layout. */
export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-ivory-50 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
      {/* sidebar */}
      <div className="hidden h-screen flex-col border-r border-charcoal/10 bg-ivory/70 px-7 py-8 lg:flex">
        <div className="skeleton h-20 w-24 rounded-xl" />
        <div className="skeleton mt-5 h-5 w-4/5" />
        <div className="skeleton mt-2 h-3 w-1/2" />
        <div className="mt-8 space-y-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="skeleton h-8 rounded-xl" />
          ))}
        </div>
        <div className="skeleton mt-auto h-12 rounded-2xl" />
      </div>

      <div className="px-4 py-4 sm:px-6 lg:px-10 lg:py-10">
        {/* mobile bar */}
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3">
            <div className="skeleton h-14 w-14 rounded-lg" />
            <div className="skeleton h-4 w-40" />
          </div>
          <div className="skeleton h-8 w-24 rounded-full" />
        </div>

        {/* bento */}
        <div className="grid gap-4 md:grid-cols-6">
          <div className="rounded-[1.75rem] bg-forest p-6 sm:p-8 md:col-span-4 md:row-span-2">
            <div className="skeleton skeleton-dark h-3 w-32" />
            <div className="skeleton skeleton-dark mt-4 h-11 w-3/5" />
            <div className="skeleton skeleton-dark mt-3 h-11 w-2/5" />
            <div className="skeleton skeleton-dark mt-4 h-4 w-4/5" />
            <div className="skeleton skeleton-dark mt-2 h-4 w-3/5" />
            <div className="skeleton skeleton-dark mt-6 h-12 max-w-xl rounded-xl" />
          </div>
          <div className="skeleton h-40 rounded-[1.75rem] bg-gold-100 md:col-span-2" />
          <div className="skeleton h-40 rounded-[1.75rem] md:col-span-2" />
        </div>

        <div className="skeleton mt-14 h-3 w-28" />
        <div className="skeleton mb-6 mt-3 h-9 w-56" />
        <DatabaseGridSkeleton />
      </div>
    </div>
  )
}
