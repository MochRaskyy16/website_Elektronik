import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Headphones,
  Laptop,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const CATEGORY_ICONS: Record<ProductCategory, React.ComponentType<{ className?: string }>> = {
  Laptop,
  Smartphone,
  Audio: Headphones,
  Monitor,
  "Aksesoris & Komponen": Cpu,
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const heroSpotlight = PRODUCTS[0];
  const secondarySpotlight = PRODUCTS[3];

  const categoryCounts = CATEGORIES.map((cat) => ({
    ...cat,
    count: PRODUCTS.filter((p) => p.category === cat.name).length,
  }));

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                <ShieldCheck className="size-3.5 text-blue-600" />
                <span>Elektronik Baru Resmi & Second Lolos QC 24 Titik</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Perangkat Elektronik Pilihan untuk Kerja dan Produktivitas
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600">
                Temukan laptop, smartphone flagship, monitor 4K, dan perangkat audio resmi maupun second terkurasi dengan garansi jelas. Ingin upgrade perangkat lama? Ajukan jual putus atau tukar tambah secara langsung.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild variant="accent" size="lg">
                  <Link href="/products">
                    Jelajahi Katalog
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/sell">
                    <RefreshCw className="size-4" />
                    Jual / Tukar Tambah
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <p className="text-lg font-bold text-slate-900 tabular-nums">
                    {PRODUCTS.length}+ Unit
                  </p>
                  <p className="text-xs text-slate-500">Siap kirim & terverifikasi</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900">Garansi Jelas</p>
                  <p className="text-xs text-slate-500">Resmi & garansi toko</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900">Tukar Tambah</p>
                  <p className="text-xs text-slate-500">Penawaran transparan</p>
                </div>
              </div>
            </div>

            {/* Hero Featured Showcase */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[heroSpotlight, secondarySpotlight].map((item) => (
                  <Card
                    key={item.id}
                    className="group overflow-hidden transition-colors hover:border-slate-300"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative block aspect-square overflow-hidden border-b border-slate-200 bg-slate-100"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        unoptimized={item.image.endsWith(".svg")}
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500">
                          {item.brand}
                        </span>
                        <Badge
                          variant={item.condition === "Baru" ? "accent" : "secondary"}
                        >
                          {item.condition}
                        </Badge>
                      </div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="mt-1.5 block line-clamp-1 text-sm font-semibold text-slate-900 hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-2 text-base font-bold text-slate-900 tabular-nums">
                        {formatRupiah(item.price)}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Kategori Pilihan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pilih kategori perangkat sesuai kebutuhan kerja atau harian Anda.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Semua produk
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categoryCounts.map((category) => {
            const Icon = CATEGORY_ICONS[category.name];
            return (
              <Link
                key={category.slug}
                href={`/products?category=${encodeURIComponent(category.slug)}`}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-blue-600"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-800 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {category.count} produk
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600">
                    {category.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Catalog */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Produk Unggulan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Unit baru resmi dan perangkat second terbaik yang paling diminati minggu ini.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/products">
              Lihat Semua Katalog
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Value Pillars + Trade-In CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <CheckCircle2 className="size-5 text-blue-600" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                Pemeriksaan Teknis Ketat
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Setiap unit second melewati uji fungsi layar, baterai, konektivitas, dan kelengkapan sebelum dipasarkan.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <ShieldCheck className="size-5 text-blue-600" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                Garansi Resmi & Toko
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Produk baru dilindungi garansi distributor resmi Indonesia, sementara unit second mendapat garansi toko hingga 90 hari.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <Truck className="size-5 text-blue-600" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                Pengiriman Terlindungi
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pengemasan aman berlapis dengan opsi kurir instan dan ekspedisi berasuransi ke seluruh Indonesia.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-lg bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl space-y-1.5">
              <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                Punya Laptop, Smartphone, atau Monitor yang Tidak Terpakai?
              </h2>
              <p className="text-sm text-slate-300">
                Jual langsung ke Kyy Store atau tukar tambah dengan unit baru dan second yang tersedia di katalog kami.
              </p>
            </div>
            <Button asChild variant="accent" size="lg" className="shrink-0">
              <Link href="/sell">
                Ajukan Jual / Tukar Tambah
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
