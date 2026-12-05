"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartCount() {
  const { items } = useCart();
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label={`السلة (${totalCount})`}
      className="relative inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <ShoppingBag className="size-4" />
      {totalCount > 0 && (
        <span
          key={totalCount}
          className="absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold text-background animate-in zoom-in-75 fade-in duration-200 motion-reduce:animate-none"
        >
          {totalCount}
        </span>
      )}
    </Link>
  );
}
