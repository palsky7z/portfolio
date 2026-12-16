# Arsitektur Portofolio Ofal (V2.1.0)

Dokumen ini menjelaskan struktur modular hasil refactoring Fase 1 (`v2.1.0`) untuk situs portofolio **Naufal Giovedi Ronswid, S.AP** (`https://ofaldigital.tech/`).

## Struktur Direktori

```text
/
├── index.html                 # Entry point semantik HTML5 (konten utama tersedia di HTML untuk SEO)
├── vercel.json                # Konfigurasi hosting Vercel & rewrite URL aset legacy
├── package.json               # Metadata proyek (v2.1.0) & script validasi/formatting
├── robots.txt                 # Direktif crawler mesin pencari
├── sitemap.xml                # Peta situs resmi
├── css/
│   ├── main.css               # Design token CSS, easing, glow beam, dan styling #bg-canvas
│   ├── animations.css         # Keyframe ripple, gradientFlow, dan cursorBlink
│   └── responsive.css         # Aturan viewport overflow-x dan stylesheet cetak (@media print)
├── js/
│   ├── tailwind-config.js     # Konfigurasi runtime Tailwind CSS (akan dikompilasi di Fase 2)
│   ├── main.js                # Entry point ES module, inisialisasi modul, dan delegasi aksi UI
│   ├── particles.js           # Engine animasi latar belakang partikel emerald 2D Canvas
│   ├── animations.js          # Toast manager, ripple effect, counter observer, typewriter, trace
│   ├── navigation.js          # Menu mobile, smooth scroll, modal, Command Palette, kalkulator
│   ├── portfolio.js           # Manajemen tab portofolio (localStorage) & modal Case Study
│   └── translation.js         # Mesin alih bahasa ID/EN berbasis /locales/*.json
├── data/
│   ├── profile.json           # Data profil utama, kontak, tautan sosial, dan metrik highlight
│   ├── experience.json        # Riwayat pengalaman profesional dan organisasi (ID/EN)
│   ├── education.json         # Data pendidikan formal Universitas Andalas
│   ├── skills.json            # Daftar 12 ekosistem alat produktivitas & digital
│   ├── projects.json          # Data proyek & studi kasus lengkap (ID/EN)
│   ├── certificates.json      # Daftar sertifikat kompetensi dan pelatihan
│   └── achievements.json      # Daftar pencapaian akademik dan kompetisi
├── locales/
│   ├── id.json                # Kamus terjemahan Bahasa Indonesia & frasa typewriter
│   └── en.json                # Kamus terjemahan Bahasa Inggris & frasa typewriter
├── asset/
│   ├── profile/               # Foto profil dan gambar og-preview.png
│   ├── logos/                 # Logo instansi, organisasi, dan ikon perangkat kerja
│   ├── projects/              # Gambar pratinjau proyek (Ronswid Shop & Giovedi Store)
│   ├── certificates/          # Folder khusus aset sertifikat
│   └── documents/             # Dokumen CV PDF (CV_Naufal_Giovedi_Ronswid.pdf)
└── docs/
    ├── ARCHITECTURE.md        # Dokumentasi arsitektur modular V2.1.0
    ├── CONTENT_UPDATE_GUIDE.md# Panduan pembaruan konten dan aset portofolio
    └── CHANGELOG.md           # Catatan perubahan versi
```

## Prinsip Fase 1 (V2.1.0)

1. **Zero Visual Regression**: Tampilan visual, tema warna dark navy & emerald, animasi, dan seluruh fitur interaktif dipertahankan 100% identik dengan V2.0.0.
2. **HTML-First Content**: Seluruh konten utama tetap hadir langsung di `index.html` untuk menjaga SEO, aksesibilitas, dan kecepatan render awal.
3. **Backward-Compatible URLs**: `vercel.json` menyediakan _rewrite_ transparan untuk path `/asset/<file>` lama agar tautan eksternal maupun crawler media sosial tidak mengalami 404.
