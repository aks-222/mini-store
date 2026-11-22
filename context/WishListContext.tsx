"use client";

import { createContext, useState, ReactNode, useContext } from "react";

import { Product } from "@/types/product";

type WishListContextType = {
  items: Product[];
  toggleItem: (product: Product) => void;
  isInWishlist: (id: string) => boolean;
};

export const WishListContext = createContext<WishListContextType | null>(null);

export function useWishList() {
  const wishList = useContext(WishListContext);
  if (wishList === null)
    throw new Error("useWishList must be used inside WishListProvider");
  return wishList;
}

export function WishListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  function isInWishlist(id: string) {
    return items.some((item) => item.id === id);
  }

  function toggleItem(product: Product) {
    setItems((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product],
    );
  }

  return (
    <WishListContext.Provider value={{ items, isInWishlist, toggleItem }}>
      {children}
    </WishListContext.Provider>
  );
}
