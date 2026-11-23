import { products } from "@/data/products";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";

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
      <h1>{slug}</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {categoryProducts.map((product) => (
          <Link key={product.id} href={`/products/${product.slug}`}>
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
    <Suspense fallback={<p>...</p>}>
      <CategoryDetails params={params} />
    </Suspense>
  );
}
