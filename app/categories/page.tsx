import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import { categoryLabel } from "@/lib/categories";

export default function CategoriesPage() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-semibold md:text-4xl">الفئات</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          تسوق حسب النوع، من غير لف ودوران.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => {
          const count = products.filter((p) => p.category === category).length;
          return (
            <Link
              key={category}
              href={`/categories/${category}`}
              className="group flex items-center justify-between gap-4 rounded-lg border p-6 transition-colors hover:bg-muted/60"
            >
              <div>
                <h2 className="text-lg font-medium">{categoryLabel(category)}</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {count} قطع متاحة
                </p>
              </div>
              <span className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-transform group-hover:-translate-x-1">
                <ArrowLeft className="size-4" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
