"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <Button size="sm" onClick={() => addItem(product)}>
      أضف للسلة
    </Button>
  );
}
