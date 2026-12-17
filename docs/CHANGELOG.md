# Changelog

## [3.1.0] - 2026-12-17 (Final Polishing, Professional Branding & Quality Control)

### Added

- Memperbarui profil Hero dengan penanda lokasi (`Jakarta, Indonesia`), status magang berjalan (`MKRI`), 4 kartu highlight seimbang (IPK `3.78/4.00`, `117 WPM` statis tanpa animasi nol, jumlah pengalaman magang & usaha digital yang disinkronkan secara dinamis dari `data/experience.json` dan `data/projects.json`), serta label CTA akurat **Lihat & Unduh CV**.
- Memperbarui pengalaman berjalan **Mahkamah Konstitusi Republik Indonesia** (`Desember 2026 – Sekarang`, `Jakarta Pusat, Indonesia`) dengan 6 aktivitas terverifikasi (pelabelan inventaris buku perpustakaan, verifikasi AppSheet, penyesuaian data ke master aset BMN, penandaan buku terpindai, pembaruan data pada master aset BMN, dan dokumentasi administratif inventaris) serta tag `AppSheet` & `Master Aset BMN` tanpa klaim laporan mutasi.
- Mengosongkan tanggal magang PT Agro Muko hingga terkonfirmasi pemilik dan mengganti klaim estimasi `30%` dengan deskripsi kualitatif penyusunan formula Excel terstruktur.
- Menerapkan generator _Single Source of Truth_ (`scripts/build-content.mjs`) yang menyinkronkan bagian statis `index.html`, `locales/id.json`, `locales/en.json`, dan `data/cv-focus.json` langsung dari `/data/*.json` saat build, serta skrip validasi otomatis (`scripts/validate.mjs` lewat `npm run validate`).
- Memisahkan draf proyek rencana ke `data/planned-projects.json` dan mengecualikannya dari artefak deployment produksi melalui `.vercelignore`.
- Menambahkan indikator bagian aktif saat scroll pada navigasi sticky, tombol **Kembali ke Atas** (`#back-to-top-btn`), dan tanggal **Terakhir diperbarui: 17 Desember 2026** di footer.
- Menyusun panduan lengkap manajemen konten untuk non-developer di `docs/CONTENT_MANAGEMENT.md`.

### Changed

- Melakukan audit copywriting menyeluruh di `index.html`, `data/*.json`, `locales/id.json`, dan `locales/en.json`: menghapus pengulangan antar-seksi (`#pendidikan` vs tab Pencapaian), menyempurnakan narasi _Tentang Saya_ menjadi 2 paragraf ringkas, mengubah heading sesuai standar kredibilitas (`Keahlian & Teknologi`, `Cara Saya Bekerja`, `Referensi Profesional`, `Portofolio & Prestasi`, `Mari Terhubung`), serta mengganti kalimat berlebih (_"200+"_, _"300+"_, _"100% Bebas Risiko Stok Mati"_).
- Menyempurnakan studi kasus 10-bagian pada Ronswid Shop & Giovedi Store, filter kategori galeri dinamis (menyembunyikan kategori kosong), dan menyembunyikan bagian publik _"Peta Rencana Proyek Mendatang (10 Konsep)"_ sambil tetap menjaga data `status: "planned"` secara internal.
- Menghilangkan indikator palsu _"Sistem 100% Beroperasi"_ di footer serta menyembunyikan panel telemetri dummy (`FPS`/`Ping`/`ONLINE 99.9%`/`Simulasi Eksekusi`) dari Pusat Kendali (`#dashboard-modal`) agar fokus pada kontrol perekrut & aksesibilitas.

## [3.0.2] - 2026-12-17 (Mobile Image Decode & Render Performance Fix)

### Performance

- Mengganti prioritas gambar Hero & Proyek dari AVIF (yang berat di-decode CPU ponsel tertentu) ke **WebP ringan terakselerasi hardware** (`foto_ofal-sm.webp` 31KB, `preview-*-sm.webp` ~6KB, logo instansi ~6-10KB) serta menambahkan `<link rel="preload" as="image" fetchpriority="high">` untuk foto profil Hero.
- Menghapus 5 filter GPU berat `blur-[120px..140px]` dengan `radial-gradient` murni (`ambient-glow-emerald` & `ambient-glow-teal` di `css/main.css`), meringankan `backdrop-blur` sticky header di layar mobile, menambahkan `content-visibility: auto` untuk bagian di bawah lipatan (`css/responsive.css`), serta menaikkan cache statis di `vercel.json`.

