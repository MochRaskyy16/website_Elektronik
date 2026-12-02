"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductCondition,
} from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CategoryFilter = "Semua" | ProductCategory;
type ConditionFilter = "Semua" | ProductCondition;
type SortOption = "terbaru" | "termurah" | "termahal";

const VALID_CATEGORIES = new Set<string>([
  "Semua",
  ...CATEGORIES.map((c) => c.name),
]);
const VALID_CONDITIONS = new Set<string>(["Semua", "Baru", "Second"]);
const VALID_SORTS = new Set<string>(["terbaru", "termurah", "termahal"]);

export function CatalogClient() {
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") ?? "Semua";
  const rawCondition = searchParams.get("condition") ?? "Semua";
  const searchQuery = searchParams.get("q") ?? "";
  const rawSort = searchParams.get("sort") ?? "terbaru";

  const category: CategoryFilter = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as CategoryFilter)
    : "Semua";
  const condition: ConditionFilter = VALID_CONDITIONS.has(rawCondition)
    ? (rawCondition as ConditionFilter)
    : "Semua";
  const sortBy: SortOption = VALID_SORTS.has(rawSort)
    ? (rawSort as SortOption)
    : "terbaru";

  const updateUrlParams = (next: {
    category?: CategoryFilter;
    condition?: ConditionFilter;
    q?: string;
    sort?: SortOption;
  }) => {
    const nextCat = next.category ?? category;
    const nextCond = next.condition ?? condition;
    const nextQ = next.q !== undefined ? next.q : searchQuery;
    const nextSort = next.sort ?? sortBy;

    const params = new URLSearchParams();
    if (nextCat !== "Semua") params.set("category", nextCat);
    if (nextCond !== "Semua") params.set("condition", nextCond);
    if (nextQ.trim()) params.set("q", nextQ);
    if (nextSort !== "terbaru") params.set("sort", nextSort);

    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/products?${qs}` : "/products");
  };

  const handleResetFilters = () => {
    window.history.replaceState(null, "", "/products");
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (category !== "Semua" && product.category !== category) {
        return false;
      }
      if (condition !== "Semua" && product.condition !== condition) {
        return false;
      }
      if (normalizedQuery) {
        const haystack =
          `${product.name} ${product.brand} ${product.category} ${product.conditionNote}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "termurah") return a.price - b.price;
      if (sortBy === "termahal") return b.price - a.price;
      return b.releasedOrder - a.releasedOrder;
    });
  }, [category, condition, searchQuery, sortBy]);

  const hasActiveFilter =
    category !== "Semua" ||
    condition !== "Semua" ||
    searchQuery.trim() !== "" ||
    sortBy !== "terbaru";

  return (
    <div>
      {/* Filter Controls */}
      <div className="mt-6 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
        {/* Category Tabs */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            <SlidersHorizontal className="size-3.5" />
            <span>Kategori</span>
          </div>
          <Tabs
            value={category}
            onValueChange={(value) =>
              updateUrlParams({ category: value as CategoryFilter })
            }
          >
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-slate-100 p-1">
              <TabsTrigger value="Semua" className="flex-none px-3 py-1.5">
                Semua
              </TabsTrigger>
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat.name}
                  value={cat.name}
                  className="flex-none px-3 py-1.5"
                >
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Search, Condition Tabs, and Sort Select */}
        <div className="grid grid-cols-1 gap-3 pt-1 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => updateUrlParams({ q: e.target.value })}
              placeholder="Cari nama produk, merek, atau spesifikasi..."
              aria-label="Cari produk di katalog"
              className="pl-9"
            />
          </div>

          <div className="lg:col-span-4">
            <Tabs
              value={condition}
              onValueChange={(value) =>
                updateUrlParams({ condition: value as ConditionFilter })
              }
            >
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="Semua">Semua Kondisi</TabsTrigger>
                <TabsTrigger value="Baru">Baru</TabsTrigger>
                <TabsTrigger value="Second">Second</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="flex items-center gap-2 lg:col-span-3">
            <Select
              value={sortBy}
              onValueChange={(value) =>
                updateUrlParams({ sort: value as SortOption })
              }
            >
              <SelectTrigger aria-label="Urutkan produk" className="w-full">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="terbaru">Urutkan: Terbaru</SelectItem>
                <SelectItem value="termurah">Harga: Termurah</SelectItem>
                <SelectItem value="termahal">Harga: Termahal</SelectItem>
              </SelectContent>
            </Select>

            {hasActiveFilter && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleResetFilters}
                title="Reset Filter"
                aria-label="Reset semua filter"
                className="shrink-0"
              >
                <RotateCcw className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Result Count Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Menampilkan{" "}
          <span className="font-semibold text-slate-900 tabular-nums">
            {filteredProducts.length}
          </span>{" "}
          dari{" "}
          <span className="font-medium text-slate-900 tabular-nums">
            {PRODUCTS.length}
          </span>{" "}
          produk
        </p>

        {hasActiveFilter && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetFilters}
            className="h-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
          >
            <RotateCcw className="size-3.5" />
            Reset Filter
          </Button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-16 text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400">
            <Search className="size-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Produk tidak ditemukan
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Tidak ada produk yang sesuai dengan kombinasi filter atau kata kunci pencarian Anda.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="mt-5"
          >
            Tampilkan Semua Produk
          </Button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
