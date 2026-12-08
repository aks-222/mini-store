import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import AddToCartIconButton from "@/components/AddToCartIconButton";
import WishListButton from "@/components/WishListButton";
import ProductDetailSkeleton from "@/components/ProductDetailSkeleton";
import { categoryLabel } from "@/lib/categories";
import { getProduct } from "@/lib/api/products";
import Image from "next/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "منتج غير موجود" };
  return { title: product.name, description: product.description };
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  return (
    <>
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowRight className="size-3.5" />
        كل المنتجات
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          {product.image ? (
            <Image
              fill
              priority
              src={product.image}
              alt={product.name}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <>
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex size-32 items-center justify-center rounded-full border border-foreground/10 text-5xl font-medium text-foreground/25">
                  {product.name.charAt(0)}
                </span>
              </span>
            </>
          )}
          <span className="absolute start-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur">
            {categoryLabel(product.category)}
          </span>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {categoryLabel(product.category)}
          </p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold tabular-nums">
            {product.price} ج.م
          </p>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToCartIconButton
              product={product}
              size="lg"
              className="sm:w-auto"
            />
            <WishListButton product={product} withLabel />
          </div>

          <dl className="mt-10 space-y-2 border-t pt-6 text-xs text-muted-foreground">
            <div className="flex items-center justify-between gap-4">
              <dt>التوصيل</dt>
              <dd>2–5 أيام عمل</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>الاستبدال</dt>
              <dd>خلال 14 يوم</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}
