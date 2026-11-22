"use client";

import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export default function AddToCartIconButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        addItem(product);
      }}
    >
      أضف
    </button>
  );
}
