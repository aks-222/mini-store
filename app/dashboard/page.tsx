import { Suspense } from "react";
import { getProducts } from "@/lib/api/products";
import DashboardView from "@/components/DashboardView";

async function DashboardData() {
  const products = await getProducts();
  return <DashboardView productCount={products.length} />;
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:py-14">
      <div className="border-b pb-6">
        <div className="h-8 w-40 animate-pulse rounded bg-accent" />
        <div className="mt-3 h-4 w-56 animate-pulse rounded bg-accent" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border p-4">
            <div className="h-3 w-20 animate-pulse rounded bg-accent" />
            <div className="mt-3 h-6 w-12 animate-pulse rounded bg-accent" />
          </div>
        ))}
      </div>
      <div className="h-40 rounded-lg border bg-accent/30" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardData />
    </Suspense>
  );
}
