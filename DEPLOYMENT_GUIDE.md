# Panduan Upload ke Hosting (cPanel)

Panduan lengkap untuk mengupload project TK Islam Arrasuli Landing Page ke hosting cPanel.

## 📋 Persiapan Sebelum Upload

### 1. Build Project
```bash
# Buka terminal di folder project
cd tk-islam-arrasuli

# Install dependencies (jika belum)
npm install

# Build untuk production
npm run build
```

### 2. Verifikasi Output
Pastikan folder `dist/` sudah dibuat dengan isi:
```
dist/
├── assets/
│   ├── 2-kids-xxx.png
│   ├── logo-xxx.png
│   ├── index-xxx.css
│   └── index-xxx.js
├── index.html
├── logo.png
└── thumbnail.png
```

### 3. Test Lokal (Opsional)
```bash
# Install serve
npm install -g serve

# Jalankan preview
serve dist

# Buka http://localhost:3000 untuk test
```

---

## 📤 Upload via cPanel

### Cara 1: Upload via File Manager

#### Step 1: Compress Folder dist/
1. Klik kanan pada folder `dist/`
2. Pilih **Send to** → **Compressed (zipped) folder**
3. File akan menjadi `dist.zip`

#### Step 2: Login ke cPanel
1. Buka `https://tk.mticanduang.sch.id/cpanel` atau `https://namadomain.com/cpanel`
2. Masukkan username dan password
3. Klik **Log In**

#### Step 3: Upload ke File Manager
1. Di cPanel, cari **File Manager**
2. Buka folder `public_html` (untuk domain utama)
   - Atau buat folder baru untuk subdomain (misal: `tk/`)
3. Klik tombol **Upload**
4. Drag & drop file `dist.zip`
5. Klik **Go** untuk mulai upload

#### Step 4: Extract File
1. Setelah upload selesai, kembali ke File Manager
2. Refresh halaman
3. Klik kanan pada `dist.zip`
4. Pilih **Extract**
5. Klik **Extract Now**

#### Step 5: Setup (Jika Menggunakan Subdomain)
1. Jika upload ke folder `tk/` bukan `public_html`:
   - Buka **Domains** di cPanel
   - Buat subdomain `tk.namadomain.com`
   - Point ke folder `public_html/tk/`

---

### Cara 2: Upload via FTP

#### Step 1: Setup FTP Client
Gunakan FileZilla atau aplikasi FTP lainnya.

#### Step 2: Connect
Host: `namadomain.com` atau `ftp.namadomain.com`
Username: (sesuai cPanel)
Password: (sesuai cPanel)
Port: 21

#### Step 3: Upload
1. Connect ke server
2. Navigate ke `public_html/`
3. Upload semua isi folder `dist/` (bukan folder dist itu sendiri)

---

## 🔧 Troubleshooting

### Masalah 1: Halaman Putih / Error
**Solusi:**
- Pastikan semua file sudah ter-upload dengan benar
- Cek file `.htaccess` jika ada

### Masalah 2: Gambar Tidak Tampil
**Solusi:**
- Pastikan folder `assets/` ter-upload lengkap
- Cek permission folder (755) dan file (644)

### Masalah 3: Route Tidak Berfungsi
**Solusi:**
- Karena ini static site (Vue Router history mode), perlu setup `.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Masalah 4: CSS/JS Tidak Loading
**Solusi:**
- Cek path di `index.html`
- Pastikan folder `assets/` tidak kosong

---

## ✅ Checklist Setelah Upload

| No | Item | Status |
|----|------|--------|
| 1 | Website dapat diakses | [ ] |
| 2 | Halaman Home (/ ) berjalan | [ ] |
| 3 | Halaman /pendaftaran berjalan | [ ] |
| 4 | Halaman /biaya berjalan | [ ] |
| 5 | Halaman /brosur berjalan | [ ] |
| 6 | Logo muncul | [ ] |
| 7 | Gambar-gambar muncul | [ ] |
| 8 | Chatbot berfungsi | [ ] |
| 9 | Formulir pendaftaran berfungsi | [ ] |
| 10 | Responsive di mobile | [ ] |

---

## 📞 Support

Jika ada masalah saat upload, hubungi:
- **Email**: ocikyamin@gmail.com
- **WhatsApp**: 082381755676

---

**Catatan:** 
- Project ini menggunakan Vue Router dengan history mode
- Pastikan server support `.htaccess` (Apache)
- Untuk Nginx, perlu konfigurasi server block

---

*Panduan ini dibuat untuk TK Islam Arrasuli Landing Page - Tahun Ajaran 2026/2027*
