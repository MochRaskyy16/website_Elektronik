"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatRupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    setCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader className="px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <ShoppingBag className="size-4 text-blue-600" />
            Keranjang Belanja
            {totalItems > 0 && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 tabular-nums">
                {totalItems} item
              </span>
            )}
          </SheetTitle>
          <SheetDescription className="text-xs text-slate-500">
            Periksa kembali unit dan varian sebelum melanjutkan ke checkout.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400">
              <ShoppingBag className="size-6" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Keranjang Anda masih kosong
            </h3>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
              Jelajahi katalog laptop, smartphone, monitor, dan perangkat audio berkualitas di Kyy Store.
            </p>
            <Button asChild className="mt-5" onClick={closeCart}>
              <Link href="/products">Jelajahi Katalog</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex gap-3.5 rounded-lg border border-slate-200 bg-white p-3"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="relative size-20 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        unoptimized={item.image.endsWith(".svg")}
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="line-clamp-1 text-sm font-semibold text-slate-900 hover:text-blue-600"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              removeItem(item.productId, item.variantId)
                            }
                            aria-label={`Hapus ${item.name}`}
                            className="shrink-0 rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant={
                              item.condition === "Baru" ? "accent" : "secondary"
                            }
                            className="px-1.5 py-0 text-[11px]"
                          >
                            {item.condition}
                          </Badge>
                          <span className="line-clamp-1 text-xs text-slate-500">
                            {item.variantName}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.variantId,
                                item.quantity - 1
                              )
                            }
                            aria-label="Kurangi kuantitas"
                            className="flex size-7 items-center justify-center text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-semibold text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= item.stock}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.variantId,
                                item.quantity + 1
                              )
                            }
                            aria-label="Tambah kuantitas"
                            className="flex size-7 items-center justify-center text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-slate-900 tabular-nums">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <SheetFooter className="gap-3 bg-slate-50/70 px-5 py-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Total Item</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {totalItems} unit
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-slate-900">Subtotal</span>
                  <span className="text-base font-bold text-slate-900 tabular-nums">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Button variant="outline" onClick={closeCart} className="w-full">
                  Lanjut Belanja
                </Button>
                <Button asChild variant="accent" className="w-full" onClick={closeCart}>
                  <Link href="/checkout">
                    Checkout
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
