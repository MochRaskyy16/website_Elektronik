import Link from "next/link";
import { Cpu, ShieldCheck, RefreshCw, Truck } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 text-slate-900">
              <div className="flex size-8 items-center justify-center rounded-md bg-slate-900 text-white">
                <Cpu className="size-4" />
              </div>
              <span className="text-base font-bold tracking-tight">Kyy Store</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Pusat jual beli dan tukar tambah barang elektronik baru maupun second bergaransi dengan inspeksi teknis menyeluruh.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Kategori Produk
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.slug)}`}
                    className="text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Layanan Kyy Store
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-slate-600 transition-colors hover:text-blue-600">
                  Katalog Lengkap
                </Link>
              </li>
              <li>
                <Link href="/products?condition=Baru" className="text-slate-600 transition-colors hover:text-blue-600">
                  Produk Baru Resmi
                </Link>
              </li>
              <li>
                <Link href="/products?condition=Second" className="text-slate-600 transition-colors hover:text-blue-600">
                  Unit Second Berkualitas
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-slate-600 transition-colors hover:text-blue-600">
                  Jual / Tukar Tambah
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-slate-600 transition-colors hover:text-blue-600">
                  Checkout Pesanan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Standar Jaminan
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-blue-600" />
                <span>Uji fungsi 24 titik & garansi unit jelas</span>
              </li>
              <li className="flex items-start gap-2.5">
                <RefreshCw className="mt-0.5 size-4 shrink-0 text-blue-600" />
                <span>Tukar tambah transparan dengan taksiran cepat</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="mt-0.5 size-4 shrink-0 text-blue-600" />
                <span>Pengiriman aman dengan proteksi asuransi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 Kyy Store. Seluruh hak cipta dilindungi.</p>
          <p>Jual Beli & Tukar Tambah Elektronik Resmi Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
