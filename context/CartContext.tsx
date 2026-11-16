"use client";

import { createContext, useState, ReactNode, useContext } from "react";
import { CartItem } from "@/types/cart";
import { Product } from "@/types/product";

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
};

export const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const cart = useContext(CartContext);
  if (cart === null)
    throw new Error("useCart must be used inside CartProvider");
  return cart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function removeItem(id: string) {
    setItems(items.filter((item) => item.product.id !== id));
  }

  function decreaseQty(id: string) {
    setItems(
      items
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((i) => i.quantity > 0),
    );
  }

  function increaseQty(id: string) {
    setItems(
      items.map((item) =>
        item.product.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function addItem(product: Product) {
    const existing = items.find((item) => item.product.id === product.id);
    if (existing) {
      setItems(
        items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setItems([...items, { product, quantity: 1 }]);
    }
  }

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, increaseQty, decreaseQty }}
    >
      {children}
    </CartContext.Provider>
  );
}
