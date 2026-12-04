"use client";
import { useWishList } from "@/context/WishListContext";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import { Card, CardContent } from "@/components/ui/card";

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
        <p>السلة فارغة</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>الكمية</th>
              <th>السعر</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.product.id}>
                <td>{item.product.name}</td>
                <td>{item.quantity}</td>
                <td>{item.product.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
