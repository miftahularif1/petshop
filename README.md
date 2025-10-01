# Petshop Online

Website e-commerce untuk toko hewan peliharaan yang dibuat dengan HTML, CSS, dan JavaScript murni.

## Fitur

### Authentication
- **Login**: Username dan password
- **Register**: Username, email, dan password
- **Session Management**: Data user tersimpan di localStorage

### Katalog Produk
- **Pencarian**: Cari produk berdasarkan nama atau deskripsi
- **Filter Kategori**: Filter berdasarkan kategori (Makanan, Obat, Mainan, Aksesoris, Perawatan)
- **Tampilan Grid**: Produk ditampilkan dalam bentuk card yang responsif

### CRUD Produk (Setelah Login)
- **Tambah Produk**: Form untuk menambah produk baru
- **Edit Produk**: Ubah informasi produk yang sudah ada
- **Hapus Produk**: Hapus produk dari katalog
- **Detail Produk**: Lihat informasi lengkap produk

### Data Produk
Setiap produk memiliki:
- Nama produk
- Deskripsi produk
- Harga produk
- Kategori produk
- Status stok (tersedia/habis)
- Gambar produk (URL)

## Struktur File

```
petshop-online/
├── index.html          # Struktur HTML utama
├── styles.css          # Styling CSS
├── script.js           # Logika JavaScript
└── README.md           # Dokumentasi
```

## Cara Menggunakan

1. **Buka file `index.html`** di browser
2. **Register akun baru** atau gunakan akun yang sudah ada
3. **Login** untuk mengakses fitur CRUD produk
4. **Jelajahi katalog** dengan fitur pencarian dan filter
5. **Kelola produk** (tambah, edit, hapus) setelah login

## Teknologi yang Digunakan

- **HTML5**: Struktur website
- **CSS3**: Styling dan layout responsif
- **JavaScript ES6**: Logika aplikasi dan manipulasi DOM
- **localStorage**: Penyimpanan data lokal

## Fitur Responsif

Website ini responsif dan dapat diakses dengan baik di:
- Desktop
- Tablet
- Mobile

## Data Storage

Data disimpan menggunakan localStorage browser:
- `petshop_users`: Data pengguna
- `petshop_products`: Data produk
- `petshop_current_user`: Session pengguna aktif

## Produk Default

Website sudah dilengkapi dengan 6 produk contoh untuk demonstrasi:
1. Royal Canin Adult Dog Food
2. Cat Scratching Post
3. Dog Shampoo Anti-Flea
4. Pet Collar Adjustable
5. Vitamin untuk Kucing
6. Interactive Dog Toy

## Catatan Pengembangan

- Data tersimpan secara lokal di browser
- Tidak memerlukan server atau database
- Cocok untuk prototype atau demo aplikasi
- Dapat dikembangkan lebih lanjut dengan backend dan database real