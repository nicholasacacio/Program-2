# 📋 TO DO LIST - Aplikasi Manajemen Tugas

Aplikasi TO DO LIST adalah sebuah web app modern untuk mengelola daftar tugas harian Anda dengan interface yang user-friendly dan responsif.

## ✨ Fitur Utama

### 1. **Menambah Tugas Baru**
   - Masukkan tugas di kolom input
   - Tekan tombol "Tambah" atau Enter untuk menambahkan
   - Mendukung tugas hingga 100 karakter

### 2. **Kelola Tugas**
   - ✓ Tandai tugas sebagai selesai dengan checkbox
   - 🗑️ Hapus tugas individual
   - 📊 Lihat statistik real-time

### 3. **Filter & Pencarian**
   - **Semua**: Tampilkan semua tugas
   - **Aktif**: Tampilkan hanya tugas yang belum selesai
   - **Selesai**: Tampilkan hanya tugas yang telah diselesaikan

### 4. **Penyimpanan Data**
   - Data disimpan otomatis di browser (Local Storage)
   - Data persisten bahkan setelah menutup browser
   - Tidak perlu koneksi internet

### 5. **Manajemen Batch**
   - 🧹 Hapus Semua Selesai: Hapus seluruh tugas yang telah diselesaikan
   - 🔄 Reset Semua: Hapus seluruh daftar tugas (konfirmasi diperlukan)

### 6. **Statistik Real-time**
   - Total tugas
   - Jumlah tugas aktif
   - Jumlah tugas yang diselesaikan

## 🎨 Desain & UI

- **Modern & Minimalis**: Interface yang clean dan mudah digunakan
- **Gradient Background**: Desain visual yang menarik
- **Responsif**: Bekerja sempurna di desktop, tablet, dan mobile
- **Animasi Smooth**: Transisi dan animasi yang halus
- **Dark/Light Compatible**: Mendukung dark mode browser

## 🚀 Cara Menggunakan

### 1. Buka Aplikasi
```bash
# Buka file index.html di browser
open index.html
# atau
firefox index.html
# atau
google-chrome index.html
```

### 2. Menambah Tugas
- Ketik tugas di kolom input
- Klik tombol "Tambah" atau tekan Enter

### 3. Menandai Tugas Selesai
- Klik checkbox di sebelah tugas
- Tugas akan menjadi berbeda dengan garis coret

### 4. Menghapus Tugas
- Klik tombol "Hapus" di sebelah kanan tugas
- Konfirmasi penghapusan

### 5. Filter Tugas
- Klik tombol filter (Semua, Aktif, Selesai)
- Tampilan akan berubah sesuai filter

### 6. Membersihkan Data
- **Hapus Semua Selesai**: Menghapus semua tugas yang diselesaikan
- **Reset Semua**: Menghapus seluruh daftar tugas

## 📁 Struktur File

```
Program-2/
├── index.html      # File HTML utama dengan struktur
├── style.css       # File CSS untuk styling dan desain
├── script.js       # File JavaScript untuk fungsionalitas
└── README.md       # File dokumentasi ini
```

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur markup
- **CSS3**: Styling dengan Flexbox, Grid, dan animasi
- **JavaScript (ES6+)**: Logika aplikasi
- **Local Storage API**: Penyimpanan data

## 💾 Penyimpanan Data

Data tugas disimpan menggunakan **Local Storage** browser:
- Setiap tugas memiliki ID unik (timestamp)
- Menyimpan teks tugas, status, dan waktu pembuatan
- Data terus persisten antar sesi browser
- Ukuran maksimal ~5-10MB tergantung browser

## 📱 Browser Support

- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Mobile browsers

## 🎯 Tips Penggunaan

1. **Produktivitas**: Gunakan filter "Aktif" untuk fokus pada tugas yang belum diselesaikan
2. **Pembersihan**: Gunakan "Hapus Semua Selesai" secara berkala untuk merapikan
3. **Backup**: Jika perlu backup data, copy paste daftar tugas Anda
4. **Keyboard Shortcut**: Gunakan Enter untuk menambah tugas lebih cepat

## 🔒 Keamanan

- Data disimpan secara lokal di browser Anda
- Tidak ada data yang dikirim ke server
- HTML escaping untuk mencegah XSS injection
- Input validation untuk panjang maksimal tugas

## 🐛 Troubleshooting

### Data tidak tersimpan?
- Pastikan Local Storage tidak diblokir di browser
- Cek pengaturan privasi browser
- Coba gunakan mode non-private/non-incognito

### Tidak bisa membuka file?
- Pastikan file index.html ada di direktori yang sama
- Buka dengan double-click atau drag-drop ke browser
- Atau gunakan `python -m http.server` untuk local server

### Tugas tidak muncul?
- Refresh browser (F5)
- Cek konsol browser untuk error (F12)
- Pastikan JavaScript diaktifkan

## 📝 Catatan

- Aplikasi ini adalah Progressive Web App (PWA) yang bisa bekerja offline
- Tidak ada iklan atau tracking
- Gratis dan open source

## 🚀 Cara Menjalankan di Server Lokal

```bash
# Gunakan Python 3
python -m http.server 8000

# Atau gunakan Python 2
python -m SimpleHTTPServer 8000

# Kemudian buka: http://localhost:8000
```

## 📞 Support

Jika ada masalah atau saran, silakan buat issue atau hubungi developer.

---

**Dibuat dengan ❤️ untuk membantu produktivitas Anda**

**Version**: 1.0.0  
**Last Updated**: Januari 2026
