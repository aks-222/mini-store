"use client";

import type { LucideIcon } from "lucide-react";
import { Heart, Package, ShoppingBag, Wallet } from "lucide-react";
import Link from "next/link";
import { useWishList } from "@/context/WishListContext";
import { useCart } from "@/context/CartContext";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: LucideIcon;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">{title}</p>
          <p className="text-2xl font-semibold tabular-nums">{value}</p>
        </div>
        <Icon className="size-4 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}

export default function DashboardView({
  productCount,
}: {
  productCount: number;
}) {
  const { items: cartItems } = useCart();
  const { items: wishItems } = useWishList();

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:py-14">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-semibold md:text-4xl">لوحة التحكم</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          نظرة سريعة على السلة والمفضلة.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="أصناف السلة"
          value={cartItems.length}
          icon={ShoppingBag}
        />
        <StatCard title="عدد المفضلة" value={wishItems.length} icon={Heart} />
        <StatCard title="إجمالي السلة" value={total} icon={Wallet} />
        <StatCard title="عدد المنتجات" value={productCount} icon={Package} />
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">السلة فارغة</p>
          <Link href="/products" className={buttonVariants({ size: "sm" })}>
            تصفح المنتجات
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[32rem] text-sm">
            <thead className="border-b bg-muted/40 text-muted-foreground">
              <tr>
                <th className="p-3 text-start font-medium">الاسم</th>
                <th className="p-3 text-center font-medium">الكمية</th>
                <th className="p-3 text-center font-medium">السعر</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {cartItems.map((item) => (
                <tr key={item.product.id}>
                  <td className="p-3 text-start">{item.product.name}</td>
                  <td className="p-3 text-center tabular-nums">
                    {item.quantity}
                  </td>
                  <td className="p-3 text-center tabular-nums">
                    {item.product.price} ج.م
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t bg-muted/40">
              <tr>
                <td className="p-3 text-start font-medium">الإجمالي</td>
                <td />
                <td className="p-3 text-center font-semibold tabular-nums">
                  {total} ج.م
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
