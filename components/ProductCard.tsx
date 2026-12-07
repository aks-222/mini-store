import { Product } from "@/types/product";
import AddToCartIconButton from "./AddToCartIconButton";
import WishListButton from "./WishListButton";
import { Card } from "@/components/ui/card";
import { categoryLabel } from "@/lib/categories";
import Image from "next/image";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full gap-0 py-0 transition-[box-shadow,background-color] duration-200 group-hover:ring-foreground/25">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {product.image ? (
          <Image
            fill
            src={product.image}
            alt={product.name}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="flex size-24 items-center justify-center rounded-full border border-foreground/10 text-3xl font-medium text-foreground/25 transition-transform duration-500 group-hover:scale-105">
                {product.name.charAt(0)}
              </span>
            </span>
          </>
        )}

        <span className="absolute start-3 top-3 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur">
          {categoryLabel(product.category)}
        </span>
        <div className="absolute end-2 top-2">
          <WishListButton product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="truncate text-sm font-medium">{product.name}</h3>
          <span className="shrink-0 text-sm font-semibold">
            {product.price} ج.م
          </span>
        </div>
        <p className="line-clamp-1 text-xs text-muted-foreground">
          {product.description}
        </p>
      </div>

      <div className="p-3 pt-0">
        <AddToCartIconButton product={product} />
      </div>
    </Card>
  );
}
