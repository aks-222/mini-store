import { Product } from "@/types/product";
import AddToCartIconButton from "./AddToCartIconButton";
import WishListButton from "./WishListButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded p-4">
      <p>{product.category}</p>
      <p>{product.name}</p>
      <span>{product.price}</span>
      <AddToCartIconButton product={product} />
      <WishListButton product={product} />
    </div>
  );
}
