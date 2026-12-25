# Tebak Huruf TK — Versi Mobile (PWA)

Game edukasi membaca **versi mobile** untuk anak TK (usia 4–6 tahun) dengan mekanisme **tebak huruf Benar atau Salah** lengkap dengan **suara Bahasa Indonesia**.

## Fitur Versi Mobile

- **Desain Mobile-First & Satu Layar Tanpa Scroll (`100dvh`)**: Kartu huruf, tombol suara, tombol besar **SALAH / BENAR**, hingga umpan balik dan tombol lanjut muat rapi dalam satu layar HP.
- **Gestur Geser (Swipe) & Ketuk**: Anak bisa mengetuk tombol besar di bawah **atau** menggeser kartu huruf ke kanan (**✓ BENAR**) dan ke kiri (**✕ SALAH**).
- **Navigasi Tab Bawah**: Berpindah cepat antara **Beranda**, **Main**, dan **Papan A–Z** dengan ibu jari.
- **Bisa Diinstal di HP (PWA & Offline)**: Mendukung `manifest.webmanifest` dan Service Worker (`sw.js`) sehingga bisa ditambahkan ke Layar Utama Android/iOS dan dimainkan tanpa internet.
- **Getaran Sentuh (Haptic Feedback)**: Umpan balik getaran lembut saat menyentuh tombol di perangkat Android.
- **3 Level + Papan Suara A–Z**:
  1. **Level 1 — Tebak Huruf A–Z**
  2. **Level 2 — Huruf Awal Kata** (gambar + kata)
  3. **Level 3 — Tebak Suku Kata** (`ba`, `bi`, `bu`, `ma`, `mi`, dll.)
  4. **Papan Suara A–Z** untuk latihan bebas.
- **Suara Bahasa Indonesia + Mode Suara Saja (`🎧`)**: Menggunakan Web Speech API (`id-ID`) dan efek musik Web Audio API.

## Cara Memasang di HP

1. Buka aplikasi ini di browser HP (Chrome di Android atau Safari di iOS).
2. Di **Android Chrome**: ketuk tombol **📲 Pasang di Layar Utama HP** (atau menu `⋮` → *Tambahkan ke layar utama*).
3. Di **iOS Safari**: ketuk tombol **Bagikan (Share)** → *Tambahkan ke Layar Utama (Add to Home Screen)*.
