# User Manual — Kyy Store

Dokumen ini menjelaskan cara menggunakan fitur utama aplikasi **Kyy Store**.

## 1. Membuka Aplikasi

1. Buka URL deployment: https://website-elektronik.vercel.app  
   atau jalankan lokal di `http://localhost:3000`.
2. Halaman beranda akan menampilkan hero, kategori, dan produk unggulan.

![Beranda](./screenshots/01-beranda.png)

## 2. Melihat Katalog Produk

1. Klik menu **Katalog** pada navbar.
2. Gunakan filter kategori (Laptop/Smartphone/Audio/Monitor/Aksesoris & Komponen).
3. Gunakan filter kondisi (**Semua Kondisi / Baru / Second**).
4. Gunakan kolom pencarian untuk mencari nama/merek/spesifikasi.
5. Gunakan dropdown sortir untuk mengurutkan **Terbaru / Termurah / Termahal**.
6. Klik **Reset Filter** untuk mengembalikan daftar produk.

![Katalog Produk](./screenshots/02-katalog-produk.png)

Contoh kondisi pencarian tidak ditemukan:

![Pencarian Tidak Ditemukan](./screenshots/09-pencarian-tidak-ditemukan.png)

## 3. Melihat Detail Produk

1. Dari beranda/katalog, klik produk yang diinginkan.
2. Pada halaman detail, pengguna dapat melihat:
   - harga,
   - status stok,
   - garansi,
   - varian produk,
   - spesifikasi teknis.
3. Pilih varian dan jumlah (qty) sesuai kebutuhan.
4. Klik **Tambah ke Keranjang** atau **Beli Langsung**.

![Detail Produk](./screenshots/03-detail-produk.png)

## 4. Mengelola Keranjang Belanja

1. Setelah klik **Tambah ke Keranjang**, drawer keranjang akan terbuka.
2. Pada drawer keranjang pengguna dapat:
   - melihat item yang dipilih,
   - menambah/mengurangi kuantitas (`+` / `-`),
   - menghapus item,
   - melihat subtotal.
3. Klik **Checkout** untuk melanjutkan pemesanan.
4. Data keranjang tersimpan di browser (`localStorage`) sehingga tetap ada saat halaman di-reload.

![Drawer Keranjang](./screenshots/07-drawer-keranjang.png)

## 5. Melakukan Checkout

1. Buka halaman checkout dari drawer keranjang atau menu Checkout (mobile).
2. Isi data pembeli dan alamat pengiriman:
   - Nama lengkap
   - Nomor WhatsApp/HP
   - Email
   - Kota/kabupaten
   - Kode pos
   - Alamat lengkap
3. Pilih layanan kurir dan metode pembayaran.
4. Periksa ringkasan pesanan (subtotal, ongkir, total).
5. Klik **Buat Pesanan Sekarang**.

Jika data belum lengkap/salah, sistem akan menampilkan pesan validasi:

![Validasi Checkout](./screenshots/13-validasi-checkout.png)

Jika data valid, sistem menampilkan konfirmasi pesanan dan nomor invoice:

![Checkout Berhasil](./screenshots/08-checkout-berhasil.png)

Catatan: jika keranjang kosong, halaman checkout menampilkan status keranjang kosong.

![Checkout Keranjang Kosong](./screenshots/05-checkout-keranjang-kosong.png)

## 6. Mengajukan Jual / Tukar Tambah

1. Klik menu **Jual / Tukar Tambah**.
2. Isi formulir pengajuan:
   - Jenis transaksi (Jual Putus / Tukar Tambah)
   - Kategori perangkat
   - Merek & tipe lengkap
   - Unit tujuan tukar tambah (jika pilih Tukar Tambah)
   - Kondisi fisik
   - Kelengkapan
   - Harga penawaran (minimal Rp100.000)
   - Nomor WhatsApp aktif
   - Catatan (opsional)
3. Klik **Kirim Pengajuan Penjualan**.
4. Pengajuan yang valid akan muncul pada daftar "Daftar Pengajuan Masuk".
5. Pengajuan dapat dihapus dari daftar menggunakan tombol hapus.

![Form Jual/Tukar Tambah](./screenshots/04-jual-tukar-tambah.png)

Contoh validasi form:

![Validasi Form Jual](./screenshots/10-validasi-form-jual.png)

Contoh pengajuan berhasil:

![Pengajuan Berhasil](./screenshots/11-pengajuan-jual-berhasil.png)

## 7. Halaman Tidak Ditemukan (404)

Jika pengguna membuka URL/produk yang tidak tersedia, aplikasi menampilkan halaman 404 dengan tombol navigasi kembali ke katalog/beranda.

![Halaman 404](./screenshots/06-halaman-404.png)

## 8. Tampilan Mobile

Pada layar kecil, navbar menampilkan tombol menu (hamburger) untuk membuka navigasi.

![Beranda Mobile](./screenshots/12-beranda-mobile.png)

## 9. Batasan Penggunaan

- Checkout dan pengajuan jual/tukar tambah bersifat simulasi (tanpa backend/database).
- Data keranjang dan pengajuan tersimpan di `localStorage` browser lokal.
- Nomor invoice dihasilkan otomatis sebagai simulasi transaksi.