## [3.0.1] - 2026-12-17 (Separate IAPA Logo & Card Split)

### Added

- Menambahkan logo resmi **IAPA** yang dioptimasi (`asset/logos/logo-iapa-sm.webp` & `asset/logos/logo-iapa.png`).

### Changed

- Memisahkan pengalaman **Asisten Logistik Konferensi Nasional (IAPA)** (`exp4_*`) dan **Proyek Lokal Youthfest — AIESEC in Unand** (`exp5_*`) menjadi 2 kartu linimasa tersendiri pada `#pengalaman`, `data/experience.json`, `locales/id.json`, dan `locales/en.json` agar masing-masing program tampil dengan logo dan identitasnya sendiri.

## [3.0.0] - 2026-12-16 (Unified V3.0.0 Complete Release)

### Summary

Menyatukan seluruh fondasi arsitektur V3.0.0 bersama implementasi bertahap `2.7.0`, `2.8.0`, dan `2.9.0`:

- Penyempurnaan spacing linimasa `#pengalaman` & badge dual-organisasi (`IAPA` & `AIESEC in Unand`), Peta Rencana 10 Proyek Mendatang (`#planned-projects-roadmap`), serta pemilih Fokus Ringkasan CV (`V2.7.0`).
- Registri verifikasi sertifikat penerbit resmi, Learning Journey (`#pendidikan`), serta kebijakan transparansi referensi & testimoni (`#rekomendasi`) tanpa testimoni fiktif (`V2.8.0`).
- Jalur Karier Personal (`Umum`, `CPNS / Pemerintah`, `BUMN / Korporat`, `Remote Ops`), Catatan Praktik & Metodologi (`#wawasan`), dan Ekspor PDF Ringkasan di Pusat Kendali (`V2.9.0`).
- Registri skema `/data/v3/` dan kontrak ekstensi `js/v3-architecture.js` dengan adapter CMS & AI tetap nonaktif secara default (`enabled: false`) hingga dibutuhkan (`V3.0.0`).

## [2.9.0] - 2026-12-16 (Personalized Career Views, Methodology Insights & Portfolio PDF Export)

### Added

- Mengaktifkan **Jalur Karier (`Career View`)** (`Umum`, `CPNS / Pemerintah`, `BUMN / Korporat`, `Remote Ops`) di Pusat Kendali (`#dashboard-modal`) dan Command Palette (`js/preferences.js`, `js/navigation.js`, `js/main.js`) dengan persistensi `localStorage` (`ofal_career_view`) yang tersinkronisasi ke fokus ringkasan CV.
- Menambahkan tombol **Ekspor PDF Ringkasan** di Pusat Kendali (`exportPortfolioPrintView` dari `js/v3-architecture.js`).
- Menambahkan seksi `#wawasan` (**Catatan Praktik & Metodologi Profesional**) serta `data/insights.json` yang terikat erat pada praktik nyata di MKRI, PT Agro Muko, dan riset Administrasi Publik Unand tanpa metrik maupun artikel fiktif.

### Changed

- Memperbarui `css/themes.css` (`#wawasan` dalam Recruiter Mode), melengkapi kamus `locales/id.json` & `locales/en.json`, dan menaikkan versi paket menjadi `2.9.0`.

## [2.8.0] - 2026-12-16 (Verified Credentials, Learning Journey & References Transparency)

### Added

- Menambahkan registri verifikasi sertifikat (`data/certificate-verification.json`) serta penanda host penerbit resmi terverifikasi (`edu.google.accredible.com`, `coursera.org`, `students.hacktiv8.com`, `dicoding.com`, `ada.aseanfoundation.org`) pada 5 kartu sertifikat di tab Sertifikat.
- Menambahkan blok **Alur Pengembangan Kompetensi (Learning Journey)** (`data/learning-journey.json`) di dalam `#pendidikan` yang memetakan progres terverifikasi dari Administrasi Publik Unand hingga tata kelola BMN & AI Workflow.
- Menambahkan seksi `#rekomendasi` (`data/testimonials.json`, `enabled: false`, `items: []`) yang menjelaskan kebijakan verifikasi referensi secara transparan tanpa testimoni fiktif.

### Changed

- Menyelaraskan urutan `#rekomendasi` dalam `css/themes.css` untuk Recruiter Mode, melengkapi terjemahan `locales/id.json` & `locales/en.json`, serta menaikkan versi paket ke `2.8.0`.

## [2.7.0] - 2026-12-16 (Experience Polish, Planned Projects Roadmap & Career CV Focus)

