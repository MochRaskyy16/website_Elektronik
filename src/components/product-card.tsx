"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/cart-context";
import { formatRupiah } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-colors hover:border-slate-300">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden border-b border-slate-200 bg-slate-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          unoptimized={product.image.endsWith(".svg")}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3">
          <Badge variant={product.condition === "Baru" ? "accent" : "secondary"}>
            {product.condition}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-600">{product.brand}</span>
          <span>{product.category}</span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors hover:text-blue-600"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
          {product.conditionNote}
        </p>

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <p className="text-base font-bold text-slate-900 tabular-nums">
              {formatRupiah(product.price)}
            </p>
            <span className="text-xs text-slate-500 tabular-nums">
              Stok {product.stock}
            </span>
          </div>

          <Button
            type="button"
            variant="default"
            size="sm"
            disabled={product.stock === 0}
            onClick={() => addItem(product, product.variants[0], 1)}
            className="w-full"
          >
            <ShoppingCart className="size-3.5" />
            Tambah ke Keranjang
          </Button>
        </div>
      </div>
    </Card>
  );
}
