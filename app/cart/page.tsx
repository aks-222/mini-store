"use client";

import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { items, removeItem } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  return (
    <>
      {items.map((item) => (
        <div key={item.product.id}>
          <p>{item.product.name}</p>
          <p>{item.quantity}</p>
          <span>{item.product.price}</span>
          <button onClick={() => removeItem(item.product.id)}>حذف</button>
        </div>
      ))}
      <p>الإجمالي: {total}</p>
    </>
  );
}
