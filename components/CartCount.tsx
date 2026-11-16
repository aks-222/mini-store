"use client";

import { useCart } from "@/context/CartContext";

export default function CartCount() {
  const { items } = useCart();

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return <span>{totalCount} السلة</span>;
}
