# TK Islam Arrasuli Landing Page

Website resmi TK Islam Arrasuli Canduang - Sekolah Cendikiawan Muslim dengan desain modern Y2K & Glassmorphism.

## 📋 Deskripsi

TK Islam Arrasuli Canduang adalah sekolah taman kanak-kanak Islam yang terletak di Jalan Syekh Sulaiman Arrasuli No. Canduang, Jorong Lubuk Aua, Nagari Canduang Koto Laweh, Kec. Canduang, Kab. Agam, Sumatera Barat.

Website ini menyediakan informasi lengkap tentang program pembelajaran, biaya pendidikan, formulir pendaftaran, dan brosur untuk Tahun Ajaran 2026/2027.

## 🛠 Tech Stack

| Teknologi | Deskripsi |
|----------|-----------|
| Vue 3 | Framework JavaScript (Composition API) |
| Vite | Build tool modern |
| Tailwind CSS | Utility-first CSS framework |
| Vue Router | Routing untuk navigasi multi-page |
| OpenRouter API | Chatbot AI (Llama 3.1) |

## ✨ Fitur

- **Halaman Utama (Home)** - Profil sekolah, program Unggulan, fasilitas
- **Formulir Pendaftaran** - Formulir online dengan output ke WhatsApp
- **Informasi Biaya** - Kalkulator biaya pendidikan interaktif
- **Brosur** - Download dan preview brosur PDF
- **Chatbot AI** - Bot informasi otomatis untuk pertanyaan umum
- **Desain Responsif** - Tampilan optimal di desktop dan mobile
- **SEO Optimized** - Meta tags lengkap untuk mesin pencarian

## 📂 Struktur Project

```
tk-islam-arrasuli/
├── public/
│   ├── logo.png          # Logo sekolah
│   └── thumbnail.png    # Thumbnail untuk social media
├── src/
│   ├── assets/
│   │   ├── css/         # Custom styles
│   │   └── img/         # Images
│   ├── components/
│   │   ├── layout/      # Navbar, Footer
│   │   └── chatbot/     # ChatWidget
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── PendaftaranView.vue
│   │   ├── BiayaView.vue
│   │   └── BrosurView.vue
│   ├── router/          # Konfigurasi routes
│   ├── App.vue
│   └── main.js
├── .env                 # Environment variables
├── index.html           # HTML template dengan SEO meta tags
├── vite.config.js
└── package.json
```

## 🔗 Routes

| Path | Halaman | Deskripsi |
|------|---------|-----------|
| `/` | HomeView | Landing page utama |
| `/pendaftaran` | PendaftaranView | Formulir pendaftaran online |
| `/biaya` | BiayaView | Informasi biaya pendidikan |
| `/brosur` | BrosurView | Download & preview brosur |

## 🚀 Cara Menjalankan

### Development
```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev
```

### Production Build
```bash
# Build untuk production
npm run build

# File output ada di folder dist/
```

## 📦 Install & Run

```bash
# Clone project
git clone <repo-url>

# Install dependencies
npm install

# Jalankan development server
npm run dev

# Buka http://localhost:5173
```

## 🎨 Desain

### Konsep
- **Y2K & Retro Patterns** - Warna cerah, gradient neon, elemen retro yang dipadukan dengan desain modern
- **Glassmorphism** - Efek kaca semi-transparent dengan backdrop blur
- **3D Elements** - Kedalaman visual dengan shadows dan layering

### Warna Palette
| Warna | Hex | Usage |
|-------|-----|-------|
| Primary | #341d08 | Text, headings |
| Secondary | #964b00 | Accents, buttons |
| Neon Pink | #ff6b9d | Y2K accents |
| Neon Cyan | #00d4ff | Y2K accents |
| Neon Purple | #a855f7 | Y2K accents |

## 👨‍💻 Developer

| Nama | Abdul Yamin, S.Pd., M.Kom |
|------|--------------------------|
| Email | ocikyamin@gmail.com |
| GitHub | github.com/ocikyamin |

## 📱 Kontak

- **WhatsApp**: 082381755676
- **Alamat**: Jalan Syekh Sulaiman Arrasuli No. Canduang, Jorong Lubuk Aua, Nagari Canduang Koto Laweh, Kec. Canduang, Kab. Agam, Sumatera Barat

## 🏫 Informasi Sekolah

- **Nama**: TK Islam Arrasuli Canduang
- **Yayasan**: Yayasan Syekh Sulaiman Arrasuli
- **Tahun Ajaran**: 2026/2027
- **Konsep**: 6 Hari kerja dengan perpaduan Pendidikan Islam, pertumbuhan karakter saleh, kemandirian, dan active learning
- **Kurikulum**: Kurikulum Dinas dan KSP Islam Arrasuli

## 📄 Lisensi

Copyright © 2026 TK Islam Arrasuli Canduang. All rights reserved.

---

Built with ❤️ using Vue 3 + Tailwind CSS
