"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import EmptyState from "@/components/EmptyState";
import { useWishList } from "@/context/WishListContext";

export default function WishListPage() {
  const { items } = useWishList();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <div className="mb-8 flex items-end justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-semibold md:text-4xl">المفضلة</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {items.length > 0
              ? `${items.length} قطعة محفوظة.`
              : "القطع اللي بتحبها هتظهر هنا."}
          </p>
        </div>
        {items.length > 0 && (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Heart className="size-3.5 fill-current" />
            {items.length}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="المفضلة فاضية"
          description="اضغط على القلب في أي منتج عشان تحفظه هنا."
          actionHref="/products"
          actionLabel="تصفح المنتجات"
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group block"
            >
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
