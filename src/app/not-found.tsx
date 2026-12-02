import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <Card className="px-6 py-14 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400">
          <Search className="size-5" />
        </div>
        <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
          404 &middot; Halaman Tidak Ditemukan
        </p>
        <h1 className="mt-2 text-xl font-bold text-slate-900">
          Produk atau Halaman Tidak Tersedia
        </h1>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
          Periksa kembali tautan yang Anda tuju atau telusuri daftar perangkat elektronik yang tersedia di katalog Kyy Store.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="accent">
            <Link href="/products">Jelajahi Katalog</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Kembali ke Beranda
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
