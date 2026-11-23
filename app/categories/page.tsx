import { products } from "@/data/products";
import Link from "next/link";

export default function CategoriesPage() {
  const categories = [...new Set(products.map((p) => p.category))];
  return (
    <>
      <h1>الفئات</h1>
      {categories.map((category) => (
        <div key={category}>
          <Link href={`/categories/${category}`}>{category}</Link>
        </div>
      ))}
    </>
  );
}
