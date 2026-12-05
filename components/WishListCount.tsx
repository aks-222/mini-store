"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishList } from "@/context/WishListContext";

export default function WishListCount() {
  const { items } = useWishList();

  return (
    <Link
      href="/wishlist"
      aria-label={`المفضلة (${items.length})`}
      className="relative inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Heart className="size-4" />
      {items.length > 0 && (
        <span
          key={items.length}
          className="absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold text-background animate-in zoom-in-75 fade-in duration-200 motion-reduce:animate-none"
        >
          {items.length}
        </span>
      )}
    </Link>
  );
}
