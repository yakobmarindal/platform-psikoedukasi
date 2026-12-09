# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus MVP: Stres dan Burnout Akademik Mahasiswa
- **Teknologi Fase 1:** Vite + HTML5/CSS3/Vanilla JavaScript ES Modules (tanpa framework berat)
- **Status Dokumentasi:** `RENCANA.md` v1.0 (disetujui pengguna, dipertahankan tanpa perubahan) | `STATUS.md` (diperbarui pasca Fitur #1)

## Keputusan Resmi Fase 1 (DIKUNCI)
- Asesmen: Refleksi Mandiri Edukatif + disclaimer non-diagnosis | Deployment: Netlify | Sitasi: APA 7
- MVP tepat 4 fitur: (1) Beranda & Disclaimer Etis, (2) Refleksi Mandiri + Skor Otomatis, (3) Kartu Psikoedukasi & Strategi Coping, (4) Rujukan APA 7 & Kotak Layanan Bantuan (**PERLU DIVERIFIKASI**)

## Lingkungan & Struktur Aktual (diperbarui 10 Des 2026)
- **Lingkungan:** Node.js v26.15.0 | npm 11.21.3 | Git 2.56.1.windows.2 | Vite `8.4.2`
- **Struktur aktif `src/`:** `main.js`, `components/HomeView.js`, `styles/main.css`, `data/.gitkeep`, `logic/.gitkeep`
- **Pembersihan starter Vite:** `src/counter.js`, `src/style.css`, `src/assets/{hero.png,vite.svg,javascript.svg}`, `public/{favicon.svg,icons.svg}`, `src/components/.gitkeep`, dan `src/styles/.gitkeep` dihapus; folder kosong `public/` dan `src/assets/` telah dihapus
- **`.gitignore`:** Tersedia (mengabaikan `node_modules/`, `dist/`, `.env*`, log, file OS & editor)

## Status Git, Build, Verifikasi Browser, dan Deployment
- **Git lokal:** Cabang `main` memiliki 1 initial commit (`chore: inisialisasi kerangka proyek Vite dan dokumentasi awal`); Fitur #1 siap dikunci pada checkpoint commit kedua (`feat: implementasi fitur 1 beranda dan disclaimer etis`)
- **Remote & Deployment:** Belum ada remote GitHub | Netlify: Belum dimulai | Database/Dashboard: Fase 2
- **Build produksi (`npm run build`):** Berhasil pascapembersihan (`vite v8.4.2`, 6 modul ditransformasi, selesai 537 ms, keluaran di `dist/`)
- **Verifikasi browser (`http://127.0.0.1:5173/`):** Berhasil pada desktop `1280×800` dan ponsel `320×640` — Beranda & Disclaimer Etis tampil penuh, tombol "Mulai Refleksi Mandiri" memunculkan pesan status (`role="status"`, `aria-live="polite"`), 0 error konsol/jaringan, 0 horizontal overflow

## Status Implementasi Fitur MVP
- **Fitur #1 — Beranda & Disclaimer Etis:** **Selesai** (antarmuka modular `academic-calm`, `lang="id"`, responsif 320 px, tanpa klaim diagnosis/psikometrik)
- **Fitur #2 — Modul Refleksi Mandiri & Skor Otomatis:** **Belum dikerjakan**
- **Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor:** **Belum dikerjakan**
- **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan:** **Belum dikerjakan** (status kontak tetap `PERLU DIVERIFIKASI`)

## Catatan `RENCANA.md` (Dokumen Dipertahankan Utuh)
- `RENCANA.md` tidak diubah; label `← rencana` pada Bagian H dan status awal pada Bagian F/J tetap dipertahankan sesuai keputusan.
- Penamaan komponen Beranda memakai `src/components/HomeView.js` sesuai instruksi implementasi Fitur #1 (pada rancangan konseptual Bagian H tertulis `HomeSection.js`).
- **Catatan terbuka pra-implementasi:** Rubrik skor & pemetaan kartu (non-klinis), rujukan APA 7, dan verifikasi Kotak Layanan Bantuan belum ditetapkan.

## Langkah Berikutnya
- Setelah checkpoint commit kedua Fitur #1 tersimpan di `main`, tahap berikutnya adalah perancangan rubrik refleksi mandiri non-klinis sebelum memulai Fitur #2.