### Added

- Menambahkan **Peta Rencana Proyek Mendatang (10 Konsep)** yang dapat dibuka/tutup di tab Proyek (`#tab-panel-projects`, `js/portfolio.js`), memvisualisasikan seluruh item `status: "planned"` dari `data/projects.json` dengan label transparan _Rencana • Dataset Simulasi_.
- Menambahkan pemilih **Fokus Ringkasan CV** (`Umum`, `CPNS / Instansi`, `BUMN / Korporat`, `Remote Ops`) di dalam `#resume-modal` (`js/navigation.js`, `js/main.js`) dengan ringkasan dwibahasa berbasis fakta terverifikasi.

### Changed

- Memperbaiki penempatan penanda titik (_timeline dot_) dan jarak kartu pada linimasa `#pengalaman` (`md:left-1/2 md:-translate-x-1/2`, `w-[calc(100%-3.75rem)] md:w-[calc(50%-2.75rem)]`) agar bebas dari potensi tumpang tindih garis batas di seluruh resolusi, serta merapikan lencana dual-organisasi `IAPA 2023` dan `AIESEC in Unand`.
- Memperbarui `locales/id.json`, `locales/en.json`, dan versi paket menjadi `2.7.0`.

## [3.0.0] - 2026-12-16 (Phase 7 — Future Professional Development Architecture)

### Added

- Menyiapkan folder skema & konfigurasi masa depan `/data/v3/` (`testimonials.schema.json`, `certificate-verification.schema.json`, `learning-journey.schema.json`, `insights.schema.json`, `career-views.json`, `recommendations.schema.json`, `cv-profiles.schema.json`) menggunakan JSON Schema Draft 2020-12 tanpa menerbitkan data fiktif.
- Menambahkan modul kontrak ekstensi `js/v3-architecture.js` (`V3_CAPABILITY_MANIFEST`, `loadCareerViewsConfig`, `exportPortfolioPrintView`, `registerV3Adapter`, `getV3ArchitectureStatus`) dengan adapter CMS dan AI tetap nonaktif secara default (`enabled: false`).
- Menambahkan dokumentasi `docs/V3_ROADMAP_ARCHITECTURE.md` serta memperbarui `docs/ARCHITECTURE.md` dan versi paket menjadi `3.0.0`.

## [2.6.0] - 2026-12-16 (Phase 6 — SEO, Analytics & Accessibility)

### Added

- Mengimplementasikan adaptor analitik sadar-privasi (`js/analytics.js`) tanpa cookie, tanpa PII, dan tanpa transmisi eksternal default (`externalEnabled: false`) yang mencatat ringkasan kunjungan, unduhan CV, klik WhatsApp/Email/LinkedIn, tampilan proyek, tampilan sertifikat, dan preferensi bahasa di `localStorage` (`ofal_analytics_summary`).
- Memperkaya metadata Open Graph (`og:site_name`, `og:locale`, `og:locale:alternate`, `og:image:width`, `og:image:height`, `og:image:alt`), `twitter:image:alt`, `theme-color`, serta skema JSON-LD `Person` (`givenName`, `familyName`, `honorificSuffix`, `worksFor`, `hasCredential`, `award`) pada `index.html`.

### Changed

- Menghubungkan pencatatan event lokal ke `js/main.js`, `js/portfolio.js`, dan `js/translation.js`, serta memaparkan `window.getAnalyticsSummary` untuk inspeksi internal.
- Memperbarui `<lastmod>` pada `sitemap.xml` menjadi `2026-12-16` dan versi paket menjadi `2.6.0`.

## [2.5.0] - 2026-12-16 (Phase 5 — Advanced User Experience)

### Added

- Mengintegrasikan **Recruiter Mode** dan **Creative Mode** ke dalam Pusat Kendali (`#dashboard-modal`) serta Command Palette, lengkap dengan bilah ringkasan eksekutif perekrut dan prioritas urutan bagian (Pengalaman → Pendidikan → Keahlian → Proyek).
- Menambahkan **Light Mode**, **Dark Mode**, dan **System Theme** (`css/themes.css`) serta **Reduced Motion Mode** (`Auto`, `Reduced`, `Full`) dengan persistensi `localStorage` (`js/preferences.js`).
- Menambahkan **QR Code SVG** (`asset/profile/portfolio-qr.svg`) menuju `https://ofaldigital.tech/` pada Pusat Kendali dan Modal Resume (ikut tercetak pada mode print).
- Menambahkan focus trap modal, pemulihan fokus penutupan modal, skip-to-content link, serta navigasi keyboard panah atas/bawah + Enter pada Command Palette (`js/navigation.js`).

