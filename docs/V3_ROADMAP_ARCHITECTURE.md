# Arsitektur Pengembangan V3.0.0 — Future Professional Development

Dokumen ini merinci fondasi arsitektur skalabel untuk **Fase 7 (`V3.0.0`)** pada portofolio **Naufal Giovedi Ronswid, S.AP** (`https://ofaldigital.tech/`).

> [!IMPORTANT]
> Sesuai prinsip pengembangan, Fase 7 menyiapkan **skema data, kontrak adapter, dan modul ekstensi statis** tanpa membangun database, sistem autentikasi, dasbor admin, ataupun layanan AI aktif di sisi server.

## 1. Peta Modul & Skema Data (`/data/v3/`)

| Fitur Masa Depan           | Berkas Skema / Konfigurasi                     | Tujuan                                                                                          |
| :------------------------- | :--------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Testimoni Profesional      | `data/v3/testimonials.schema.json`             | Struktur kutipan terverifikasi dengan persetujuan narasumber (`consentGiven`) & tautan LinkedIn |
| Verifikasi Sertifikat      | `data/v3/certificate-verification.schema.json` | Registri kode kredensial penerbit, tautan verifikasi resmi, dan digest SHA-256 opsional         |
| Perjalanan Belajar         | `data/v3/learning-journey.schema.json`         | Pelacakan milestone kompetensi (Administrasi Publik, Data, Excel, Otomasi, Web)                 |
| Blog & Catatan Profesional | `data/v3/insights.schema.json`                 | Skema artikel statis dwibahasa (`id`/`en`) berbasis slug & file konten                          |
| Tampilan Karier Personal   | `data/v3/career-views.json`                    | Preset urutan bagian & kategori proyek unggulan untuk jalur CPNS/Pemerintah, BUMN, dan Remote   |
| Rekomendasi Profesional    | `data/v3/recommendations.schema.json`          | Referensi surat/rekomendasi atasan atau pembimbing dengan penanda verifikasi                    |
| Versi CV Spesifik Karier   | `data/v3/cv-profiles.schema.json`              | Registri varian CV PDF per sektor sasaran                                                       |

## 2. Kontrak Ekstensi JavaScript (`js/v3-architecture.js`)

Modul `js/v3-architecture.js` menyediakan antarmuka ringan dan _zero-side-effect_ di sisi klien:

1. `V3_CAPABILITY_MANIFEST`: Peta terpusat seluruh path skema `/data/v3/*` dan status adapter.
2. `loadCareerViewsConfig()`: Pemanggil _lazy_ untuk konfigurasi jalur karier ketika fitur UI pemilih jalur karier diaktifkan.
3. `exportPortfolioPrintView()`: Pintu masuk standar ekspor PDF portofolio berbasis `@media print` CSS yang sudah teruji di `V2.5.0`.
4. `registerV3Adapter(slot, adapter)` & `getV3ArchitectureStatus()`: Titik sambung resmi (_opt-in_) untuk CMS headless statis atau asisten AI portofolio tanpa mengubah modul inti. Status bawaan keduanya **nonaktif (`enabled: false`)**.

## 3. Jalur Aktivasi Bertahap di Masa Mendatang

1. Tambahkan data terverifikasi (misalnya testimoni asli dengan izin tertulis) ke berkas JSON target berdasarkan skema JSON Schema Draft 2020-12 di `/data/v3/`.
2. Aktifkan bagian UI terkait di `index.html` serta modul render terpisah bila dibutuhkan.
3. Jalankan `npm run build` dan validasi QA sebelum melakukan rilis ke `main`.
