import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";
import SearchForm from "@/components/SearchForm";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getProducts } from "@/lib/api/products";
import { buttonVariants } from "@/components/ui/button";

async function ProductsList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sort?: string }>;
}) {
  const { q, sort } = await searchParams;
  const filtered = await getProducts(q);
  let list = filtered;
  if (sort === "asc") {
    list = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    list = [...filtered].sort((a, b) => b.price - a.price);
  }
  if (list.length === 0)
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
        عدد المنتجات: {list.length}
      </p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="group block">
            <ProductCard product={p} />
          </Link>
        ))}
      </div>
    </>
  );
}

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sort?: string }>;
}) {
  const { q, sort } = await searchParams;
  const qpart = q ? "&q=" + q : "";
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
          <div className="flex gap-2">
            <Link
              className={buttonVariants({
                variant: sort === "asc" ? "default" : "outline",
                size: "sm",
              })}
              href={`/products?sort=asc${qpart}`}
            >
              الارخص
            </Link>
            <Link
              className={buttonVariants({
                variant: sort === "desc" ? "default" : "outline",
                size: "sm",
              })}
              href={`/products?sort=desc${qpart}`}
            >
              الاغلى
            </Link>
          </div>
        </Suspense>
      </div>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
