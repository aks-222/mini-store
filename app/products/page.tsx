import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";
import SearchForm from "@/components/SearchForm";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getProducts } from "@/lib/api/products";

async function ProductsList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const filtered = await getProducts(q);
  if (filtered.length === 0)
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          {q ? `لا توجد منتجات تطابق «${q}»` : "لا توجد منتجات حاليًا"}
        </p>
        <Link
          href="/products"
          className="text-sm font-medium text-brand underline underline-offset-4"
        >
          عرض كل المنتجات
        </Link>
      </div>
    );

  return (
    <>
      <p className="mb-6 text-xs tracking-wide text-muted-foreground uppercase">
        عدد المنتجات: {filtered.length}
      </p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="group block">
            <ProductCard product={p} />
          </Link>
        ))}
      </div>
    </>
  );
}

export default function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-6 border-b pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">المنتجات</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            كل القطع المتاحة في المتجر.
          </p>
        </div>
        <Suspense fallback={null}>
          <SearchForm />
        </Suspense>
      </div>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
