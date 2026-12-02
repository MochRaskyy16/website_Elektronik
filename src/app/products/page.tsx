import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog-client";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Filter dan cari produk elektronik baru maupun second berkualitas di Kyy Store.",
};

function CatalogFallback() {
  return (
    <div>
      <div className="mt-6 h-36 w-full rounded-lg border border-slate-200 bg-white" />
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="h-80 rounded-lg border border-slate-200 bg-white"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Katalog Produk Elektronik
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Jelajahi seluruh unit baru bergaransi resmi dan unit second pilihan dengan kualitas teruji.
        </p>
      </div>
      <Suspense fallback={<CatalogFallback />}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
