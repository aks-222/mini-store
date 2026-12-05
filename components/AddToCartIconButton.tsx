"use client";

import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export default function AddToCartIconButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <Button
      variant="outline"
      size="sm"
      className="w-full"
      onClick={(e) => {
        e.preventDefault();
        addItem(product);
      }}
    >
      أضف للسلة
    </Button>
  );
}
