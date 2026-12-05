import { products } from "@/data/products";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categoryLabel } from "@/lib/categories";

export function generateStaticParams() {
  const categories = [...new Set(products.map((p) => p.category))];
  return categories.map((category) => ({ slug: category }));
}

async function CategoryDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryProducts = products.filter((p) => p.category === slug);
  if (categoryProducts.length === 0) notFound();

  return (
    <>
      <div className="mb-8 border-b pb-6">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowRight className="size-3.5" />
          كل الفئات
        </Link>
        <h1 className="mt-5 text-3xl font-semibold md:text-4xl">
          {categoryLabel(slug)}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {categoryProducts.length} قطع متاحة في الفئة دي.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {categoryProducts.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group block"
          >
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <Suspense fallback={<p className="text-sm text-muted-foreground">...</p>}>
        <CategoryDetails params={params} />
      </Suspense>
    </div>
  );
}
