# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus: Stres dan Burnout Akademik Mahasiswa
- **Teknologi Fase 1:** Vite `8.4.2` + HTML5/CSS3/Vanilla JavaScript ES Modules (tanpa framework berat/pustaka i18n)
- **Dokumentasi:** `RENCANA.md` **v1.1** (diperbarui 10 Des 2026 dengan 3 penyelarasan resmi) | `STATUS.md` (diselaraskan)

## Keputusan Resmi Fase 1 (DIKUNCI & Diselaraskan v1.1)
- **Asesmen:** **Opsi 2 — Refleksi Mandiri Edukatif, Non-Diagnosis** (9 butir Fitur #2 bukan alat diagnosis/psikometri; terpisah secara etis dari sitasi ilmiah Fitur #3) | **Deployment:** Netlify
- **Standar Ilmiah (APA 7):** Sitasi inline & daftar pustaka APA 7 untuk Fitur #3 dan #4 wajib lulus protokol verifikasi 9 langkah & DOI resmi (`https://doi.org/[DOI-ASLI]`, atau URL resmi tanpa DOI palsu); seluruh referensi spesifik berstatus **`PERLU DIVERIFIKASI`**
- **Ruang Lingkup & Urutan Fase 1:** 4 fitur inti MVP (Fitur #1–#4, dengan Fitur #4 mencakup layanan resmi Indonesia & direktori global terverifikasi) + **Fitur #5 — Sistem Dwibahasa ID/EN** setelah Fitur #4 dan sebelum deployment Netlify
- **Privasi & State:** In-memory sesi browser saja (tanpa `localStorage`, `sessionStorage`, database, atau pengiriman server — termasuk saat pengalih bahasa Fitur #5 aktif)

## Lingkungan & Struktur Aktual (10 Des 2026)
- **Root & Lingkungan:** Node.js v26.15.0 | npm 11.21.3 | Vite `8.4.2` | `index.html` (`lang="id"`), `package.json`, `package-lock.json`, `.gitignore` (`node_modules/`, `dist/`)
- **Struktur Aktual `src/`:** `main.js`, `components/HomeView.js`, `components/ReflectionView.js`, `components/PsychoeducationSection.js`, `data/reflectionItems.js`, `data/psychoeducationCards.js`, `logic/scoring.js`, `logic/scoring.test.js`, `logic/recommendation.js`, `logic/recommendation.test.js`, `styles/main.css`
- **Rencana Belum Dibuat:** Modul Fitur #4 (`ReferenceHelpSection.js`, `referencesData.js`) dan folder Fitur #5 (`src/i18n/id.js`, `src/i18n/en.js`)

## Ringkasan Implementasi Fitur #2–#3 & Bukti Uji Terakhir
- **Fitur #2 (Kontrak Skor Utuh):** 9 butir (3 dimensi: `academic`, `energy`, `focus`, 0–9), skala 0–3, total 0–27; zona edukatif: `0–9` **Beban Terkendali**, `10–18` **Perlu Perhatian & Jeda**, `19–27` **Beban Akademik Tinggi**
- **Fitur #3 (`psychoeducationCards.js`, `recommendation.js`, `PsychoeducationSection.js`):** 3 kartu zona + 3 paket strategi dimensi, rekomendasi deterministik (dominan tunggal, seri 2/3 urutan `academic` -> `energy` -> `focus`, semua nol `0/0/0`), Bahan Bacaan Zona Lain (`previewZoneId`), non-klinis tanpa sitasi fiktif
- **Bukti Pengujian Checkpoint Fitur #3:** Unit test `node --test` lulus **49/49** (`scoring.test.js` 20/20, `recommendation.test.js` 29/29); build `npm run build` lulus (`dist/`, 12 modul); uji browser (`320×640` & `1280×800`) 0 error konsol/jaringan

## Status Roadmap Fase 1 & Checkpoint Git (`main`)
- **Repository Lokal (`main`):** Dilaporkan memiliki **4 commit** dalam kondisi bersih pasca-checkpoint Fitur #3:
  - Commit 1: Inisialisasi proyek & fondasi Vite (**Selesai**)
  - Commit 2 (`949db44`): **Fitur #1 — Beranda & Disclaimer Etis** (**Selesai**)
  - Commit 3 (`9072a96`): **Fitur #2 — Modul Refleksi Mandiri & Skor Otomatis** (**Selesai**)
  - Commit 4 (`2d1443f`): **Fitur #3 — Kartu Psikoedukasi & Strategi Coping** (**Selesai**; penguatan sitasi APA 7 menunggu verifikasi)
- **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan:** **Belum dikerjakan** (daftar pustaka & rincian layanan resmi Indonesia + direktori global tetap **`PERLU DIVERIFIKASI`**)
- **Fitur #5 — Sistem Dwibahasa ID/EN:** **Belum dikerjakan** (direncanakan setelah Fitur #4 & sebelum Netlify; tombol `ID | EN`, sinkronisasi `lang`, `src/i18n/id.js`–`en.js`, preservasi state in-memory)
- **GitHub & Deployment Netlify:** **Belum dikerjakan** (Database & Dashboard tetap ditunda ke Fase 2)

## Langkah Berikutnya
1. Lakukan **verifikasi literatur akademik APA 7** (protokol 9 langkah & DOI resmi) untuk Fitur #3 dan #4 serta **verifikasi layanan bantuan resmi Indonesia & direktori global** (protokol 10 poin) sebelum menulis kode Fitur #4.
2. Setelah seluruh sumber dan layanan terverifikasi, implementasikan **Fitur #4** (sekaligus integrasi sitasi inline APA 7 pada Fitur #3).
3. Setelah Fitur #4 selesai dan diverifikasi, implementasikan **Fitur #5 — Sistem Dwibahasa ID/EN**, lalu lakukan pengujian akhir, publikasi GitHub, dan deployment **Netlify**.
