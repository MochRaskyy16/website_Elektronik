# Laporan Pengujian Black-Box Testing — Kyy Store

## Informasi Pengujian

- **Nama aplikasi**: Kyy Store (Website E-Commerce Elektronik)
- **Mata kuliah**: Praktikum Pemrograman Web (Modul 11)
- **Metode**: Black-Box Testing (fungsional, berbasis input/output tanpa inspeksi kode internal)
- **Tanggal pengujian**: 16 Desember 2026
- **Lingkungan uji**:
  - Node.js `v26.4.0`
  - Next.js `16.4.6` (Turbopack)
  - Browser: Google Chrome / Headless Chrome `159`
  - URL lokal: `http://localhost:3000`
- **Cakupan fitur**: Beranda, katalog & filter produk, detail produk, keranjang belanja (localStorage), checkout & validasi form, form jual/tukar tambah, halaman 404, responsivitas mobile.

## Tabel Skenario Pengujian

| ID | Fitur Diuji | Skenario & Data Uji | Langkah Pengujian | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|---|
| TC-01 | Katalog - Filter & Sortir | Kategori `Laptop`, kondisi `Second`, lalu reset filter. Sortir `Harga: Termurah`. | 1) Buka `/products`. 2) Klik tab kategori `Laptop`. 3) Klik tab kondisi `Second`. 4) Klik tombol reset filter. 5) Pilih sortir `Harga: Termurah`. | Filter menampilkan hasil sesuai kombinasi (Laptop+Second = 1/14). Reset mengembalikan 14/14. Sortir termurah menampilkan harga urut naik. URL query diperbarui sesuai filter. | Kombinasi Laptop+Second menampilkan `1/14` produk (`?category=Laptop&condition=Second`). Reset mengembalikan `14/14` (`/products`). Sortir termurah menampilkan urutan harga naik (contoh: Rp1.549.000, Rp2.650.000, Rp2.890.000, Rp2.950.000, ...). | PASS |
| TC-02 | Katalog - Pencarian (Negatif) | Kata kunci tidak valid: `produk-xyz-tidak-ada`. | 1) Buka `/products`. 2) Isi kolom pencarian dengan `produk-xyz-tidak-ada`. 3) Amati hasil. 4) Klik `Tampilkan Semua Produk`. | Sistem menampilkan empty state "Produk tidak ditemukan" dan tombol reset/kembali ke daftar berfungsi. | Empty state "Produk tidak ditemukan" tampil. Tombol `Tampilkan Semua Produk` mengembalikan daftar ke `14/14` produk. | PASS |
| TC-03 | Detail Produk & Keranjang | Produk `Apple MacBook Pro 14 M3 Pro` (stok 5), varian `Space Black - 18GB / 1TB` (+Rp3.500.000), qty 6 lalu tambah ke keranjang. | 1) Buka `/products/macbook-pro-14-m3-pro`. 2) Pilih varian 1TB. 3) Klik tombol `+` sebanyak 6x. 4) Klik `Tambah ke Keranjang`. 5) Reload halaman. | Harga berubah menjadi Rp31.999.000. Qty dibatasi stok (maks 5). Drawer keranjang terbuka, badge menampilkan 5, item tersimpan di localStorage dan tetap ada setelah reload. | Harga berubah dari Rp28.499.000 menjadi Rp31.999.000. Qty mentok di `5`. Drawer terbuka dengan subtotal, badge navbar `Keranjang 5`. localStorage menyimpan item dengan `unitPrice: 31999000`, `quantity: 5`. Setelah reload badge tetap `5`. | PASS |
| TC-04 | Checkout - Validasi Form (Negatif) | Submit kosong, lalu data tidak valid: email `email-salah`, kode pos `12`, field lain diisi valid. | 1) Buka `/checkout` dengan item di keranjang. 2) Klik `Buat Pesanan Sekarang` tanpa isi form. 3) Isi data tidak valid (email/kode pos salah). 4) Submit ulang. | Sistem menolak submit, menampilkan pesan validasi per field (nama, email, telepon, kota, kode pos, alamat). Format email/kode pos tidak valid ditolak. | Saat submit kosong muncul 6 pesan error (contoh: "Nama lengkap minimal 3 karakter."). Saat email/kode pos salah muncul pesan "Masukkan alamat email yang valid." dan "Kode pos harus terdiri dari 5 digit angka.". Pesanan tidak dibuat. | PASS |
| TC-05 | Checkout - Pesanan Valid (Positif) | Data valid: Nama `Risky Alfarizzi`, WhatsApp `081234567890`, Email `risky@example.com`, Kota `Jakarta Selatan`, Kode pos `12140`, Alamat `Jl. Melati No. 10, Kebayoran Baru`, kurir default `JNE YES` (Rp45.000). | 1) Isi form checkout dengan data valid. 2) Klik `Buat Pesanan Sekarang`. 3) Amati halaman konfirmasi dan localStorage cart. | Sistem membuat nomor invoice `INV-KYY-YYYYMMDD-XXXX`, menampilkan halaman konfirmasi dengan total benar (2 x Rp31.999.000 + Rp45.000 = Rp64.043.000), dan mengosongkan keranjang. | Pesanan dikonfirmasi dengan invoice `INV-KYY-20261216-7693`. Total pembayaran tampil `Rp 64.043.000`. Halaman "Pesanan Dikonfirmasi" tampil. localStorage cart menjadi `[]` (keranjang kosong). | PASS |
| TC-06 | Jual / Tukar Tambah - Validasi (Negatif) | Submit kosong, lalu harga tidak valid `50000`. | 1) Buka `/sell`. 2) Klik `Kirim Pengajuan Penjualan` tanpa isi form. 3) Isi field wajib tapi set harga `50000`. 4) Submit. | Sistem menolak submit kosong dengan pesan validasi field wajib (6 field). Harga < Rp100.000 ditolak dengan pesan khusus. | Submit kosong menampilkan 6 pesan error validasi. Saat harga `50000` muncul pesan "Masukkan harga penawaran minimal Rp 100.000.". Pengajuan tidak masuk daftar. | PASS |
| TC-07 | Jual / Tukar Tambah - Submit & Persistensi (Positif) | Data valid: `Jual Putus`, kategori `Smartphone`, merek/tipe `iPhone 14 Pro 256GB iBox`, kondisi `Pemakaian Wajar (85-94%)`, kelengkapan `Unit + Charger Original`, harga `12000000`, WhatsApp `081234567890`. | 1) Isi form jual dengan data valid. 2) Klik `Kirim Pengajuan Penjualan`. 3) Reload halaman `/sell`. 4) Hapus pengajuan baru dari daftar. | Pengajuan berhasil masuk daftar dengan status "Menunggu Verifikasi", toast sukses muncul, data persist setelah reload (localStorage), dan bisa dihapus dari daftar. | Toast "Pengajuan berhasil dikirim" muncul. Item "iPhone 14 Pro 256GB iBox" tampil di daftar dengan harga Rp12.000.000. Setelah reload data masih ada (jumlah item bertambah). Tombol hapus berhasil menghapus item dari daftar. | PASS |
| TC-08 | Pencarian Navbar & Rute Tidak Valid (Negatif/Edge) | Kata kunci navbar `macbook`. URL tidak valid `/produk-tidak-ada`. | 1) Dari beranda, ketik `macbook` pada search navbar lalu klik `Cari`. 2) Buka URL `/produk-tidak-ada`. | Navbar mengarahkan ke `/products?q=macbook` dengan hasil terfilter (1 produk). URL tidak dikenal menampilkan halaman 404 yang informatif. | Navbar mengarah ke `/products?q=macbook` dan menampilkan `Menampilkan 1 dari 14 produk`. URL `/produk-tidak-ada` menampilkan halaman `404 · Halaman Tidak Ditemukan` dengan tombol kembali ke katalog/beranda. | PASS |
| TC-09 | Responsivitas Mobile | Viewport mobile `390x844` pada halaman beranda. | 1) Buka beranda pada viewport 390px. 2) Periksa horizontal overflow. 3) Klik tombol menu mobile. | Tidak ada horizontal overflow yang merusak layout. Menu mobile dapat dibuka dan menampilkan navigasi. | `scrollWidth = 390` (tidak ada overflow horizontal). Tombol menu mobile membuka navigasi dengan link `Katalog`, `Jual / Tukar Tambah`, dan `Checkout`. | PASS |

