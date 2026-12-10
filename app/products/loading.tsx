import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-8 border-b pb-6">
        <div className="h-7 w-36 animate-pulse rounded bg-accent" />
        <div className="mt-3 h-4 w-64 animate-pulse rounded bg-accent" />
        <div className="mt-4 md:mt-0 h-9 w-full max-w-sm animate-pulse rounded bg-accent" />
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
