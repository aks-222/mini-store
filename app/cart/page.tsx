"use client";

import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { items, removeItem, increaseQty, decreaseQty } = useCart();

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
          <button onClick={() => increaseQty(item.product.id)}>+</button>
          <button onClick={() => decreaseQty(item.product.id)}>−</button>
        </div>
      ))}
      <p>الإجمالي: {total}</p>
    </>
  );
}
