# Arsitektur Portofolio Ofal (V3.1.0)

Dokumen ini menjelaskan struktur modular lengkap hingga tahap **V3.1.0** (_Final Polishing, Professional Branding & Quality Control_) untuk situs portofolio **Naufal Giovedi Ronswid, S.AP** (`https://ofaldigital.tech/`).

## Struktur Direktori

```text
/
├── index.html                 # Entry point HTML5 dengan blok konten build-time dari /data/*.json untuk SEO
├── vercel.json                # Konfigurasi hosting Vercel & rewrite URL aset legacy
├── .vercelignore              # Mengecualikan draf internal (planned-projects.json), scripts/, src/, dan node_modules dari produksi
├── package.json               # Metadata proyek (v3.1.0) & script build/validasi/formatting
├── robots.txt                 # Direktif crawler mesin pencari
├── sitemap.xml                # Peta situs resmi
├── scripts/
│   ├── build-content.mjs      # Generator Single Source of Truth (HTML, locales, cv-focus.json) dari /data/*.json
│   └── validate.mjs           # Skrip QA terpadu (Prettier, HTMLHint, JSON, i18n, aset, anchor, guard klaim)
├── src/
│   ├── tailwind.css           # Entry sumber Tailwind CSS
│   ├── bundle.css             # Bundle CSS terstruktur
│   └── icons.js               # Subset ikon Lucide yang dipakai
├── css/
│   ├── main.css               # Design token CSS, easing, glow beam, dan styling #bg-canvas
│   ├── animations.css         # Keyframe ripple, gradientFlow, dan cursorBlink
│   ├── responsive.css         # Aturan viewport overflow-x dan stylesheet cetak (@media print)
│   ├── themes.css             # Token tema Light/Dark, Recruiter Mode, dan Reduced Motion
│   ├── tailwind.css           # Output Tailwind CSS terkompilasi
│   └── app.min.css            # Bundle CSS produksi terkompilasi & ter-minify
├── js/
│   ├── main.js                # Entry point ES module, inisialisasi modul, dan delegasi aksi UI
│   ├── lucide-icons.js        # Bundle ikon Lucide teroptimasi
│   ├── particles.js           # Engine animasi latar belakang partikel emerald 2D Canvas
│   ├── animations.js          # Toast manager, ripple effect, counter observer, typewriter, trace
│   ├── navigation.js          # Menu mobile, smooth scroll, modal, Command Palette, QR, kalkulator
│   ├── skills.js              # Peta kompetensi terstruktur & relasi proyek berbasis /data/skills.json
│   ├── portfolio.js           # Galeri proyek interaktif, filter kategori, pencarian & Case Study modal
│   ├── preferences.js         # Mode Pengalaman (Creative/Recruiter), Tema, & Reduced Motion
│   ├── analytics.js           # Adaptor analitik lokal sadar-privasi (tanpa cookie/PII/eksternal)
│   ├── v3-architecture.js     # Registri ekstensi & kontrak adapter V3.0.0 (career views, PDF, CMS/AI opt-in)
│   └── translation.js         # Mesin alih bahasa ID/EN berbasis /locales/*.json
├── data/
│   ├── profile.json                  # Data profil utama, kontak, tautan sosial, dan metrik highlight
│   ├── experience.json               # Riwayat pengalaman profesional dan organisasi (Single Source of Truth ID/EN)
│   ├── education.json                # Data pendidikan formal Universitas Andalas
│   ├── skills.json                   # Matriks kompetensi inti, pendukung, tambahan & ekosistem alat
│   ├── projects.json                 # HANYA proyek selesai & studi kasus 10-bidang yang dimuat browser
│   ├── planned-projects.json         # Arsip internal 13 proyek rencana (dikecualikan dari produksi via .vercelignore)
│   ├── cv-focus.json                 # Ringkasan fokus CV per jalur karier hasil generate build-time
│   ├── certificates.json             # Daftar sertifikat kompetensi dan pelatihan
│   ├── certificate-verification.json # Registri host & kode kredensial resmi sertifikat (V2.8.0)
│   ├── learning-journey.json         # Progres pembelajaran terverifikasi 2022-2026 (V2.8.0)
│   ├── testimonials.json             # Registri testimoni terverifikasi (enabled: false, tanpa data fiktif)
│   ├── insights.json                 # Catatan praktik & metodologi profesional terverifikasi (V2.9.0)
│   ├── achievements.json             # Daftar pencapaian akademik dan kompetisi
│   └── v3/                           # Skema & konfigurasi ekspansi masa depan (V3.0.0)
├── locales/
│   ├── id.json                # Kamus terjemahan Bahasa Indonesia & frasa typewriter
│   └── en.json                # Kamus terjemahan Bahasa Inggris & frasa typewriter
├── asset/
│   ├── profile/               # Foto profil, og-preview.png, dan portfolio-qr.svg
│   ├── logos/                 # Logo instansi, organisasi, dan ikon perangkat kerja
│   ├── projects/              # Gambar pratinjau proyek (WebP/AVIF teroptimasi)
│   ├── certificates/          # Folder khusus aset sertifikat
│   └── documents/             # Dokumen CV PDF (CV_Naufal_Giovedi_Ronswid.pdf)
└── docs/
    ├── ARCHITECTURE.md            # Dokumentasi arsitektur modular V3.0.0
    ├── V3_ROADMAP_ARCHITECTURE.md # Rancangan skalabilitas fitur masa depan V3.0.0
    ├── CONTENT_UPDATE_GUIDE.md    # Panduan pembaruan konten dan aset portofolio
    └── CHANGELOG.md               # Catatan perubahan versi
```

## Prinsip Fase 1 (V2.1.0)

1. **Zero Visual Regression**: Tampilan visual, tema warna dark navy & emerald, animasi, dan seluruh fitur interaktif dipertahankan 100% identik dengan V2.0.0.
2. **HTML-First Content**: Seluruh konten utama tetap hadir langsung di `index.html` untuk menjaga SEO, aksesibilitas, dan kecepatan render awal.
3. **Backward-Compatible URLs**: `vercel.json` menyediakan _rewrite_ transparan untuk path `/asset/<file>` lama agar tautan eksternal maupun crawler media sosial tidak mengalami 404.
