# Changelog

## [2.1.0] - 2026-12-16 (Phase 1 — Code Refactoring & Architecture)

### Added

- Memisahkan CSS inline ke `css/main.css`, `css/animations.css`, dan `css/responsive.css`.
- Memisahkan JavaScript inline ke modul ES di `js/` (`main.js`, `particles.js`, `animations.js`, `navigation.js`, `portfolio.js`, `translation.js`, `tailwind-config.js`).
- Membuat sumber data terstruktur di `data/` (`profile.json`, `experience.json`, `education.json`, `skills.json`, `projects.json`, `certificates.json`, `achievements.json`).
- Membuat file lokalisasi terpisah di `locales/id.json` dan `locales/en.json`.
- Menambahkan `vercel.json` untuk menjaga kompatibilitas URL aset lama dan mendukung `cleanUrls`.
- Menambahkan dokumentasi arsitektur dan panduan update konten di `docs/`.

### Changed

- Mengelompokkan seluruh aset di `/asset/` ke subdirektori `/profile/`, `/logos/`, `/projects/`, `/certificates/`, dan `/documents/`.
- Memperbarui referensi aset dan handler event di `index.html` menggunakan atribut `data-action` / `data-target` (mengurangi ukuran `index.html` dari 3.373 baris menjadi 2.173 baris).
- Memperbarui versi paket di `package.json` menjadi `2.1.0`.

### Removed

- Menghapus file HTML duplikat `portofolio_profesional_naufal_giovedi_ronswid_ofaldigital_tech.html` yang 100% identik dengan `index.html` (terverifikasi hash SHA-256 sama dan nol referensi).
