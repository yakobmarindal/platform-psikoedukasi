# STATUS PROYEK — platform-psikoedukasi

- **Identitas:** `platform-psikoedukasi` | Jalur B | Fokus: Stres dan Burnout Akademik Mahasiswa
- **Teknologi Fase 1:** Vite `8.4.2` + HTML5/CSS3/Vanilla JavaScript ES Modules (tanpa framework/dependensi baru)
- **Dokumentasi:** `RENCANA.md` **v1.1** (tidak diubah) | `STATUS.md` (diperbarui 10 Des 2026 untuk finalisasi Fitur #5)

## Keputusan Resmi Fase 1 (DIKUNCI — RENCANA.md v1.1)
- **Asesmen:** **Opsi 2 — Refleksi Mandiri Edukatif, Non-Diagnosis** (9 butir Fitur #2 bukan alat diagnosis/psikometri; sitasi ilmiah Fitur #3 tidak berarti butir refleksi tervalidasi psikometrik) | **Deployment:** Netlify
- **Standar Ilmiah (APA 7):** Satu sumber data kanonis (`src/data/references.js`) untuk tepat 6 referensi akademik & 5 layanan bantuan tanpa DOI/kontak rekaan
- **Privasi & State:** State in-memory sesi browser saja (`navigation`, `reflection`, bahasa i18n); tanpa `localStorage`, `sessionStorage`, database, atau pengiriman server

## Struktur Aktual `src/` (10 Des 2026)
- **Entry & Gaya:** `src/main.js` (navigasi 3 tampilan, state in-memory, & subscriber i18n), `src/styles/main.css`
- **i18n (Fitur #5):** `src/i18n/id.js`, `src/i18n/en.js`, `src/i18n/i18n.js` (default/fallback `'id'`, bahasa `['id', 'en']`)
- **Data Kanonis:** `src/data/reflectionItems.js`, `src/data/psychoeducationCards.js`, `src/data/references.js` (tidak diubah)
- **Komponen:** `src/components/SiteChrome.js` (header/footer + `ID | EN`), `HomeView.js`, `ReflectionView.js`, `PsychoeducationSection.js`, `ResourcesView.js`
- **Logika & Uji:** `src/logic/scoring.js`, `scoring.test.js`, `recommendation.js`, `recommendation.test.js`, `references.test.js`, `i18n.test.js`
- **Belum Dibuat:** Modul **Fitur #6 — USP & UI/UX Polish** (Grafik SVG, jeda mikro, animasi/audio, cetak PDF)

## Status Fitur
- **Fitur #1–#4:** **Selesai** (Beranda & Disclaimer `949db44`, Refleksi & Skor `9072a96`, Psikoedukasi `2d1443f`, Rujukan APA 7 & Layanan Bantuan `f7e15df`)
- **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (`ID | EN`):** **Selesai diimplementasikan & siap dikunci pada checkpoint Git #7**
  - **Modul i18n:** `src/i18n/id.js`, `src/i18n/en.js`, dan `src/i18n/i18n.js` dengan kesetaraan kunci rekursif, fallback aman `'id'`, serta bebas browser storage
  - **Antarmuka & Aksesibilitas:** Pengalih `ID | EN` (`role="group"`, `aria-pressed`) pada header 3 tampilan (`HomeView`, `ReflectionView`, `ResourcesView`) dengan sinkronisasi `<html lang>` & `document.title`
  - **Preservasi State & Integritas Data:** Jawaban parsial/validasi/lengkap, skor (0–27), sub-skor, zona, rekomendasi, & panel Bahan Bacaan Zona Lain utuh saat ganti bahasa; 6 referensi APA 7 (5 DOI + 1 buku tanpa DOI) & 5 layanan (3 Indonesia, 2 Global + catatan kampus) utuh di ID & EN; kontrak `scoring.js` & `recommendation.js` tidak diubah
- **Fitur #6 — USP & UI/UX Polish:** **Belum dikerjakan** | **Deployment Netlify:** **Belum dikerjakan**

## Bukti Validasi Fitur #5 (10 Des 2026)
- **Unit Test (`node --test`):** Lulus **72/72** (`i18n.test.js` 11/11, `scoring.test.js` 20/20, `recommendation.test.js` 29/29, `references.test.js` 12/12; 0 gagal, 0 skipped)
- **Build Produksi (`npm run build`):** Berhasil (`exit code 0`, `dist/`, **18 modul**, 0 error/warning)
- **Verifikasi Aplikasi (`http://127.0.0.1:5173/`):** Default ID, ID ↔ EN di 3 tampilan, `<html lang>` & `document.title`, preservasi state parsial/lengkap + panel zona lain terbuka, integritas 6 referensi & 5 layanan, responsivitas `320×640` (0 overflow, 0 error konsol)

## Status Checkpoint Git & Urutan Pekerjaan Berikutnya
- **Checkpoint Git (`main`):** Berbasis 6 commit awal hingga `f7e15df`; perubahan Fitur #5 (12 berkas) sedang difinalisasi sebagai **checkpoint Git #7** (`feat: implementasi fitur 5 sistem dwibahasa Indonesia dan Inggris`) dengan `node_modules/` & `dist/` tetap diabaikan
- **Urutan Roadmap Berikutnya:**
  1. **Finalisasi commit Git #7** untuk Fitur #5.
  2. **Implementasi Fitur #6 — USP & UI/UX Polish** (belum dikerjakan).
  3. **Audit pra-rilis dan deployment Netlify** (belum dikerjakan).