### Changed

- Menyesuaikan `js/particles.js` dan `js/animations.js` agar merespons perubahan preferensi mode & gerakan secara realtime.
- Memperbarui `css/responsive.css` untuk cetakan resume & menyempurnakan `locales/id.json`, `locales/en.json`, dan versi paket `2.5.0`.

## [2.4.0] - 2026-12-16 (Phase 4 — Professional Project Showcase)

### Added

- Mengubah tab Proyek menjadi galeri proyek interaktif (`js/portfolio.js`) dengan filter 8 kategori (`Administration`, `Data Analysis`, `Microsoft Excel`, `Asset Management`, `Automation`, `E-Commerce`, `Web Development`, `Graphic Design`), pencarian real-time, filter Proyek Unggulan, serta pratinjau gambar langsung di kartu.
- Memperluas skema `data/projects.json` agar mendukung 11 atribut lengkap studi kasus (judul, deskripsi, tantangan, tujuan, peran pribadi, perangkat, proses implementasi, hasil terukur, screenshot, tautan demo/sampel/dokumentasi, dan pembelajaran utama).
- Menyiapkan entri skema terstruktur untuk 10 proyek mendatang (`status: "planned"`, dataset simulasi untuk topik pemerintahan) tanpa menerbitkan karya yang belum selesai sebagai proyek jadi.

### Changed

- Memperbarui modal detail proyek (`#case-study-modal`) untuk merender seluruh 11 bagian studi kasus secara bilingual (`ID`/`EN`).
- Memperbarui versi paket di `package.json` menjadi `2.4.0`.

## [2.3.0] - 2026-12-16 (Phase 3 — Personal Branding & Copywriting)

### Added

- Menambahkan section khusus **Tentang Saya (`#tentang`)** dengan biografi lengkap dan 3 pilar kompetensi (Inti, Pendukung, Tambahan).
- Menambahkan section khusus **Pendidikan (`#pendidikan`)** untuk S1 Ilmu Administrasi Publik Universitas Andalas (IPK 3.78/4.00, Cum Laude, Nilai A Skripsi, Juara 2 Mengetik Cepat).
- Menambahkan modul interaktif `js/skills.js` dengan filter kategori dan panel bukti penerapan kompetensi terhubung ke pengalaman & proyek.

### Changed

- Menyederhanakan Hero section dengan headline `Public Administration & Digital Operations`, paragraf pengantar yang bersih tanpa bold berlebihan, serta 3 CTA utama (`Unduh CV`, `Lihat Portofolio`, `Hubungi Saya`).
- Memisahkan **Pengalaman Profesional** dan **Pengalaman Organisasi & Kepemimpinan** pada timeline `#pengalaman` dengan metadata jenis penugasan, periode, dan lokasi terverifikasi.
- Memperbarui kamus `locales/id.json`, `locales/en.json`, serta data terpusat di `data/*.json` dan versi paket menjadi `2.3.0`.

## [2.2.0] - 2026-12-16 (Phase 2 — Performance & Responsive Optimization)

### Added

- Menambahkan build Tailwind CSS produksi (`tailwind.config.js`, `src/tailwind.css`, `src/bundle.css`, `css/app.min.css`) dengan versi dependency terpin di `package.json`.
- Menambahkan bundle ikon Lucide tree-shaken lokal (`src/icons.js` → `js/lucide-icons.js`, ~22.4 KB) untuk menggantikan CDN `unpkg.com`.
- Menambahkan varian gambar AVIF dan WebP responsif (`foto_ofal-sm.avif`, `foto_ofal.avif`, `preview-ronswid.avif`, `preview-giovedi.avif`) menggunakan tag `<picture>`.

### Changed

- Mengoptimalkan `js/particles.js` dengan sprite offscreen pre-rendered, jumlah partikel dinamis berdasarkan viewport & CPU, jeda total loop `requestAnimationFrame` saat tab tidak aktif, pembatasan frame mobile, serta dukungan `prefers-reduced-motion`.
- Menghapus animasi penghitung angka pada IPK sehingga `3.78/4.00` tampil langsung sejak render awal.
- Mengoptimalkan pemuatan Google Fonts secara non-blocking dan menambahkan atribut `width`/`height` eksplisit pada gambar.
- Memperbaiki layout responsif pada viewport `320px` (header mobile, tombol aksi Giovedi Store, toast container, dan padding modal).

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
