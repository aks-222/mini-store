export default function ProductDetailSkeleton() {
  return (
    <div role="status" aria-label="جارٍ تحميل المنتج">
      <span className="sr-only">جارٍ تحميل المنتج…</span>
      <div aria-hidden className="space-y-6">
        <div className="h-3 w-24 animate-pulse rounded bg-muted" />
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="aspect-[4/5] animate-pulse bg-muted" />
          <div className="flex flex-col justify-center space-y-4">
            <div className="h-3 w-20 animate-pulse rounded bg-muted" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-7 w-28 animate-pulse rounded bg-muted" />
            <div className="space-y-2">
              <div className="h-3 w-full animate-pulse rounded bg-muted" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-muted" />
              <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
            </div>
            <div className="flex gap-3">
              <div className="h-10 w-40 animate-pulse rounded bg-muted" />
              <div className="h-10 w-40 animate-pulse rounded bg-muted" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
