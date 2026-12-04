import { products } from "@/data/products";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";
import SearchForm from "@/components/SearchForm";

async function ProductsList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const filtered = products.filter((p) => p.name.includes(q ?? ""));
  if (filtered.length === 0)
    return (
      <>
        <p>لا توجد منتجات باسم {q}</p>
        <Link href="/products">رجوع للمنتجات</Link>
      </>
    );
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 ">
      {filtered.map((p) => (
        <Link key={p.id} href={`/products/${p.slug}`}>
          <ProductCard product={p} />
        </Link>
      ))}
    </div>
  );
}

export default function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl p-4">
      <h1 className="text-2xl font-bold mb-4">المنتجات</h1>
      <Suspense fallback={null}>
        <SearchForm />
      </Suspense>
      <Suspense fallback={<p>...</p>}>
        <ProductsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
