export default function BlogPostLoading() {
  return (
    <article className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      {/* Meta skeleton */}
      <div className="flex flex-wrap gap-2">
        <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
        <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-6 w-16 animate-pulse rounded-full bg-muted" />
      </div>

      {/* Title skeleton */}
      <div className="space-y-4">
        <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-5 w-full animate-pulse rounded bg-muted" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
      </div>

      {/* Cover image skeleton */}
      <div className="aspect-[21/9] animate-pulse rounded-2xl bg-muted" />

      {/* Content skeleton */}
      <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:items-start">
        <div className="space-y-6">
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="h-5 w-1/3 animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl bg-muted" />
      </div>
    </article>
  );
}
