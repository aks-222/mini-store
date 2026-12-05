"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/EmptyState";
import { categoryLabel } from "@/lib/categories";

export default function CartPage() {
  const { items, removeItem, increaseQty, decreaseQty } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-semibold md:text-4xl">السلة</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {count > 0
            ? `${count} قطعة في سلتك.`
            : "لسه مفيش حاجة في السلة."}
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="السلة فاضية"
          description="ابدأ من صفحة المنتجات، وضيف اللي يعجبك."
          actionHref="/products"
          actionLabel="تصفح المنتجات"
        />
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
          <ul className="divide-y border-y">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="flex flex-wrap items-center gap-4 py-5 sm:flex-nowrap"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-muted"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-lg font-medium text-foreground/25">
                    {product.name.charAt(0)}
                  </span>
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${product.slug}`}
                    className="block truncate font-medium hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {categoryLabel(product.category)} · {product.price} ج.م
                  </p>
                </div>

                <div className="flex items-center rounded-md border">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`تقليل كمية ${product.name}`}
                    onClick={() => decreaseQty(product.id)}
                  >
                    <Minus />
                  </Button>
                  <span className="w-8 text-center text-sm tabular-nums">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`زيادة كمية ${product.name}`}
                    onClick={() => increaseQty(product.id)}
                  >
                    <Plus />
                  </Button>
                </div>

                <div className="ms-auto flex items-center gap-3 sm:ms-0">
                  <span className="w-20 text-end text-sm font-semibold tabular-nums">
                    {product.price * quantity} ج.م
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`حذف ${product.name}`}
                    onClick={() => removeItem(product.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          <aside className="rounded-lg border bg-card p-6">
            <h2 className="text-base font-semibold">ملخص الطلب</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted-foreground">عدد القطع</dt>
                <dd className="tabular-nums">{count}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted-foreground">الشحن</dt>
                <dd className="text-muted-foreground">يُحسب عند الدفع</dd>
              </div>
              <div className="flex items-center justify-between border-t pt-3 text-base font-semibold">
                <dt>الإجمالي</dt>
                <dd className="tabular-nums">{total} ج.م</dd>
              </div>
            </dl>
            <Button size="lg" className="mt-6 w-full">
              إتمام الشراء
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              دفع تجريبي — بدون بطاقة.
            </p>
            <Link
              href="/products"
              className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              متابعة التسوق
              <ArrowLeft className="size-3.5" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