## Ringkasan Hasil

| Keterangan | Jumlah |
|---|---:|
| Total test case | 9 |
| PASS | 9 |
| FAIL | 0 |
| Persentase keberhasilan | 100% |

## Bukti Pengujian

Screenshot hasil pengujian disimpan di folder `docs/screenshots/`:

- `01-beranda.png` — halaman beranda.
- `02-katalog-produk.png` — katalog produk.
- `03-detail-produk.png` — halaman detail produk.
- `04-jual-tukar-tambah.png` — form jual/tukar tambah.
- `05-checkout-keranjang-kosong.png` — checkout saat keranjang kosong.
- `06-halaman-404.png` — halaman not found.
- `07-drawer-keranjang.png` — drawer keranjang setelah tambah produk.
- `08-checkout-berhasil.png` — konfirmasi pesanan/invoice berhasil.
- `09-pencarian-tidak-ditemukan.png` — empty state pencarian katalog.
- `10-validasi-form-jual.png` — validasi form jual/tukar tambah.
- `11-pengajuan-jual-berhasil.png` — pengajuan jual/tukar tambah berhasil.
- `12-beranda-mobile.png` — tampilan mobile beranda + menu.
- `13-validasi-checkout.png` — validasi form checkout.

## Catatan Temuan & Perbaikan

- Tidak ditemukan bug fungsional (FAIL) pada skenario yang diuji.
- Validasi input pada form checkout dan form jual/tukar tambah sudah menampilkan pesan error yang jelas untuk input kosong/tidak valid.
- Data keranjang dan pengajuan jual/tukar tambah tersimpan di `localStorage` browser sehingga persist setelah reload (sesuai desain aplikasi saat ini).
- Aplikasi ini tidak menggunakan database/MySQL; data produk bersifat statis (katalog) dan data transaksi/pengajuan disimpan di sisi klien (`localStorage`) sebagai simulasi alur e-commerce.
- Rekomendasi pengembangan lanjutan: integrasi backend/database untuk pesanan nyata, autentikasi pengguna, upload foto unit jual/tukar tambah, dan integrasi pembayaran/logistik.
