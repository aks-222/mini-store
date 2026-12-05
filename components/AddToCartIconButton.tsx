"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export default function AddToCartIconButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1100);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <Button
      variant="outline"
      size="sm"
      className="relative w-full overflow-hidden"
      onClick={(e) => {
        e.preventDefault();
        addItem(product);
        setAdded(true);
      }}
    >
      <span className={added ? "invisible" : undefined}>أضف للسلة</span>
      {added && (
        <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
          <Check className="size-3.5" />
          تمت الإضافة
        </span>
      )}
    </Button>
  );
}
