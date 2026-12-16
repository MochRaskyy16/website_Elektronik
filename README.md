# Kyy Store — Website E-Commerce Elektronik

Kyy Store adalah aplikasi web e-commerce untuk jual beli dan tukar tambah perangkat elektronik (laptop, smartphone, audio, monitor, serta aksesoris & komponen). Aplikasi ini menampilkan katalog produk baru/second, detail produk, keranjang belanja, simulasi checkout, dan formulir pengajuan jual/tukar tambah.

Project ini dikembangkan menggunakan **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **shadcn/ui**, dan **lucide-react** sebagai luaran tugas/praktikum Pemrograman Web.

## Live Deployment (Vercel)

- **Production URL**: https://website-elektronik.vercel.app
- **Repository GitHub**: https://github.com/MochRaskyy16/website_Elektronik

## Fitur Utama

- **Beranda (`/`)**: Hero section, kategori produk, produk unggulan, dan CTA jual/tukar tambah.
- **Katalog Produk (`/products`)**: Pencarian produk (nama/merek/kategori), filter kategori, filter kondisi (`Baru`/`Second`), sortir harga (`Terbaru`, `Termurah`, `Termahal`), dan reset filter.
- **Detail Produk (`/products/[slug]`)**: Informasi harga, stok, garansi, varian (dengan penyesuaian harga), spesifikasi teknis, tombol tambah ke keranjang, dan beli langsung.
- **Keranjang Belanja (Drawer)**: State keranjang dikelola dengan React Context + `localStorage`, mendukung tambah item, ubah kuantitas, hapus item, subtotal otomatis, dan persist setelah reload.
- **Checkout (`/checkout`)**: Form data pembeli & alamat, pilihan kurir/pembayaran, validasi input (positif/negatif), ringkasan pesanan, pembuatan nomor invoice, dan halaman konfirmasi pesanan.
- **Jual / Tukar Tambah (`/sell`)**: Form pengajuan jual putus atau tukar tambah dengan validasi input, toast notifikasi, daftar pengajuan lokal (`localStorage`), dan aksi hapus pengajuan.
- **Halaman 404 (`not-found`)**: Tampilan informatif untuk rute/produk yang tidak ditemukan.
- **Responsif**: Tampilan menyesuaikan desktop dan mobile (navbar mobile/menu).

## Teknologi yang Digunakan (Tech Stack)

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI), lucide-react
- **State & Storage**: React Context, `localStorage` (keranjang & pengajuan jual/tukar tambah)
- **Notifikasi**: Sonner
- **Quality Check**: ESLint, TypeScript type-check
- **Deployment**: Vercel

## Struktur Halaman

```text
src/app/
  page.tsx                 # Beranda
  products/page.tsx        # Katalog produk
  products/[slug]/page.tsx # Detail produk
  checkout/page.tsx        # Checkout
  sell/page.tsx            # Jual / Tukar Tambah
  not-found.tsx            # 404
```

## Panduan Instalasi Lokal (Step-by-Step)

### Prasyarat

- **Node.js** versi 20+ (disarankan sesuai environment Next.js terbaru)
- **npm** (tersedia bersama Node.js)
- Koneksi internet untuk instalasi dependency

### Langkah Menjalankan

1. **Clone repository**
   ```bash
   git clone https://github.com/MochRaskyy16/website_Elektronik.git
   ```

2. **Masuk ke folder project**
   ```bash
   cd website_Elektronik
   ```

3. **Install dependency**
   ```bash
   npm install
   ```

4. **Jalankan development server**
   ```bash
   npm run dev
   ```

5. **Buka aplikasi di browser**
   ```text
   http://localhost:3000
   ```

## Verifikasi Build / Quality Check

Jalankan perintah berikut untuk memastikan aplikasi lolos pengecekan:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Dokumentasi Pengujian & User Manual

- **Laporan Black-Box Testing**: [`TESTING.md`](./TESTING.md)
- **User Manual**: [`docs/USER_MANUAL.md`](./docs/USER_MANUAL.md)
- **Screenshot bukti pengujian**: folder [`docs/screenshots/`](./docs/screenshots/)

## Catatan / Batasan Sistem

- Aplikasi ini merupakan simulasi e-commerce front-end (tanpa backend/database server-side).
- Data katalog produk bersifat statis (didefinisikan di `src/data/products.ts`).
- Data keranjang dan pengajuan jual/tukar tambah disimpan di `localStorage` browser (perangkat/browser yang sama).
- Proses checkout menghasilkan nomor invoice simulasi dan tidak terhubung ke payment gateway nyata.
- Belum ada fitur autentikasi akun pengguna, upload foto unit jual/tukar tambah, dan dashboard admin.
