import { Product } from "@/types/product";
import AddToCartIconButton from "./AddToCartIconButton";
import WishListButton from "./WishListButton";
import { Card, CardContent } from "@/components/ui/card";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full backdrop-blur-xl shadow-xl shadow-emerald-950/10">
      <CardContent>
        <p>{product.category}</p>
        <p>{product.name}</p>
        <span>{product.price}</span>
        <AddToCartIconButton product={product} />
        <WishListButton product={product} />
      </CardContent>
    </Card>
  );
}
