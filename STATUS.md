# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus MVP: Stres dan Burnout Akademik Mahasiswa
- **Teknologi Fase 1:** Vite + HTML5/CSS3/Vanilla JavaScript ES Modules (tanpa dependensi baru/framework berat)
- **Status Dokumentasi:** `RENCANA.md` v1.0 (dipertahankan utuh, belum diubah) | `STATUS.md` (finalisasi pra-commit Fitur #3)

## Keputusan Resmi Fase 1 (DIKUNCI)
- Asesmen: Refleksi Mandiri Edukatif non-diagnosis | Deployment: Netlify | Sitasi: APA 7
- MVP tepat 4 fitur: (1) Beranda & Disclaimer Etis, (2) Refleksi Mandiri + Skor Otomatis, (3) Kartu Psikoedukasi & Strategi Coping, (4) Rujukan APA 7 & Kotak Layanan Bantuan (**PERLU DIVERIFIKASI**)
- Penyimpanan data: In-memory sesi browser saja (tanpa `localStorage`, `sessionStorage`, database, atau pengiriman jaringan)

## Lingkungan & Struktur Aktual `src/` (10 Des 2026)
- **Lingkungan:** Node.js v26.15.0 | npm 11.21.3 | Vite `8.4.2` | `.gitignore` aktif (`node_modules/`, `dist/`)
- **Struktur `src/`:** `main.js`, `components/HomeView.js`, `components/ReflectionView.js`, `components/PsychoeducationSection.js`, `data/reflectionItems.js`, `data/psychoeducationCards.js`, `logic/scoring.js`, `logic/scoring.test.js`, `logic/recommendation.js`, `logic/recommendation.test.js`, `styles/main.css`

## Ringkasan Skema Fitur #2 & Implementasi Fitur #3 (Non-Klinis)
- **Kontrak Skor F2 (utuh):** 9 butir (3 dimensi: `academic`, `energy`, `focus`, 0–9), skala 0–3, total 0–27; zona edukatif: `0–9` **Beban Terkendali**, `10–18` **Perlu Perhatian & Jeda**, `19–27` **Beban Akademik Tinggi**
- **Data Psikoedukasi (`psychoeducationCards.js`):** 3 kartu zona utama (`controlled`, `attention`, `high-load`, masing-masing 3 strategi & langkah praktis) + 3 paket strategi dimensi (`academic`, `energy`, `focus`, masing-masing 3 strategi), non-klinis tanpa diagnosis/terapi/sitasi fiktif
- **Logika Rekomendasi (`recommendation.js`):** Fungsi murni deterministik `getPsychoeducationRecommendation(scoringResult)` berbasis `calculateReflectionScore()`; menangani 1 dimensi dominan, skor seri 2/3 dimensi (urutan kanonis `academic` -> `energy` -> `focus`), semua sub-skor `0/0/0` (pesan netral tanpa dimensi dominan), serta validasi ketat input tidak lengkap/tidak valid
- **Antarmuka (`PsychoeducationSection.js`):** Tampil di bawah Ringkasan Skor pada `ReflectionView`, mendukung peninjauan **Bahan Bacaan Zona Lain** via state terpisah (`previewZoneId`) tanpa mengubah skor/zona asli, reset bersih "Ulangi Refleksi", dan catatan halus Fitur #4

## Bukti Pengujian Tahap Implementasi Fitur #3 (Tidak Diulang saat Finalisasi)
- **Unit test (`node --test`):** Lulus **49/49** (0 gagal, 12 suite — `scoring.test.js` 20/20 dan `recommendation.test.js` 29/29)
- **Build produksi (`npm run build`):** Berhasil (`vite v8.4.2`, 12 modul ditransformasi, 1,44 s, keluaran `dist/`)
- **Verifikasi browser (`http://127.0.0.1:5173/`):** Berhasil pada server aktif — 3 zona (`9`, `18`, `21`), dominan tunggal (`7/3/2`), semua nol (`0/0/0`), seri 3 dimensi, Bahan Bacaan Zona Lain tanpa mengubah skor asli, "Ulangi Refleksi", responsivitas `320×640` & `1280×800`, 0 error konsol/jaringan (catatan: seri 2 dimensi teruji pada unit test)

## Status Fitur MVP & Checkpoint Git (`main`)
- **Fitur #1 — Beranda & Disclaimer Etis:** **Selesai** — checkpoint Git kedua (`949db44`)
- **Fitur #2 — Modul Refleksi Mandiri & Skor Otomatis:** **Selesai** — checkpoint Git ketiga (`9072a96`)
- **Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor:** **Selesai** — siap dikunci sebagai checkpoint Git keempat (`feat: implementasi fitur 3 kartu psikoedukasi dan strategi coping`)
- **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan:** **Belum dikerjakan** (kontak tetap `PERLU DIVERIFIKASI`)
- **Remote & Deployment:** Remote GitHub & Netlify belum dimulai; Database/Dashboard ditunda ke Fase 2

## Langkah Berikutnya (Sebelum Implementasi Fitur #4)
- Perbarui `RENCANA.md` dalam tahap terpisah sebelum mengerjakan Fitur #4 untuk menambahkan: (1) **standar penggunaan sitasi ilmiah yang terverifikasi**, dan (2) **rencana pengembangan fitur dwibahasa Indonesia dan Inggris (ID/EN)**.
- Setelah pembaruan `RENCANA.md` selesai, lanjutkan ke implementasi **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan** (fitur dwibahasa belum dimulai pada tahap ini).
