# Panduan Pengelolaan Konten Portofolio (`ofaldigital.tech`)

Panduan ini ditulis agar Anda (termasuk pengguna non-developer melalui **Google Antigravity**) dapat memperbarui seluruh isi website portofolio dengan aman tanpa merusak tampilan maupun fungsionalitas.

> [!IMPORTANT]
>
> - Seluruh isi teks dan data terpusat berada di folder `data/`, `locales/`, dan `index.html`.
> - Setelah mengubah file, selalu lakukan **build** (`npm.cmd run build`) sebelum `git commit` dan `git push`.

---

## 1. Memperbarui Informasi Pribadi (`data/profile.json`, `index.html`, `locales/*.json`)

- Buka [profile.json](file:///D:/Website/Portofolio/data/profile.json) untuk mengganti nama, lokasi (`Jakarta, Indonesia`), status, email, nomor WhatsApp, dan tautan LinkedIn/GitHub.
- Agar teks langsung tampil saat Google atau browser membuka halaman, sesuaikan juga bagian `Hero` (`#hero`) dan `Tentang Saya` (`#tentang`) di [index.html](file:///D:/Website/Portofolio/index.html) serta terjemahan `id` / `en` di [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json).

## 2. Menambah Pengalaman Kerja atau Organisasi

1. Tambahkan entri baru ke [experience.json](file:///D:/Website/Portofolio/data/experience.json) dengan `category` (`professional`, `community`, `leadership`, atau `organizational`), nama instansi, jabatan, periode, lokasi, alat kerja (`tools`), dan poin tanggung jawab.
2. Tambahkan kartu timeline baru di dalam bagian `#pengalaman` pada [index.html](file:///D:/Website/Portofolio/index.html) dengan menyalin pola kartu yang ada (`md:odd:justify-end md:even:justify-start`).
3. Tambahkan kunci terjemahan (`exp6_*`) di [id.json](file:///D:/Website/Portofolio/locales/id.json) dan [en.json](file:///D:/Website/Portofolio/locales/en.json).
4. Jika pengalaman baru berstatus `"professional"`, jumlah **Pengalaman Magang** di Hero akan terhitung otomatis dari `data/experience.json`.

## 3. Memperbarui Progres Pemagangan (MKRI)

- Buka bagian `Item 0` (`Mahkamah Konstitusi Republik Indonesia`) pada [index.html](file:///D:/Website/Portofolio/index.html), lalu perbarui `exp0_badge` (periode), `exp0_status`, serta poin `exp0_b1` s.d. `exp0_b4` di [index.html](file:///D:/Website/Portofolio/index.html), [experience.json](file:///D:/Website/Portofolio/data/experience.json), [id.json](file:///D:/Website/Portofolio/locales/id.json), dan [en.json](file:///D:/Website/Portofolio/locales/en.json).
- Jangan pernah mengunggah dokumen internal instansi atau data rahasia lembaga.

## 4. Menambahkan Sertifikat Baru

1. Tambahkan entri baru ke [certificates.json](file:///D:/Website/Portofolio/data/certificates.json) lengkap dengan `issuer`, `title`, `credentialId`, `issueDate`, `relatedCompetencies`, dan `credentialUrl` resmi.
2. Jika ada gambar pratinjau/PDF lokal, simpan di folder `asset/certificates/`.
3. Tambahkan kartu sertifikat pada tab `#tab-panel-certificates` di [index.html](file:///D:/Website/Portofolio/index.html) sesuai kolomnya (_Sertifikasi Profesional_ atau _Sertifikat Pelatihan_).

## 5. Menambahkan Proyek Baru ke Portofolio

1. Simpan gambar pratinjau proyek dalam format **WebP** ringan di `asset/projects/` (disarankan lebar `480px` dan `800px`).
2. Tambahkan atau aktifkan proyek di [projects.json](file:///D:/Website/Portofolio/data/projects.json):
   - Ubah `"status": "completed"` **hanya jika proyek benar-benar sudah selesai** dan siap diuji publik.
   - Biarkan proyek konsep atau simulasi tetap berstatus `"status": "planned"` agar tidak tampil di galeri publik.
   - Isi 10 komponen studi kasus (`overview`, `problem`, `responsibilities`, `tools`, `process`, `workflow`, `outcome`, `lessonsLearned`, `evidenceNote`, `links`) dalam bahasa Indonesia (`id`) dan Inggris (`en`).
3. Kategori filter pada galeri proyek akan muncul otomatis selama ada proyek `completed` yang memakai kategori tersebut.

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
```

Perintah ini akan menghasilkan `css/app.min.css` dan `js/lucide-icons.js` versi terkompresi siap deploy ke Vercel.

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
