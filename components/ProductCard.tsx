import { Product } from "@/types/product";
import AddToCartIconButton from "./AddToCartIconButton";
import WishListButton from "./WishListButton";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full backdrop-blur-xl shadow-xl shadow-emerald-950/10">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>{product.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold">{product.price} ج.م</p>
      </CardContent>
      <CardFooter className="justify-between">
        <AddToCartIconButton product={product} />
        <WishListButton product={product} />
      </CardFooter>
    </Card>
  );
}
