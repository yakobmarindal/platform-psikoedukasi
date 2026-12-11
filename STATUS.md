# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus: Stres dan Burnout Akademik Mahasiswa
- **Teknologi:** Vite `8.4.2` + HTML5/CSS3/Vanilla JS ES Modules + Node.js built-in test runner (tanpa dependensi baru)
- **Baseline:** Branch `main` (commit #12 `532fc17` → menuju Commit #13) | Fitur #1–#6, audit pra-rilis, lisensi MIT, & Creator Signature selesai | `RENCANA.md` tidak diubah
- **Status Publikasi:** **LIVE / PUBLISHED** — Situs Live: `https://platform-psikoedukasi.netlify.app` | GitHub: `https://github.com/yakobmarindal/platform-psikoedukasi`

## Keputusan Terkunci (Fase 1)
- **Asesmen:** Opsi 2 — Refleksi Mandiri Edukatif Non-Diagnosis (9 butir bukan alat diagnosis/psikometri tervalidasi)
- **Data Kanonis:** `src/data/references.js` (6 referensi APA 7, 5 DOI, 5 layanan bantuan, catatan konseling kampus)
- **Privasi Sisi Klien:** State *in-memory* sesi; tanpa storage browser, cookie aplikasi, analitik, atau pengiriman data server

## Riwayat Checkpoint #9–#12 (Selesai Terverifikasi)
- **Checkpoint #9 (`5915335`, 10 Des 2026):** Audit pra-rilis global (XSS/escaping 6 komponen, privasi 0 storage/tracker, 6 APA 7 + 5 layanan utuh, perbaikan SVG cetak A4 `viewBox="0 0 380 256"`, metadata `index.html`, paritas `id.js`/`en.js`, `README.md`).
- **Checkpoint #10 (`14ec34e`):** Berkas `LICENSE` MIT penuh (`Copyright (c) 2026 Yakob Yenbiser Marindal`), `"license": "MIT"` pada `package.json`, dan pembaruan `README.md`.
- **Checkpoint #11 (`eef6029`):** Publikasi live Netlify diverifikasi (PDF A4 2 halaman); `index.html` memuat 1 `canonical` & 1 `og:url` ke `https://platform-psikoedukasi.netlify.app/`; `README.md` & `audit.test.js` diperbarui.
- **Checkpoint #12 (`532fc17`):** Creator Signature di `SiteChrome.js`/`main.css` (monogram inline SVG `YM` 24×24 px dekoratif, atribusi dwibahasa ID/EN, `© 2026 · MIT License`, tautan pasif `#creator-github-link`), `<meta name="author">`, cetak A4 2 halaman, 99/99 unit test.

## Upgrade Fitur Berbagi Undangan Dwibahasa Zero-Tracking (Menuju Commit #13)
- **Penggantian Fitur Lama:** Menghapus `src/logic/share.js`, `#footer-share-box`/`#footer-share-btn` (`SiteFooter`), `#summary-share-btn` (`ScoreSummaryCard`), `bindShareButtons()` (`main.js`), serta CSS Share usang; tidak ada tombol atau handler Share ganda.
- **Modul Kanonis (`src/logic/sharePlatform.js`):** `CANONICAL_APP_URL`, pure function `buildSharePayload(language)` ID/EN beku (`Object.freeze`) terisolasi dari data sesi/asesmen (pemisahan `text` tanpa URL akhir, `url`, dan `clipboardText`), serta `createShareAdapter` via DI (Clipboard API, fallback textarea sementara dengan cleanup & pemulihan fokus, Web Share API dengan penanganan `AbortError` senyap).
- **Integrasi Header, i18n, & CSS (`SiteChrome.js`, `main.js`, `id.js`/`en.js`, `main.css`):** Tombol tunggal `#share-toggle-btn` berdampingan pengalih bahasa ID | EN dan panel disclosure nonmodal `#share-panel` dibangun murni lewat DOM API tanpa `innerHTML`, paritas kamus ID/EN 100%, dukungan Escape/fokus/`aria-live`, `prefers-reduced-motion`, dan isolasi `@media print`.
- **Pengujian & Audit Privasi:** Suite `sharePlatform.test.js`, `ui.test.js`, `privacy.test.js`, dan pembaruan `usp.test.js` lulus **119/119** via `node --test` (`exit code 0`, 38 suites, 0 gagal, 0 dilewati); 0 storage persisten, 0 network API, 0 resource/widget eksternal, 0 `innerHTML` pada jalur Share.
- **Build Produksi (`npm run build`):** Berhasil (`exit code 0`, **24 modul**, 0 error, 0 warning); modul `sharePlatform.js` terbundel di `dist/`.
- **Verifikasi Chrome Headless (`Chrome/158.0.8127.108`, CDP pada `dist/`):** 0 console/page error, 0 request eksternal, 0 horizontal overflow & 0 overlap header di `320px`–`1280px` (tertutup/terbuka), kontras Share 4.25:1–15.22:1, Clipboard API nyata + fallback + gagal + Web Share (mock) + Escape/fokus + ganti bahasa ID/EN + preservasi state refleksi terverifikasi.
- **Verifikasi Cetak PDF A4 (Panel Share Terbuka):** 4 skenario (`ID 0/3`, `ID 3/3`, `EN 0/3`, `EN 3/3`) menghasilkan tepat **2 halaman** A4 portrait (`594.96×841.92 pt`), seluruh elemen Share `display: none`, dan 0 teks undangan Share tercetak.
- **Target Pesan Commit #13 (lokal di `main`):** `feat: tingkatkan fitur berbagi pesan undangan dwibahasa zero-tracking`.

## Keterbatasan Tersisa
- Audit privasi mencakup kode aplikasi sisi klien; log akses server/hosting, cache peramban, dan jaringan pengguna berada di luar cakupan audit kode. Web Share API diuji melalui mock pada Chrome Headless tanpa mengirim ke aplikasi penerima nyata.

## Tahap Berikutnya
- Verifikasi commit lokal #13 di `main` dan push manual ke `origin/main` oleh pengguna melalui PowerShell.
