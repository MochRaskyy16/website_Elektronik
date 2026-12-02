"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Zap,
  CheckCircle2,
  Package,
} from "lucide-react";
import {
  getEffectivePrice,
  type Product,
} from "@/data/products";
import { useCart } from "@/context/cart-context";
import { formatRupiah } from "@/lib/format";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const effectivePrice = getEffectivePrice(product, selectedVariant?.id);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity, { openDrawer: true });
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity, {
      openDrawer: false,
      silent: true,
    });
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          Beranda
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/products" className="hover:text-slate-900">
          Katalog
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-slate-900"
        >
          {product.category}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-slate-900">{product.name}</span>
      </nav>

      {/* Product Main Overview */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Image Column */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              unoptimized={product.image.endsWith(".svg")}
              className="object-cover"
            />
          </div>
        </div>

        {/* Info & Purchase Column */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={product.condition === "Baru" ? "accent" : "secondary"}>
              Kondisi: {product.condition}
            </Badge>
            <span className="text-xs font-medium text-slate-500">
              {product.brand} &middot; {product.category}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-1.5 text-sm font-medium text-slate-600">
            {product.conditionNote}
          </p>

          <div className="mt-5 flex flex-wrap items-baseline gap-4">
            <p className="text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl">
              {formatRupiah(effectivePrice)}
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="size-4" />
              Stok tersedia: {product.stock} unit
            </span>
          </div>

          <Separator className="my-5" />

          <p className="text-sm leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          {/* Warranty & Condition Meta Cards */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-white p-3.5">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-blue-600" />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Status Garansi
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {product.warranty}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-white p-3.5">
              <Package className="mt-0.5 size-4 shrink-0 text-blue-600" />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Kesiapan Pengiriman
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Dikirim hari yang sama sebelum pukul 17.00 WIB
                </p>
              </div>
            </div>
          </div>

          {/* Variant Picker */}
          <div className="mt-6 space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-slate-700 uppercase">
              Pilih Varian
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={cn(
                      "rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <span>{variant.name}</span>
                    {variant.priceOffset ? (
                      <span className="ml-1.5 text-[11px] font-semibold tabular-nums">
                        ({variant.priceOffset > 0 ? "+" : ""}
                        {formatRupiah(variant.priceOffset)})
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex h-11 w-fit items-center rounded-md border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Kurangi jumlah"
                className="flex h-full w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <Minus className="size-4" />
              </button>
              <span className="min-w-10 text-center text-sm font-semibold text-slate-900 tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                disabled={quantity >= product.stock}
                aria-label="Tambah jumlah"
                className="flex h-full w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className="flex-1"
              >
                <ShoppingCart className="size-4" />
                Tambah ke Keranjang
              </Button>
              <Button
                type="button"
                variant="accent"
                size="lg"
                disabled={product.stock === 0}
                onClick={handleBuyNow}
                className="flex-1"
              >
                <Zap className="size-4" />
                Beli Langsung
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <section className="mt-12">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Spesifikasi Teknis
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Detail perangkat keras dan fitur utama {product.name}
            </p>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="bg-white hover:bg-white">
                <TableHead className="w-1/3 sm:w-64">Komponen</TableHead>
                <TableHead>Spesifikasi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.specs.map((spec) => (
                <TableRow key={spec.label}>
                  <TableCell className="font-medium text-slate-700">
                    {spec.label}
                  </TableCell>
                  <TableCell className="text-slate-900">{spec.value}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-medium text-slate-700">
                  Garansi
                </TableCell>
                <TableCell className="text-slate-900">
                  {product.warranty}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Produk Serupa Lainnya
            </h2>
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Lihat kategori {product.category}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
