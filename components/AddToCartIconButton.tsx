"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export default function AddToCartIconButton({
  product,
  size = "sm",
  className,
}: {
  product: Product;
  size?: ComponentProps<typeof Button>["size"];
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1100);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <Button
      variant="outline"
      size={size}
      className={cn("relative w-full", className)}
      onClick={(e) => {
        e.preventDefault();
        addItem(product);
        setAdded(true);
        setNonce((n) => n + 1);
      }}
    >
      <span className={added ? "invisible" : undefined}>أضف للسلة</span>

      {added && (
        <>
          <span className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-[inherit] bg-brand text-background animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
            <Check className="size-3.5" />
            تمت الإضافة
          </span>
          <span
            key={nonce}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-3 flex justify-center motion-reduce:hidden"
          >
            <span className="animate-add-one rounded-full bg-background px-1.5 text-[10px] font-semibold text-brand ring-1 ring-border">
              +1
            </span>
          </span>
        </>
      )}
    </Button>
  );
}
