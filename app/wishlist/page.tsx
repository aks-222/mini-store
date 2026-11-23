"use client";

import ProductCard from "@/components/ProductCard";
import { useWishList } from "@/context/WishListContext";
import Link from "next/link";

export default function WishListPage() {
  const { items } = useWishList();
  if (items.length === 0) {
    return (
      <>
        <p>المفضلة فاضية</p>
        <Link href="/products">رجوع للمنتجات</Link>
      </>
    );
  }

  return (
    <>
      <h1>المفضلة</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {items.map((product) => (
          <Link key={product.id} href={`/products/${product.slug}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </>
  );
}
