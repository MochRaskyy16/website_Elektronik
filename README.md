# Kyy Store

Website e-commerce jual beli dan tukar tambah barang elektronik baru maupun second berkualitas yang dibangun menggunakan **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **shadcn/ui**, dan **lucide-react**.

## Fitur Utama

- **Navbar Sticky & Pencarian**: Pencarian produk berdasarkan nama, merek, atau kategori serta indikator keranjang belanja real-time.
- **Beranda (`/`)**: Sorotan produk unggulan, navigasi kategori cepat (Laptop, Smartphone, Audio, Monitor, Aksesoris & Komponen), dan ajakan tukar tambah.
- **Katalog Produk (`/products`)**: Filter interaktif berdasarkan kategori, kondisi barang (`Semua`, `Baru`, `Second`), kata kunci pencarian, serta pengurutan harga (`Terbaru`, `Termurah`, `Termahal`).
- **Detail Produk (`/products/[slug]`)**: Info stok, status garansi, pemilih varian, tabel spesifikasi teknis, serta tombol **Tambah ke Keranjang** dan **Beli Langsung**.
- **Keranjang Belanja (`Sheet` Drawer)**: State dikelola dengan React Context dan tersimpan di `localStorage`, mendukung perubahan kuantitas (`+/-`), hapus item, dan kalkulasi subtotal otomatis dalam Rupiah.
- **Checkout (`/checkout`)**: Form data pembeli, alamat pengiriman, kurir, dan metode pembayaran dengan validasi input, ringkasan pesanan otomatis, serta modal & halaman konfirmasi nomor invoice.
- **Jual / Tukar Tambah (`/sell`)**: Form pengajuan jual putus atau tukar tambah perangkat elektronik dengan notifikasi toast (`Sonner`) dan daftar pengajuan di sisi klien.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser Anda.

## Verifikasi Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```
