# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus MVP: Stres dan Burnout Akademik Mahasiswa
- **Teknologi Fase 1:** Vite + HTML5/CSS3/Vanilla JavaScript ES Modules (tanpa framework berat)
- **Status Dokumentasi:** `RENCANA.md` v1.0 (disetujui pengguna, dipertahankan tanpa perubahan) | `STATUS.md` (diperbarui pasca Fitur #2)

## Keputusan Resmi Fase 1 (DIKUNCI)
- Asesmen: Refleksi Mandiri Edukatif + disclaimer non-diagnosis | Deployment: Netlify | Sitasi: APA 7
- MVP tepat 4 fitur: (1) Beranda & Disclaimer Etis, (2) Refleksi Mandiri + Skor Otomatis, (3) Kartu Psikoedukasi & Strategi Coping, (4) Rujukan APA 7 & Kotak Layanan Bantuan (**PERLU DIVERIFIKASI**)

## Lingkungan & Struktur Aktual (diperbarui 10 Des 2026)
- **Lingkungan:** Node.js v26.15.0 | npm 11.21.3 | Vite `8.4.2` | `.gitignore` aktif (tanpa penambahan dependensi)
- **Struktur aktif `src/`:** `main.js`, `components/HomeView.js`, `components/ReflectionView.js`, `data/reflectionItems.js`, `logic/scoring.js`, `logic/scoring.test.js`, `styles/main.css`
- **Pembersihan placeholder:** `src/data/.gitkeep` dan `src/logic/.gitkeep` telah dihapus setelah folder terisi file implementasi

## Skema Refleksi Mandiri Edukatif (Fitur #2 — Non-Klinis)
- **Butir & Dimensi:** 9 pernyataan dalam 3 dimensi (masing-masing 3 butir, acuan dua minggu terakhir): **Beban Akademik** (`academic-1`–`3`), **Kelelahan Energi/Emosi** (`energy-1`–`3`), **Fokus & Motivasi Belajar** (`focus-1`–`3`)
- **Skala Jawaban:** 4 pilihan bernilai `0` (Tidak Pernah), `1` (Sesekali), `2` (Cukup Sering), `3` (Hampir Setiap Hari); tanpa reverse-scoring dan tanpa default terpilih
- **Rentang Skor & Zona Edukatif:** Skor total `0–27` dan sub-skor tiap dimensi `0–9`; zona berdasarkan skor total: `0–9` **Beban Terkendali**, `10–18` **Perlu Perhatian & Jeda**, `19–27` **Beban Akademik Tinggi** (kategori edukatif aplikasi, bukan cut-off klinis/norma/diagnosis)
- **Penyimpanan Data:** Hanya di memori selama sesi halaman berjalan (tanpa database, `localStorage`, `sessionStorage`, atau pengiriman jaringan)

## Status Pengujian, Build, Verifikasi Browser, dan Git/Deployment
- **Pengujian logika (`node --test src/logic/scoring.test.js`):** **Lulus (20/20)** — mencakup 3 skenario skor (9, 18, 21), 6 batas zona (`0, 9, 10, 18, 19, 27`), 8 kondisi validasi input tidak lengkap/tidak valid, dan sifat pure/immutable
- **Build produksi (`npm run build`):** **Berhasil** pada percobaan ke-1 (`vite v8.4.2`, 9 modul ditransformasi, 520 ms, keluaran `dist/`)
- **Verifikasi browser (`http://127.0.0.1:5173/`):** **Berhasil** pada server aktif (`1280×800`, `375×667`, `320×640`) — alur Beranda ↔ Refleksi Mandiri, progres langsung, validasi & fokus butir kosong, ringkasan skor (`21/27`, `7/7/7`, Beban Akademik Tinggi), memori sesi, tombol "Ulangi Refleksi", 0 error konsol/halaman, dan 0 overflow horizontal; catatan: inspeksi langsung `localStorage`/`scrollWidth` via JS eval tidak tersedia di alat browser sehingga diverifikasi lewat bounding box, gulir horizontal, dan reload halaman
- **Git & Deployment:** Cabang `main` memiliki 2 commit terverifikasi (`9ce3cfc` inisialisasi, `949db44` Fitur #1); Fitur #2 siap dikunci sebagai checkpoint commit ketiga (`feat: implementasi fitur 2 refleksi mandiri dan skor otomatis`) | Remote GitHub & Netlify: Belum dimulai | Database/Dashboard: Fase 2

## Status Implementasi Fitur MVP
- **Fitur #1 — Beranda & Disclaimer Etis:** **Selesai** (commit kedua `949db44`; dipertahankan utuh dengan penyesuaian minor deskripsi CTA dan `tabindex="-1"` judul untuk navigasi Fitur #2)
- **Fitur #2 — Modul Refleksi Mandiri & Skor Otomatis:** **Selesai** (siap dikunci pada commit ketiga; `reflectionItems.js`, `scoring.js`, `scoring.test.js`, `ReflectionView.js`, integrasi `main.js` & `main.css`)
- **Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor:** **Belum dikerjakan**
- **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan:** **Belum dikerjakan** (status kontak tetap `PERLU DIVERIFIKASI`)

## Catatan `RENCANA.md` (Dokumen Dipertahankan Utuh)
- `RENCANA.md` tidak diubah; penamaan file implementasi mengikuti arsitektur modular aktual (`HomeView.js`, `ReflectionView.js`, `reflectionItems.js`, `scoring.js`)
- **Catatan terbuka pra-implementasi berikutnya:** Aturan pemetaan kartu psikoedukasi/coping (Fitur #3), rujukan ilmiah APA 7, dan verifikasi resmi Kotak Layanan Bantuan (Fitur #4) belum ditetapkan

## Langkah Berikutnya
- Setelah checkpoint commit ketiga Fitur #2 tercatat di `main`, tahap berikutnya adalah perancangan konten & aturan pemetaan **Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor** berbasis sumber APA 7 terverifikasi.
