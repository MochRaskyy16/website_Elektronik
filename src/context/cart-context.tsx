"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { toast } from "sonner";
import {
  getEffectivePrice,
  type Product,
  type ProductCondition,
  type ProductVariant,
} from "@/data/products";
import { createLocalStore, useIsHydrated } from "@/lib/local-store";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  condition: ProductCondition;
  variantId: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  stock: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  isHydrated: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  setCartOpen: (open: boolean) => void;
  addItem: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
    options?: { openDrawer?: boolean; silent?: boolean }
  ) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
}

const EMPTY_CART: CartItem[] = [];

const cartStore = createLocalStore<CartItem[]>(
  "kyy-store-cart-v1",
  EMPTY_CART,
  (parsed): parsed is CartItem[] => Array.isArray(parsed)
);

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );
  const isHydrated = useIsHydrated();
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const setCartOpen = useCallback((open: boolean) => setIsOpen(open), []);

  const addItem = useCallback(
    (
      product: Product,
      variant?: ProductVariant,
      quantity = 1,
      options?: { openDrawer?: boolean; silent?: boolean }
    ) => {
      const chosenVariant = variant ?? product.variants[0];
      if (!chosenVariant) return;

      const unitPrice = getEffectivePrice(product, chosenVariant.id);

      cartStore.setValue((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.variantId === chosenVariant.id
        );

        if (existingIndex !== -1) {
          const updated = [...prev];
          const existing = updated[existingIndex];
          const nextQty = Math.min(existing.quantity + quantity, product.stock);
          updated[existingIndex] = {
            ...existing,
            quantity: nextQty,
            unitPrice,
            stock: product.stock,
          };
          return updated;
        }

        const clampedQty = Math.max(1, Math.min(quantity, product.stock));
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            image: product.image,
            condition: product.condition,
            variantId: chosenVariant.id,
            variantName: chosenVariant.name,
            unitPrice,
            quantity: clampedQty,
            stock: product.stock,
          },
        ];
      });

      if (!options?.silent) {
        toast.success(`${product.name} ditambahkan ke keranjang`, {
          description: chosenVariant.name,
        });
      }

      if (options?.openDrawer) {
        setIsOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      cartStore.setValue((prev) => {
        if (quantity <= 0) {
          return prev.filter(
            (item) =>
              !(item.productId === productId && item.variantId === variantId)
          );
        }
        return prev.map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return {
              ...item,
              quantity: Math.min(quantity, item.stock),
            };
          }
          return item;
        });
      });
    },
    []
  );

  const removeItem = useCallback((productId: string, variantId: string) => {
    cartStore.setValue((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.variantId === variantId)
      )
    );
    toast.info("Produk dihapus dari keranjang");
  }, []);

  const clearCart = useCallback(() => {
    cartStore.setValue(EMPTY_CART);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      isHydrated,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      setCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isOpen,
      isHydrated,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      setCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
