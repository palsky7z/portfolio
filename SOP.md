# 🛡️ SOP & STANDAR PENGEMBANGAN SISTEM (STANDARD OPERATING PROCEDURE)

**Project:** Portofolio & Interactive Command Center — Naufal Giovedi Ronswid, S.AP (`ofaldigital.tech`)  
**Status:** 🔴 **MANDATORY & ENFORCED**

---

## ⚡ JAWABAN INTI: SOP APA YANG PALING PENTING?

Dalam seluruh ekosistem pengembangan proyek kita, **SOP PALING PENTING (THE SUPREME RULE)** adalah:

> ### 👑 **1. ZERO-REGRESSION & DESIGN LOCK (INTEGRITAS FITUR & VISUAL TANPA CACAT)**
>
> **"Jangan pernah merusak fitur yang sudah berjalan, dan jangan merusak visual estetika yang sudah baku demi menambahkan fitur baru."**  
> Setiap baris kode baru atau animasi baru harus bersifat **aditif, non-destruktif, dan kompatibel 100%** dengan struktur yang sudah ada. Jika ada refactoring, fungsionalitas lama wajib bekerja persis atau lebih cepat, tanpa error konsol, tanpa visual glitch, dan tanpa layout shifting (CLS 0).

Di bawah aturan tertinggi tersebut, terdapat 4 pilar penopang wajib:

1. **CLEAN CODE & INDENTATION RIGOR (2 Spaces)**:
   - Tidak boleh ada indentation berantakan (campuran tab dan spasi).
   - Penamaan variabel dan fungsi harus deskriptif, self-documenting, dan menganut _Single Responsibility Principle_.
   - Tidak boleh ada dead code, unused console log liar di production, atau duplicate logic.
2. **LINTING & VALIDATION GATE**:
   - Sebelum tugas diselesaikan, seluruh file wajib lolos formatting (Prettier) dan syntax linting tanpa error atau broken tags.
3. **ANTI-SLOP & LUXURY MOTION STANDARD**:
   - Dilarang membuat animasi murahan / norak (_AI slop_).
   - Animasi wajib menerapkan fisika pegas (_spring physics_), kurva cubic-bezier elegan, hardware acceleration (`transform: translate3d`, `will-change`, `opacity`), dan 60 FPS target.
4. **KEAMANAN & ZERO CREDENTIAL LEAK**:
   - Tidak ada token, API key rahasia, atau data sensitif yang di-hardcode ke repositori publik.

---

## 📋 10 ATURAN EMAS PENGEMBANGAN (THE 10 COMMANDMENTS)

### 1. DESIGN LOCK & AESTHETIC INTEGRITY

- Pertahankan identitas visual: Dark luxury theme (`#090d16` / `#0f172a`), neon emerald/teal accents (`#10b981`, `#14b8a6`), font Inter, typography hierarchy yang tajam, dan glassmorphism halus (`backdrop-blur-md`).
- Komponen existing seperti Hero section, Profil, Pengalaman Kerja, Keahlian Teknis, Portofolio Tab (Proyek, Sertifikat, Prestasi), Modal Detail, dan Kontak tidak boleh dirusak atau dihilangkan.

### 2. ARSITEKTUR KODE BERSIH & INDENTASI TERSTANDAR

- Format Indentasi: Tepat 2 spasi (bukan tab).
- Aturan Penamaan:
  - Variabel/Fungsi: `camelCase` (contoh: `initializeMotionEngine`, `activeTabState`).
  - Konstanta: `UPPER_SNAKE_CASE` (contoh: `MAX_TOAST_STACK`, `DEBOUNCE_DELAY_MS`).
  - Class CSS & ID: `kebab-case` (contoh: `portfolio-card`, `btn-command-palette`).
- Modularitas: Pisahkan logika state machine, data model, animasi canvas/DOM, dan rendering UI ke dalam fungsi independen yang rapi.

### 3. PROTOKOL REFACTORING AMAN (ATOMIC STEPS)

- Lakukan refactoring dengan teknik **Safe Extract & Replace**:
  1. Buat cadangan atau pastikan titik aman git.
  2. Ekstrak blok kode besar menjadi modul independen yang bersih.
  3. Lakukan uji coba fungsionalitas secara instan (klik tombol, render modal, switch tab).
  4. Jalankan linting dan format check.

### 4. ANTI-OVERENGINEERING DENGAN PERFORMA MAKSIMAL

- Hindari ketergantungan library berat jika vanilla modern JavaScript + CSS Tailwind sudah mampu mengeksekusinya dengan latensi 0 ms.
- Gunakan debouncing/throttling pada event listener scroll, resize, dan keyup.
- Gunakan `requestAnimationFrame` untuk semua render loop, particle canvas, atau counter animation.

### 5. MOTION & CINEMATIC INTERACTION EXCELLENCE

- Seluruh elemen interaktif memiliki umpan balik mikro (_micro-interactions_): hover glow, active scale push (`scale-95`), transition ease-out 150-300ms.
- Navigasi halus dengan transisi state cerdas (_AnimatePresence_ pattern).

### 6. RESPONSIVE ERGONOMICS (MOBILE-FIRST TO ULTRA-WIDE)

- Tampilan harus sempurna di layar ponsel 360px hingga monitor 4K.
- Touch target minimal 44x44px di mobile.

### 7. ACCESSIBILITY & SEMANTIC DOM

- Gunakan tag semantik HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`).
- Setiap tombol memiliki `aria-label` yang jelas.
- Kontras warna teks memenuhi standar WCAG AA (teks terbaca terang di atas background gelap).

### 8. STATE PERSISTENCE & FAULT TOLERANCE

- Filter aktif, riwayat pencarian fuzzy, atau pengaturan tema disimpan di `localStorage` atau query URL secara anggun (_graceful fallback_ jika storage tidak tersedia).

### 9. PROSEDUR TESTING & QUALITY ASSURANCE (QA)

- Verifikasi sebelum commit:
  - Buka preview browser / inspect console: **0 Error, 0 Warning**.
  - Jalankan script `npm run format:check` / `npm run validate`.
  - Pastikan seluruh link referensi, aset lokal, dan ikon Lucide ter-render dengan sempurna.

### 10. PROTOKOL PRODUCTION & DEPLOYMENT

- Jangan pernah mengubah production endpoint atau merilis versi baru tanpa validasi kelulusan seluruh poin checklist QA di atas.
