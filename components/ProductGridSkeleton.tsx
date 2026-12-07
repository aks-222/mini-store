export default function ProductGridSkeleton({
  count = 8,
}: {
  count?: number;
}) {
  return (
    <div role="status" aria-label="جارٍ تحميل المنتجات">
      <span className="sr-only">جارٍ تحميل المنتجات…</span>
      <div
        aria-hidden
        className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4"
      >
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg border bg-card"
          >
            <div className="aspect-[4/5] animate-pulse bg-muted" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
            </div>
            <div className="p-3 pt-0">
              <div className="h-9 w-full animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
