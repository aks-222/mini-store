"use client";

import { Heart } from "lucide-react";
import { cn } from "cn";
import { useWishList } from "@/context/WishListContext";
import { Product } from "@/types/product";

export default function WishListButton({
  product,
  withLabel = false,
}: {
  product: Product;
  withLabel?: boolean;
}) {
  const { isInWishList, toggleItem } = useWishList();
  const active = isInWishList(product.id);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    toggleItem(product);
  }

  if (withLabel) {
    return (
      <button
        type="button"
        aria-pressed={active}
        aria-label={active ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
        onClick={handleClick}
        className={cn(
          "inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:bg-muted",
          active && "text-brand",
        )}
      >
        <Heart className={cn("size-4", active && "fill-current")} />
        {active ? "في المفضلة" : "أضف إلى المفضلة"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
      onClick={handleClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full bg-background/80 text-muted-foreground backdrop-blur transition-colors hover:text-foreground",
        active && "text-brand",
      )}
    >
      <Heart className={cn("size-4", active && "fill-current")} />
    </button>
  );
}
