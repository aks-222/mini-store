"use client";

import { useWishList } from "@/context/WishListContext";
import { Product } from "@/types/product";

export default function WishListButton({ product }: { product: Product }) {
  const { isInWishList, toggleItem } = useWishList();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        toggleItem(product);
      }}
    >
      {isInWishList(product.id) ? "❤️" : "🤍"}
    </button>
  );
}
