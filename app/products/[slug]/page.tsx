import Link from "next/link";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import WishListButton from "@/components/WishListButton";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <>
      <Link href="/products">رجوع</Link>
      <h1>{product.name}</h1>
      <p>{product.category}</p>
      <p>{product.description}</p>
      <span>{product.price}</span>
      <AddToCartButton product={product} />
      <WishListButton product={product} />
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p>...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
