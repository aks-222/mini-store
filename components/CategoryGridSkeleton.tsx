export default function CategoryGridSkeleton({
  count = 24,
}: {
  count?: number;
}) {
  return (
    <div role="status" aria-label="جارٍ تحميل الفئات">
      <span className="sr-only">جارٍ تحميل الفئات</span>
      <div aria-hidden className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-4 rounded-lg border p-6 "
          >
            <div className="h-5 w-32 animate-pulse rounded bg-muted" />
            <div className="animate-pulse size-9 rounded-full bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
