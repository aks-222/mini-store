"use client";
import { useWishList } from "@/context/WishListContext";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { items: cartItems } = useCart();
  const { items: wishItems } = useWishList();

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  return (
    <div className="p-4 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="أصناف السلة" value={cartItems.length} />
        <StatCard title="عدد المفضلة" value={wishItems.length} />
        <StatCard title="إجمالي السلة" value={total} />
        <StatCard title="عدد المنتجات" value={products.length} />
      </div>
      {cartItems.length === 0 ? (
        <div className="rounded-xl border border-dashed p-6 text-center  flex flex-col items-center gap-2 text-muted-foreground">
          <p className="text-sm text-muted-foreground">السلة فارغة</p>
          <Link href="/products" className={buttonVariants({ size: "sm" })}>
            تصفح المنتجات
          </Link>
        </div>
      ) : (
        <table className="w-full text-sm">
          <thead className="border-b text-muted-foreground">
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
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-center">{item.product.price} ج.م</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
