import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { categoryLabel } from "@/lib/categories";
import { getCategories } from "@/lib/api/products";
import { Suspense } from "react";
import CategoryGridSkeleton from "@/components/CategoryGridSkeleton";

async function Categories() {
  const categories = await getCategories();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {categories.map((category) => {
        return (
          <Link
            key={category}
            href={`/categories/${category}`}
            className="group flex items-center justify-between gap-4 rounded-lg border p-6 transition-colors hover:bg-muted/60"
          >
            <div>
              <h2 className="text-lg font-medium">{categoryLabel(category)}</h2>
            </div>
            <span className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-transform group-hover:-translate-x-1">
              <ArrowLeft className="size-4" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-semibold md:text-4xl">الفئات</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          تسوق حسب النوع، من غير لف ودوران.
        </p>
      </div>
      <Suspense fallback={<CategoryGridSkeleton />}>
        <Categories />
      </Suspense>
    </div>
  );
}
