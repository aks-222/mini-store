import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { buttonVariants } from "@/components/ui/button";
import { getProducts } from "@/lib/api/products";
import { Suspense } from "react";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

async function Featured() {
  const products = await getProducts();
  const featured = products.slice(0, 4);
  return (
    <>
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">مختارات من المتجر</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {products.length} قطعة متاحة الآن
          </p>
        </div>
        <Link
          href="/products"
          className="text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          كل المنتجات
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {featured.map((product) => (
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

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <section className="border-b py-16 md:py-24">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          مجموعة 2026
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.15] font-semibold md:text-5xl lg:text-6xl">
          أساسيات يومية، بتفاصيل مدروسة.
        </h1>
        <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground md:text-base">
          تيشيرتات وقمصان وجينز، وساعات وحزامات وكابات. قطع بسيطة تلبسها كل يوم،
          ومختارة عشان تكمّل بعضها.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/products" className={buttonVariants({ size: "lg" })}>
            تصفح المتجر
          </Link>
          <Link
            href="/categories"
            className="text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            تصفح حسب الفئة
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <Suspense fallback={<ProductGridSkeleton count={4} />}>
          <Featured />
        </Suspense>
      </section>

      <section className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
        {[
          { title: "توصيل لكل المحافظات", note: "2–5 أيام عمل" },
          { title: "استبدال سهل", note: "خلال 14 يوم" },
          { title: "دفع عند الاستلام", note: "بدون بطاقة" },
        ].map((item) => (
          <div key={item.title} className="bg-background p-6">
            <p className="text-sm font-medium">{item.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
