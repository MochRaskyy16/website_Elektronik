"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Cpu,
  Menu,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function SearchInputInner({
  initialQuery,
  className,
}: {
  initialQuery: string;
  className?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("relative flex w-full items-center", className)}
    >
      <Search className="pointer-events-none absolute left-3 size-4 text-slate-400" />
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari laptop, smartphone, merek..."
        aria-label="Cari produk berdasarkan nama atau merek"
        className="h-9 w-full bg-slate-50 pl-9 pr-20 text-sm focus-visible:bg-white"
      />
      <button
        type="submit"
        className="absolute right-1.5 rounded bg-slate-900 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-600 cursor-pointer"
      >
        Cari
      </button>
    </form>
  );
}

function NavbarSearchForm({ className }: { className?: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = pathname === "/products" ? (searchParams.get("q") ?? "") : "";

  return (
    <SearchInputInner
      key={`${pathname}:${urlQuery}`}
      initialQuery={urlQuery}
      className={className}
    />
  );
}

const NAV_LINKS = [
  { href: "/products", label: "Katalog" },
  { href: "/sell", label: "Jual / Tukar Tambah" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, isHydrated, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
          >
            <div className="flex size-9 items-center justify-center rounded-md bg-slate-900 text-white">
              <Cpu className="size-4.5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-slate-900">
                Kyy Store
              </span>
              <span className="text-[10px] font-medium tracking-wider text-slate-500 uppercase">
                Electronics Hub
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden max-w-md flex-1 md:block">
            <Suspense
              fallback={
                <div className="h-9 w-full rounded-md border border-slate-200 bg-slate-50" />
              }
            >
              <NavbarSearchForm />
            </Suspense>
          </div>

          {/* Desktop Navigation & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Button
              type="button"
              variant="outline"
              onClick={openCart}
              aria-label="Buka keranjang belanja"
              className="relative h-9 gap-2 border-slate-200 bg-white px-3 text-slate-900 hover:bg-slate-50"
            >
              <ShoppingCart className="size-4 text-slate-700" />
              <span className="hidden text-sm font-medium sm:inline">
                Keranjang
              </span>
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors",
                  isHydrated && totalItems > 0
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                {isHydrated ? totalItems : 0}
              </span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-slate-100 py-2.5 md:hidden">
          <Suspense
            fallback={
              <div className="h-9 w-full rounded-md border border-slate-200 bg-slate-50" />
            }
          >
            <NavbarSearchForm />
          </Suspense>
        </div>

        {/* Mobile Nav Links */}
        {mobileMenuOpen && (
          <nav className="flex flex-col gap-1 border-t border-slate-200 py-3 md:hidden">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/checkout"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Checkout
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
