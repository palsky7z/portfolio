# Panduan Memperbarui Konten Portofolio (V2.1.0)

Panduan singkat ini membantu memperbarui konten, gambar, CV, maupun terjemahan tanpa merusak struktur aplikasi.

## 1. Memperbarui Studi Kasus Proyek (Modal Detail)

- Edit `data/projects.json` untuk mengubah teks studi kasus (`badge`, `title`, `problem`, `process`, `outcome`, `metrics`, `tools`) dalam versi `id` dan `en`.
- Simpan gambar pratinjau proyek baru di `asset/projects/` lalu perbarui properti `previewImg` di `data/projects.json`.
- Untuk tampilan kartu proyek di halaman utama, perbarui juga markup kartu pada bagian `#tab-panel-projects` di `index.html`.

## 2. Memperbarui Terjemahan ID / EN & Teks Typewriter

- Edit `locales/id.json` (Bahasa Indonesia) dan `locales/en.json` (Bahasa Inggris).
- Properti `strings` memetakan kunci `data-i18n` dan `data-i18n-html` di `index.html`.
- Properti `typewriterPhrases` mengatur daftar frasa berjalan pada bagian Hero.
- Untuk teks default awal (Bahasa Indonesia), pastikan konten di `index.html` tetap sinkron dengan `locales/id.json`.

## 3. Memperbarui CV PDF & Foto Profil

- **CV PDF**: Ganti file di `asset/documents/CV_Naufal_Giovedi_Ronswid.pdf` (nama file tetap sama agar link unduhan di modal CV dan `vercel.json` langsung mengikuti).
- **Foto Profil / OG Image**: Simpan di `asset/profile/` (`foto_ofal.webp`, `foto_ofal.png`, `og-preview.png`).

## 4. Menambah atau Mengubah Pengalaman, Pendidikan, Sertifikat, & Prestasi

- Perbarui data terpusat di:
  - `data/profile.json` (kontak, tautan sosial, metrik utama)
  - `data/experience.json` (pengalaman kerja & organisasi)
  - `data/education.json` (riwayat pendidikan)
  - `data/skills.json` (alat & kompetensi)
  - `data/certificates.json` (sertifikasi)
  - `data/achievements.json` (pencapaian)
- Pada Fase 1, HTML utama (`index.html`) tetap menjadi sumber tampilan statis awal untuk menjaga SEO, sehingga perubahan teks yang tampil langsung di halaman utama juga perlu diperbarui di `index.html` dan `locales/*.json`.

## 5. Validasi Sebelum Commit & Deploy

Jalankan pengecekan format sebelum melakukan `git commit`:

```powershell
npm.cmd run format:check
```

Atau rapikan otomatis dengan Prettier:

```powershell
npm.cmd run format
```
