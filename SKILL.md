# Drose AI Skills for VS Code

> Integrasi 25 Skill Modules dari [drose.site](https://drose.site) ke VS Code via ekstensi Cline / Roo Code (OpenAI-Compatible).

## Konfigurasi Gateway

| Pengaturan      | Nilai                       |
| --------------- | --------------------------- |
| Provider        | OpenAI-Compatible           |
| Base URL        | `https://drose.site/v1`     |
| API Key         | `sk-drose-YOUR_API_KEY`     |
| Model Utama     | `claude-sonnet-5`           |
| Endpoint Chat   | `POST /v1/chat/completions` |
| Endpoint Models | `GET /v1/models`            |

## Cara Pasang di VS Code

1. Install ekstensi **Cline** atau **Roo Code** dari Marketplace.
2. Buka Settings ekstensi → pilih provider **OpenAI Compatible**.
3. Isi Base URL: `https://drose.site/v1`
4. Isi API Key: `sk-drose-...` (dari Console Drose).
5. Pilih model: `claude-sonnet-5` (atau model lain dari 28 model aktif).
6. Salin daftar skill di bawah ke file `.clinerules` / `SKILL.md` di root workspace.

## Daftar 25 Skill Modules

> ⚠️ Sesuaikan nama & deskripsi dengan dokumentasi resmi "Skills & 25 Modules" di drose.site.

1. **deep-reasoning** — Penalaran berlapis (chain-of-thought) untuk masalah kompleks.
2. **autonomous-coding** — Menulis, menguji, dan memperbaiki kode secara mandiri.
3. **web-scraping** — Ekstraksi data dari halaman web.
4. **web-search** — Pencarian informasi real-time di internet.
5. **file-manager** — Baca, tulis, dan reorganisasi file proyek.
6. **terminal-runner** — Eksekusi perintah shell/CLI dengan aman.
7. **code-review** — Review kode otomatis dengan saran perbaikan.
8. **refactoring** — Restrukturisasi kode tanpa mengubah perilaku.
9. **debugging** — Deteksi dan perbaikan bug dari stack trace/log.
10. **test-generator** — Membuat unit test dan integration test.
11. **doc-writer** — Generate dokumentasi teknis (README, JSDoc, docstring).
12. **api-integration** — Membangun dan menguji integrasi REST/GraphQL.
13. **database-assistant** — Query SQL/NoSQL dan desain skema.
14. **git-ops** — Operasi git: commit, branch, merge, resolve conflict.
15. **docker-devops** — Dockerfile, docker-compose, dan pipeline CI/CD.
16. **ui-ux-generator** — Generate komponen UI (React/Vue/Tailwind).
17. **rag-pipeline** — Retrieval-Augmented Generation untuk dokumen.
18. **pdf-extractor** — Ekstraksi teks/tabel dari PDF.
19. **image-analysis** — Analisis dan deskripsi gambar (multimodal).
20. **data-analysis** — Analisis dataset (CSV/JSON) dan visualisasi.
21. **prompt-engineer** — Optimasi system/user prompt.
22. **agent-workflow** — Orkestrasi multi-agent dan task planner.
23. **security-audit** — Pemindaian celah keamanan pada kode.
24. **translator** — Terjemahan teknis multi-bahasa.
25. **performance-tuner** — Profiling dan optimasi performa aplikasi.

## Contoh System Prompt

```text
You are an elite coding assistant running in VS Code via Drose AI Gateway.
Gunakan skill modules di atas secara selektif sesuai konteks tugas.
Selalu konfirmasi sebelum menjalankan perintah terminal yang destruktif.
```

## Tips

- Model direkomendasikan untuk ngoding: `claude-sonnet-5`, `gpt-5.3-codex`, `qwen3-coder-flash`.
- Cek saldo & status model di Console: https://drose.site
- Kurs flat Rp 2.500/USD — hemat hingga 84% dibanding kurs bank.
