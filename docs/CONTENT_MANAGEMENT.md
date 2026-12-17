# Panduan Pengelolaan Konten Portofolio (`ofaldigital.tech`)

Panduan ini ditulis agar Anda (termasuk pengguna non-developer melalui **Google Antigravity**) dapat memperbarui seluruh isi website portofolio dengan aman tanpa merusak tampilan maupun fungsionalitas.

> [!IMPORTANT]
>
> - Sumber kebenaran data utama (_Single Source of Truth_) berada di folder `data/`.
> - Setelah mengubah file di `data/`, jalankan **`npm.cmd run build`** agar bagian pengalaman, keahlian awal, catatan kerja, ringkasan CV (`data/cv-focus.json`), dan kunci terjemahan terkait di `index.html` serta `locales/*.json` tersinkronisasi otomatis.
> - Jalankan **`npm.cmd run validate`** sebelum `git commit` untuk memastikan format, HTML, struktur JSON, paritas terjemahan, tautan internal, aset lokal, dan hasil build bersih.

---

## 1. Memperbarui Informasi Pribadi (`data/profile.json`, `index.html`, `locales/*.json`)

- Buka [profile.json](file:///D:/Website/Portofolio/data/profile.json) untuk mengganti nama, lokasi (`Jakarta, Indonesia`), status, `lastUpdated`, email, nomor WhatsApp, dan tautan LinkedIn/GitHub.
- Untuk teks pengenalan di Hero (`#hero`) dan `Tentang Saya` (`#tentang`), sesuaikan di [index.html](file:///D:/Website/Portofolio/index.html) serta kunci `hero_*` / `about_*` di [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json), lalu jalankan `npm.cmd run build` agar `footer_updated`, lokasi Hero, dan highlight metrik ikut tersinkronisasi dari `data/`.

## 2. Menambah Pengalaman Kerja atau Organisasi

1. Cukup edit [experience.json](file:///D:/Website/Portofolio/data/experience.json) (`category`: `professional`, `community`, `leadership`, atau `organizational`), isi nama instansi, jabatan, tanggal/periode (kosongkan `period` bila tanggal belum terkonfirmasi agar tidak menampilkan data perkiraan), lokasi, alat kerja (`tools`), dan poin `responsibilities`/`achievements`.
2. Jalankan **`npm.cmd run build`**. Skrip `scripts/build-content.mjs` akan otomatis me-render ulang kartu linimasa `#pengalaman` di `index.html`, menyinkronkan kunci `exp*` ke [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json), memperbarui bagian CV Preview, serta memperbarui ringkasan `data/cv-focus.json`.
3. Jumlah **Pengalaman Magang** di Hero akan terhitung otomatis dari jumlah entri `"professional"` di `data/experience.json`.

## 3. Memperbarui Progres Pemagangan (MKRI)

- Cukup perbarui entri `mkri-bmn` di [experience.json](file:///D:/Website/Portofolio/data/experience.json) (periode, lokasi, `tools`, serta poin terkonfirmasi), lalu jalankan **`npm.cmd run build`**.
- **Aturan Kredibilitas & Kerahasiaan**: Gunakan hanya aktivitas yang benar-benar dilaksanakan dan jangan pernah menyimpan atau mengunggah dokumen internal instansi maupun data rahasia lembaga ke repositori.

## 4. Menambahkan Sertifikat Baru

1. Tambahkan entri baru ke [certificates.json](file:///D:/Website/Portofolio/data/certificates.json) lengkap dengan `issuer`, `title`, `credentialId`, `issueDate`, `relatedCompetencies`, dan `credentialUrl` resmi.
2. Jika ada gambar pratinjau/PDF lokal, simpan di folder `asset/certificates/`.
3. Tambahkan kartu sertifikat pada tab `#tab-panel-certificates` di [index.html](file:///D:/Website/Portofolio/index.html) sesuai kolomnya (_Sertifikasi Profesional_ atau _Sertifikat Pelatihan_).

## 5. Menambahkan Proyek Baru ke Portofolio

1. Simpan gambar pratinjau proyek dalam format **WebP** ringan di `asset/projects/` (disarankan lebar `480px` dan `800px`).
2. Draf konsep proyek disimpan terpisah di [planned-projects.json](file:///D:/Website/Portofolio/data/planned-projects.json) (file ini dikecualikan dari deployment produksi melalui `.vercelignore` dan tidak pernah dimuat browser di `projects.json`).
3. Untuk memublikasikan proyek yang **benar-benar sudah selesai**:
   - Pindahkan entri dari [planned-projects.json](file:///D:/Website/Portofolio/data/planned-projects.json) ke array `"projects"` di [projects.json](file:///D:/Website/Portofolio/data/projects.json) dengan `"status": "completed"`.
   - Isi 10 komponen studi kasus (`overview`, `problem`, `responsibilities`, `tools`, `process`, `workflow`, `outcome`, `lessonsLearned`, `evidenceNote`, `links`) dalam bahasa Indonesia (`id`) dan Inggris (`en`).
   - Jalankan `npm.cmd run build && npm.cmd run validate`.
4. Kategori filter pada galeri proyek akan muncul otomatis selama ada proyek `completed` yang memakai kategori tersebut.

> [!WARNING]
> **Catatan Keamanan Repositori Publik GitHub**: Meskipun `data/planned-projects.json` tidak ikut di-deploy ke Vercel dan tidak pernah diambil oleh browser pengunjung, setiap file yang di-commit ke **repositori GitHub publik** tetap dapat dibaca secara publik melalui sumber kode dan riwayat Git. Jangan pernah menyimpan data internal instansi, dokumen rahasia, atau kredensial di file mana pun yang terlacak Git.

## 6. Memperbarui Data Pendidikan

- Perbarui [education.json](file:///D:/Website/Portofolio/data/education.json), bagian `#pendidikan` di [index.html](file:///D:/Website/Portofolio/index.html), dan kunci `edu_*` di [id.json](file:///D:/Website/Portofolio/locales/id.json) serta [en.json](file:///D:/Website/Portofolio/locales/en.json).
- Pastikan IPK (`3.78/4.00`) selalu ditulis langsung tanpa animasi hitung dari nol.

## 7. Mengganti File CV (PDF)

1. Simpan file PDF terbaru dengan nama **sama persis**: `CV_Naufal_Giovedi_Ronswid.pdf` di folder `asset/documents/`.
2. Dengan menimpa file tersebut, seluruh tombol **"Unduh CV PDF"** dan tautan `/asset/CV_Naufal_Giovedi_Ronswid.pdf` akan langsung mengunduh CV terbaru.

## 8. Memperbarui Terjemahan (Indonesia & Inggris)

- Edit kunci teks pada [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json).
- Pastikan setiap kunci (`key`) ada di kedua file agar tombol switch **ID ⇄ EN** konsisten.

## 9. Mengganti Foto Profil

1. Siapkan foto baru dan simpan sebagai `foto_ofal-sm.webp` (`400×400 px`) dan `foto_ofal.webp` (`640×640 px`) di folder `asset/profile/`.
2. Pastikan ukurannya ringan (di bawah `80 KB`) supaya tetap cepat di ponsel.

## 10. Memperbarui Pencapaian / Penghargaan

- Edit [achievements.json](file:///D:/Website/Portofolio/data/achievements.json), kartu di dalam `#tab-panel-achievements` pada [index.html](file:///D:/Website/Portofolio/index.html), dan kunci `ach1_*` / `ach2_*` di [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json).

## 11. Melihat Pratinjau Perubahan Secara Lokal (Preview)

Jalankan server HTTP statis lokal dari folder `D:\Website\Portofolio` (karena JavaScript ES Modules tidak berjalan jika dibuka langsung lewat `file://`):

```powershell
cd D:\Website\Portofolio
npx.cmd serve . -l 4173
```

Lalu buka `http://localhost:4173` di browser atau minta agen di Google Antigravity membukanya untuk dicek.

## 12. Mem-build Website Produksi

Setiap kali menambah kelas Tailwind CSS baru di HTML/JS atau ikon Lucide baru di `src/icons.js`, jalankan:

```powershell
cd D:\Website\Portofolio
npm.cmd run build
npm.cmd run validate
```

Perintah `build` akan menyinkronkan HTML & kamus dari `/data/*.json` serta menghasilkan `css/app.min.css` dan `js/lucide-icons.js` siap deploy ke Vercel; perintah `validate` menjalankan seluruh pemeriksaan format, HTML, JSON, terjemahan, aset lokal, tautan internal, dan verifikasi klaim.

## 13. Mengembalikan Versi Sebelumnya (Rollback)

Repositori memiliki penanda (_checkpoint tag_) di setiap rilis (`v2.0.0-checkpoint` s.d. `v3.0.2-checkpoint` dan `v3.1.0`). Untuk melihat daftar tag dan mengembalikan ke versi sebelumnya dengan aman:

```powershell
cd D:\Website\Portofolio
git tag -l
git checkout -b pemulihan v3.0.2-checkpoint
```

Atau cukup beri tahu agen di Google Antigravity: _"Rollback portofolio ke tag v3.0.2-checkpoint"_ agar perubahan dicek aman sebelum dipush ke GitHub.

---

### Pembaruan Tanggal "Last Updated"

Setiap kali ada pembaruan konten nyata, perbarui tanggal pada:

- `lastUpdated` di [profile.json](file:///D:/Website/Portofolio/data/profile.json)
- `footer_updated` di [index.html](file:///D:/Website/Portofolio/index.html), [id.json](file:///D:/Website/Portofolio/locales/id.json), dan [en.json](file:///D:/Website/Portofolio/locales/en.json)
- `<lastmod>` di [sitemap.xml](file:///D:/Website/Portofolio/sitemap.xml)
