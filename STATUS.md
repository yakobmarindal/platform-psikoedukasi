# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus: Stres dan Burnout Akademik Mahasiswa
- **Teknologi:** Vite `8.4.2` + HTML5/CSS3/Vanilla JS ES Modules + Node.js built-in test runner (tanpa dependensi baru)
- **Baseline:** Branch `main` (commit #11 `eef6029` → menuju Commit #12) | Fitur #1–#6, audit pra-rilis & lisensi MIT selesai | `RENCANA.md` tidak diubah
- **Status Publikasi:** **LIVE / PUBLISHED** — Situs Live: `https://platform-psikoedukasi.netlify.app` | GitHub: `https://github.com/yakobmarindal/platform-psikoedukasi`

## Keputusan Terkunci (Fase 1)
- **Asesmen:** Opsi 2 — Refleksi Mandiri Edukatif Non-Diagnosis (9 butir bukan alat diagnosis/psikometri tervalidasi)
- **Data Kanonis:** `src/data/references.js` (6 referensi APA 7, 5 DOI, 5 layanan bantuan, catatan konseling kampus)
- **Privasi Sisi Klien:** State *in-memory* sesi; tanpa storage browser, cookie aplikasi, analitik, atau pengiriman data server

## Status Audit Pra-Rilis Global (10 Des 2026) — Selesai Terverifikasi (Commit #9 `5915335`)
- **Keamanan & XSS:** Audit 14 sink `innerHTML` (`src/main.js`) & 8 komponen (`src/components/`); 0 celah XSS runtime; escaping & validasi URL `http:`/`https:` pada 6 komponen
- **Privasi & Pelacakan:** Audit `src/`, `index.html`, `dist/`: 0 `localStorage`, 0 `sessionStorage`, 0 `document.cookie`, 0 `XMLHttpRequest`, 0 tracker/font eksternal; audio default mati (`enabled = false`)
- **Integritas APA 7, Layanan & Tautan:** 6 referensi APA 7 utuh; 5 DOI aktif; 5 layanan bantuan (3 ID + 2 global) & catatan konseling kampus utuh; seluruh tautan eksternal memakai `target="_blank" rel="noopener noreferrer"`
- **Perbaikan SVG Cetak A4 & Metadata:** `DimensionChart.js` (`viewBox="0 0 380 256"`) & `@media print` `main.css`; metadata global `index.html` (`theme-color`, `og:*`, `twitter:card`) lengkap tanpa duplikasi
- **Lokalisasi & Dokumentasi:** Paritas penuh `id.js`/`en.js` terjaga; `README.md` publik dibuat

## Riwayat Checkpoint #10 & #11 (Selesai)
- **Checkpoint #10 (`14ec34e`):** Berkas `LICENSE` MIT penuh (`Copyright (c) 2026 Yakob Yenbiser Marindal`), `"license": "MIT"` pada `package.json`, dan pembaruan `README.md` (lisensi MIT & repositori GitHub resmi).
- **Checkpoint #11 (`eef6029`):** Publikasi live Netlify diverifikasi pengguna (PDF A4 2 halaman); `index.html` memuat tepat 1 `canonical` & 1 `og:url` ke `https://platform-psikoedukasi.netlify.app/`; `README.md` & `audit.test.js` diperbarui.

## Identitas Kreator & Atribusi Footer Dwibahasa (Checkpoint #12)
- **Creator Signature (`SiteChrome.js`, `main.css`):** Monogram inline SVG `YM` (24×24 px, `aria-hidden="true"`, `focusable="false"`, variabel tema proyek), atribusi dwibahasa ID/EN (`id.js`/`en.js`), `© 2026 · MIT License` (terverifikasi dari `LICENSE`), dan tautan pasif `<a id="creator-github-link" href="https://github.com/yakobmarindal" target="_blank" rel="noopener noreferrer">`.
- **Metadata & Cetak A4:** `<meta name="author" content="Yakob Yenbiser Marindal" />` ditambahkan tepat 1 kali di `index.html`; `.creator-signature` disembunyikan pada `@media print` di `src/styles/main.css` tanpa mengubah konfigurasi halaman A4.
- **Pengujian & Zero-Tracking:** Assertion footer terarah pada `references.test.js` & `i18n.test.js` (11 tautan `<main>` + 1 tautan GitHub pasif `<footer>` = 12); uji regresi ditambahkan pada `audit.test.js` & `usp.test.js`.
- **Unit Test (`node --test`):** Lulus **99/99** (`exit code 0`, 30 suites, 0 gagal, 0 dilewati).
- **Build Produksi (`npm run build`):** Berhasil (`exit code 0`, **24 modul**, 0 error, 0 warning); `dist/` siap.
- **Verifikasi Browser & PDF A4:** Chrome Headless pada `dist/` (0 request eksternal, 0 console/page error, 0 overflow di `320px`–`1280px` ID/EN); cetak PDF A4 tepat **2 halaman** portrait pada 4 skenario (`ID 0/3`, `ID 3/3`, `EN 0/3`, `EN 3/3`).
- **Git Commit #12:** Dibuat lokal di `main` dengan pesan `feat: tambahkan identitas kreator monogram YM dan atribusi footer dwibahasa`.

## Keterbatasan Tersisa
- Audit privasi mencakup kode aplikasi sisi klien; log akses server/hosting, cache peramban, dan jaringan pengguna berada di luar cakupan audit kode.

## Tahap Berikutnya
- **Push manual commit #12** ke `origin/main` oleh pengguna melalui PowerShell.
