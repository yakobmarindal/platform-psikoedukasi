# RENCANA PENGEMBANGAN PLATFORM PSIKOEDUKASI DAN ASESMEN MANDIRI

> **Status dokumen:** v1.1 — **REVISI PENYELARASAN RESMI** (melanjutkan v1.0 yang telah disetujui pengguna; empat keputusan resmi tetap dipertahankan dengan tiga penyelarasan resmi Fase 1).
> **Tanggal disusun:** 10 Desember 2026 · **Terakhir diperbarui:** 10 Desember 2026 (v1.1)
> **Pasangan dokumen:** `STATUS.md` (catatan operasional posisi terakhir proyek)

Dokumen ini adalah **sumber utama keputusan produk, ruang lingkup Fase 1, standar kredibilitas ilmiah, dan arsitektur teknis** proyek `platform-psikoedukasi`. Setiap sesi pengembangan berikutnya wajib membaca dokumen ini lebih dulu, lalu membaca `STATUS.md` untuk mengetahui posisi terakhir pekerjaan.

### Ringkasan Riwayat Revisi

| Versi | Tanggal | Ringkasan Perubahan Resmi |
| :--- | :--- | :--- |
| **v1.0** | 10 Desember 2026 | Dokumen rencana awal disetujui pengguna; penguncian 4 keputusan resmi Fase 1 (Opsi 2 non-diagnosis, Netlify, APA 7, 4 fitur inti MVP). |
| **v1.1** | 10 Desember 2026 | **Tiga penyelarasan resmi:** (1) Sinkronisasi status aktual proyek pada Bagian H dan J.1 (fondasi Vite serta Fitur #1–#3 selesai dan di-commit); (2) Penerapan standar kredibilitas ilmiah global (APA 7, verifikasi DOI/sumber, pemisahan etis Fitur #2 & #3) serta perluasan cakupan Fitur #4 (layanan resmi Indonesia & direktori global, seluruh referensi & kontak tetap `PERLU DIVERIFIKASI`); (3) Penambahan **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN)** ke roadmap Fase 1 setelah Fitur #4 dan sebelum deployment Netlify, lengkap dengan arsitektur modular `src/i18n/` dan preservasi state in-memory. |

---

## Daftar Isi

- [A. Identitas dan Ringkasan Proyek](#a-identitas-dan-ringkasan-proyek)
- [B. Latar Belakang dan Permasalahan](#b-latar-belakang-dan-permasalahan)
- [C. Visi dan Tujuan Produk](#c-visi-dan-tujuan-produk)
- [D. Target Pengguna dan User Journey](#d-target-pengguna-dan-user-journey)
- [E. Ruang Lingkup MVP & Pengendalian Perubahan](#e-ruang-lingkup-minimum-viable-product-mvp--pengendalian-perubahan)
- [F. MVP Acceptance Criteria](#f-mvp-acceptance-criteria)
- [G. Arsitektur Teknologi — Fase 1](#g-arsitektur-teknologi--fase-1)
- [H. Struktur Folder (Aktual dan Rancangan)](#h-struktur-folder-aktual-dan-rancangan)
- [I. Arsitektur Modular dan Aturan Kode](#i-arsitektur-modular-dan-aturan-kode)
- [J. Peta Pengembangan Proyek](#j-peta-pengembangan-proyek)
- [K. Privasi, Etika, dan Keamanan Metodologis](#k-privasi-etika-dan-keamanan-metodologis)
- [L. Sumber dan Rujukan Materi (APA 7)](#l-sumber-dan-rujukan-materi-apa-7)
- [M. Risiko dan Mitigasi](#m-risiko-dan-mitigasi)
- [N. Keputusan Resmi dan Teknis yang Harus Dipertahankan](#n-keputusan-resmi-dan-teknis-yang-harus-dipertahankan)
- [O. Non-Goals / Di Luar Ruang Lingkup MVP](#o-non-goals--di-luar-ruang-lingkup-mvp)
- [Lampiran: Glosarium Istilah untuk Pemula](#lampiran-glosarium-istilah-untuk-pemula)

---

## A. Identitas dan Ringkasan Proyek

| Atribut | Keterangan |
| :--- | :--- |
| Nama proyek | `platform-psikoedukasi` |
| Jalur pengembangan | Jalur B |
| Jenis produk | Platform Asesmen Mandiri & Psikoedukasi Interaktif (pendekatan Fase 1: Refleksi Mandiri Edukatif) |
| Fokus MVP | Stres dan burnout akademik pada mahasiswa |
| Tujuan umum | Membantu mahasiswa mengenali pengalaman stres akademik, melakukan refleksi mandiri edukatif, memahami ringkasan refleksi, memperoleh materi psikoedukasi dan strategi coping yang relevan, serta mengetahui sumber bantuan profesional |
| Target pengguna utama | Mahasiswa |
| Teknologi awal (Fase 1) | Vite, HTML5, CSS3, Vanilla JavaScript ES Modules (tanpa framework berat) |
| Tahapan pengembangan | Fase 1: Fondasi Vite, 4 Fitur Inti MVP (Fitur #1–#4) + Fitur #5 Sistem Dwibahasa ID/EN, Git & GitHub, Build, Pengujian, Deployment Netlify. Fase 2: Database, Dashboard, dan pengembangan lanjutan |
| Status rencana | **v1.1 — PENYELARASAN RESMI FASE 1** (melanjutkan persetujuan v1.0) |

### Ringkasan Empat Keputusan Resmi Fase 1 (DIKUNCI — Diselaraskan pada v1.1)

| No. | Keputusan | Ketetapan Resmi | Status |
| :--- | :--- | :--- | :--- |
| 1 | Jenis Asesmen | **Opsi 2 — Refleksi Mandiri Edukatif dengan Disclaimer Non-Diagnosis** (terpisah secara etis dari sitasi ilmiah Fitur #3) | **DIKUNCI** |
| 2 | Layanan Deployment | **Netlify** (dilakukan setelah Fitur #4 dan Fitur #5 selesai serta diuji) | **DIKUNCI** |
| 3 | Gaya Sitasi & Kredibilitas | **APA Style Edisi ke-7 (APA 7th Edition)** dengan standar verifikasi sumber & DOI untuk Fitur #3 dan #4; rujukan & kontak layanan saat ini berstatus `PERLU DIVERIFIKASI` | **DIKUNCI (Diperkuat v1.1)** |
| 4 | Ruang Lingkup Fase 1 | **4 Fitur Inti MVP** tetap dipertahankan: (1) Beranda & Disclaimer Etis, (2) Modul Refleksi Mandiri Interaktif dengan Skor Otomatis, (3) Kartu Psikoedukasi & Strategi Coping Sesuai Skor, (4) Halaman Rujukan APA 7 & Kotak Layanan Bantuan Indonesia & Direktori Global *(Perlu Diverifikasi)* — ditambah perluasan resmi v1.1: **(5) Sistem Dwibahasa Indonesia & Inggris (ID/EN)** setelah Fitur #4 dan sebelum deployment Netlify | **DIKUNCI (Diperluas Resmi v1.1)** |

### Alasan Proyek Dibuat

1. Mahasiswa menghadapi tuntutan akademik yang dapat menimbulkan tekanan. Banyak dari mereka belum tentu memiliki bahasa atau kerangka untuk memahami apa yang sedang dialami.
2. Diperlukan media yang **mudah diakses**, **tidak menghakimi**, dan **jujur tentang batasannya** untuk refleksi mandiri edukatif.
3. Proyek ini juga menjadi sarana belajar bagi pengembang yang sedang beralih dari website satu file HTML menuju aplikasi web modular.

> [!IMPORTANT]
> Platform ini adalah **media refleksi mandiri edukatif dan psikoedukasi**. Platform ini **bukan** alat diagnosis, **tidak** menentukan diagnosis burnout klinis, dan **bukan** pengganti asesmen atau layanan profesional psikologi.

---

## B. Latar Belakang dan Permasalahan

Bagian ini memisahkan secara tegas antara **fakta bersumber**, **asumsi kebutuhan produk**, dan **data yang perlu diteliti**.

### B.1 Konteks Umum

- **Tekanan akademik:** Mahasiswa menghadapi tugas, ujian, tenggat, tuntutan nilai, serta penyesuaian peran dan lingkungan belajar.
- **Stres akademik:** Respons terhadap tuntutan akademik yang dirasakan melebihi kemampuan atau sumber daya yang dimiliki.
- **Burnout akademik:** Kondisi yang dalam literatur umumnya dikaitkan dengan kelelahan akibat tuntutan belajar, sikap menjauh atau sinis terhadap kegiatan belajar, dan menurunnya rasa mampu secara akademik.
- **Kebutuhan refleksi mandiri edukatif:** Mahasiswa perlu cara sederhana untuk mengenali kondisi dan kebiasaan akademik sebelum memutuskan langkah awal.
- **Kebutuhan media digital:** Materi psikoedukasi dan strategi coping yang ringkas, terstruktur, dan dapat dibuka dari perangkat apa pun.

> [!NOTE]
> Definisi pada B.1 adalah **ringkasan kerja** untuk perencanaan. Definisi final pada konten aplikasi wajib mengutip sumber ilmiah terverifikasi dengan format **APA edisi ke-7** (lihat Bagian L).

### B.2 Pemisahan Fakta, Asumsi, dan Data yang Perlu Diteliti

| Kategori | Isi | Status |
| :--- | :--- | :--- |
| Fakta bersumber | Belum ada referensi ilmiah yang dikumpulkan dan diverifikasi pada tahap ini | **Belum tersedia** |
| Asumsi kebutuhan produk | Mahasiswa membutuhkan media refleksi mandiri edukatif dan psikoedukasi tentang stres dan burnout akademik yang mudah diakses | **Asumsi**, perlu divalidasi |
| Asumsi kebutuhan produk | Mahasiswa lebih nyaman memulai dengan refleksi mandiri tanpa akun sebelum mencari bantuan lebih lanjut | **Asumsi**, perlu divalidasi |
| Data yang perlu diteliti | Prevalensi stres dan burnout akademik pada mahasiswa (khususnya di Indonesia) | **Perlu diteliti** |
| Data yang perlu diteliti | Faktor yang berkaitan dengan stres dan burnout akademik serta strategi coping berbasis bukti | **Perlu diteliti** |
| Data yang perlu diteliti | Sumber resmi layanan bantuan profesional yang valid dan aktif (layanan resmi Indonesia dan direktori rujukan global terverifikasi) | **Perlu diverifikasi** |
| Data fase lanjutan (non-MVP) | Instrumen psikometrik tervalidasi dalam Bahasa Indonesia (tidak digunakan pada Fase 1 karena Fase 1 dikunci ke Opsi 2) | **Ditunda ke fase lanjutan** |

> [!WARNING]
> Dokumen ini **sengaja tidak mencantumkan** angka prevalensi, persentase, hasil penelitian, atau nomor layanan bantuan. Semua data empiris dan informasi bantuan akan dikumpulkan dan diverifikasi sebelum masuk ke konten aplikasi.

---

## C. Visi dan Tujuan Produk

### C.1 Visi Produk

Menjadi media psikoedukasi dan refleksi mandiri digital yang jujur, mudah dipahami, dan aman bagi mahasiswa untuk mengenali pengalaman stres dan burnout akademik.

### C.2 Tujuan Utama

1. Menyediakan **Beranda & Disclaimer Etis** yang menyampaikan tujuan platform dan batasan non-diagnosis secara jelas.
2. Menyediakan **Modul Refleksi Mandiri Interaktif dengan Skor Otomatis** yang bersifat edukatif, transparan, dan tidak mengklaim validitas psikometrik tanpa bukti.
3. Menyediakan **Kartu Psikoedukasi & Strategi Coping Sesuai Skor** berbasis sumber ilmiah yang dapat dipertanggungjawabkan.
4. Menyediakan **Halaman Rujukan APA 7 & Kotak Layanan Bantuan** agar sumber materi dapat ditelusuri dan informasi bantuan profesional (layanan resmi Indonesia serta direktori rujukan global) dapat disajikan setelah diverifikasi.
5. Menyediakan **Sistem Dwibahasa Indonesia & Inggris (ID/EN)** pada tahap akhir Fase 1 (setelah Fitur #4 selesai) agar seluruh platform dapat digunakan dalam kedua bahasa tanpa kehilangan state sesi.

### C.3 Manfaat untuk Pengguna

- Memiliki bahasa dan kerangka untuk mengenali pengalaman serta kebiasaan akademik diri.
- Dapat melakukan refleksi mandiri edukatif tanpa harus membuat akun.
- Memperoleh kartu psikoedukasi dan strategi coping awal yang sesuai dengan ringkasan refleksi.
- Mengetahui dasar rujukan materi dan informasi kapan perlu mempertimbangkan bantuan profesional.

### C.4 Masalah yang Ingin Dibantu

- Kurangnya pemahaman tentang perbedaan stres akademik dan burnout akademik.
- Kesulitan merefleksikan faktor yang berkaitan dengan tekanan akademik secara terstruktur.
- Kebingungan menentukan langkah awal strategi coping dan kapan perlu mencari bantuan profesional.

### C.5 Hasil yang Diharapkan dari MVP

MVP Fase 1 dianggap berhasil jika:

1. Aplikasi dapat dibuka secara daring melalui tautan publik **Netlify**.
2. Pengguna dapat menyelesaikan alur keempat fitur inti: Beranda & Disclaimer Etis → Modul Refleksi Mandiri Interaktif → Ringkasan Skor & Kartu Psikoedukasi/Strategi Coping → Halaman Rujukan APA 7 & Kotak Layanan Bantuan, serta menggunakan seluruh platform dalam Bahasa Indonesia maupun Bahasa Inggris (**Fitur #5 — ID/EN**) tanpa kehilangan state in-memory.
3. Perhitungan skor otomatis dan pemetaan ke kartu edukasi mengikuti aturan transparan yang terdokumentasi dan diuji dengan contoh jawaban, tanpa klaim diagnosis atau validitas psikometrik.
4. Seluruh materi yang memuat klaim ilmiah dilengkapi rujukan terverifikasi dengan format **APA edisi ke-7** beserta verifikasi DOI/identitas sumber, dan Kotak Layanan Bantuan (layanan resmi Indonesia & direktori global) tetap berstatus **PERLU DIVERIFIKASI** sampai sumber resminya benar-benar diperiksa.
5. Kode tersusun modular dan dapat dipahami oleh pengembang pemula.

> [!NOTE]
> MVP (*Minimum Viable Product*) adalah versi paling sederhana dari produk yang sudah bisa dipakai dan diuji oleh pengguna nyata.

---

## D. Target Pengguna dan User Journey

### D.1 Pengguna Utama

Mahasiswa yang ingin memahami pengalaman stres dan burnout akademik, melakukan refleksi mandiri edukatif, serta memperoleh materi psikoedukasi dan strategi coping yang relevan.

### D.2 Pengguna yang Belum Menjadi Sasaran MVP

- Pengelola konten atau administrator (direncanakan pada Fase 2).
- Konselor atau psikolog sebagai pengguna sistem (belum direncanakan).

### D.3 Alur Penggunaan Aktual & Rancangan Fase 1

> [!NOTE]
> **Status sinkronisasi v1.1:** Langkah 1–6 (Fitur #1, #2, dan #3) telah **diimplementasikan dan di-commit** pada repository lokal. Langkah 7 (Fitur #4) dan fitur lintas-tampilan pengalih bahasa `ID | EN` (Fitur #5) masih berstatus **rencana (belum dikerjakan)**.

| No. | Langkah Pengguna | Fitur Fase 1 | Modul Aktual / Rancangan | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Membuka platform, membaca pengantar, tujuan, topik stres & burnout akademik, serta disclaimer etis non-diagnosis | **Fitur #1:** Beranda & Disclaimer Etis | `HomeView.js`, `main.js` | **Selesai** (`949db44`) |
| 2 | Menuju modul refleksi dan menyatakan memahami disclaimer non-diagnosis | **Fitur #1 → Fitur #2** | `ReflectionView.js`, `main.js` | **Selesai** (`9072a96`) |
| 3 | Mengisi 9 pernyataan refleksi mandiri (sistem memvalidasi kelengkapan input) | **Fitur #2:** Modul Refleksi Mandiri Interaktif & Skor Otomatis | `ReflectionView.js`, `reflectionItems.js` | **Selesai** (`9072a96`) |
| 4 | Sistem mengolah jawaban dan menghitung skor otomatis (total 0–27 & 3 sub-skor dimensi) sesuai aturan terdokumentasi | **Fitur #2** | `scoring.js` | **Selesai** (`9072a96`) |
| 5 | Melihat ringkasan hasil refleksi, zona edukatif, dan penjelasan keterbatasan non-diagnosis | **Fitur #2** | `ReflectionView.js` | **Selesai** (`9072a96`) |
| 6 | Membaca kartu psikoedukasi, strategi coping sesuai skor/dimensi, serta Bahan Bacaan Zona Lain | **Fitur #3:** Kartu Psikoedukasi & Strategi Coping Sesuai Skor | `PsychoeducationSection.js`, `psychoeducationCards.js`, `recommendation.js` | **Selesai** (`2d1443f`; sitasi APA 7: `PERLU DIVERIFIKASI`) |
| 7 | Memeriksa daftar pustaka APA 7 dan Kotak Layanan Bantuan (Indonesia & direktori global terverifikasi) | **Fitur #4:** Halaman Rujukan APA 7 & Kotak Layanan Bantuan | `ReferenceHelpSection.js`, `referencesData.js` *(rencana)* | **Belum dikerjakan** |
| Lintas | Mengalihkan bahasa antarmuka (`ID \| EN`) pada header tanpa menghapus jawaban, progres, skor, atau rekomendasi | **Fitur #5:** Sistem Dwibahasa Indonesia & Inggris (ID/EN) | `src/i18n/id.js`, `src/i18n/en.js` *(rencana)* | **Belum dikerjakan** |

```text
[Pengalih Bahasa ID | EN (Fitur #5 — Rencana, lintas tampilan, preservasi state in-memory)]
═══════════════════════════════════════════════════════════════════════════════════════════
[1. Beranda & Disclaimer Etis — Selesai]
       │
       ├──► [2. Modul Refleksi Mandiri Interaktif (Skor Otomatis) — Selesai]
       │           │
       │           ▼
       │    [3. Kartu Psikoedukasi & Strategi Coping Sesuai Skor — Selesai; Sitasi APA 7: PERLU DIVERIFIKASI]
       │           │
       ▼           ▼
[4. Halaman Rujukan APA 7 & Kotak Layanan Bantuan (Indonesia & Direktori Global: PERLU DIVERIFIKASI) — Rencana]
```

Pengguna juga dapat mengakses **Halaman Rujukan APA 7 & Kotak Layanan Bantuan** secara langsung melalui navigasi dasar dari Beranda tanpa harus mengisi refleksi lebih dulu (pada implementasi Fitur #4).

---

## E. Ruang Lingkup Minimum Viable Product (MVP) & Pengendalian Perubahan

> [!IMPORTANT]
> **KEPUTUSAN RESMI — DIKUNCI (Diselaraskan pada v1.1):** Empat fitur inti MVP (`Fitur #1`–`Fitur #4`) tetap dipertahankan sebagai fondasi utama. Melalui revisi resmi v1.1, **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN)** ditambahkan secara resmi ke roadmap Fase 1 (wajib dikerjakan **setelah Fitur #4 selesai dan diverifikasi**, serta **sebelum deployment ke Netlify**). Tidak boleh ada fitur produk tambahan lain di luar lima fitur Fase 1 ini tanpa keputusan baru dari pengguna.

### E.1 Fitur #1 — Beranda & Disclaimer Etis *(Status: Selesai — commit `949db44`)*

**Fungsi:**

- Memperkenalkan platform dan menjelaskan tujuan penggunaan.
- Memperkenalkan topik stres dan burnout akademik pada mahasiswa.
- Menampilkan batasan refleksi mandiri dan **disclaimer etis non-diagnosis** (menjelaskan secara tegas bahwa platform bukan alat diagnosis, bukan penentu burnout klinis, dan bukan pengganti psikolog profesional).
- Menyediakan akses utama menuju Modul Refleksi Mandiri serta akses navigasi dasar menuju bagian Rujukan APA 7 & Kotak Layanan Bantuan (halaman penuh diimplementasikan pada Fitur #4).

**Batas fungsi:** Beranda tidak memuat formulir registrasi, login, pengumpulan data pribadi, atau klaim klinis.

### E.2 Fitur #2 — Modul Refleksi Mandiri Interaktif dengan Skor Otomatis *(Status: Selesai — commit `9072a96`)*

**Status Pendekatan (KEPUTUSAN 1 — DIKUNCI):** **OPSI 2 — REFLEKSI MANDIRI EDUKATIF, NON-DIAGNOSIS.**

**Fungsi:**

- Menampilkan petunjuk pengisian dan pernyataan persetujuan bahwa pengguna memahami disclaimer non-diagnosis sebelum memulai.
- Menampilkan 9 pernyataan refleksi mandiri (terbagi atas 3 dimensi: `academic`, `energy`, `focus`, masing-masing 3 butir dengan skala 0–3).
- Menyediakan navigasi pengisian, indikator progres, dan validasi input (pertanyaan wajib tidak boleh kosong).
- Memproses jawaban dan menghitung **skor otomatis** berdasarkan aturan perhitungan transparan dan terdokumentasi (`src/logic/scoring.js`: skor total `0–27`, sub-skor per dimensi `0–9`, tiga zona edukatif: `0–9` **Beban Terkendali**, `10–18` **Perlu Perhatian & Jeda**, `19–27` **Beban Akademik Tinggi**).
- Menampilkan ringkasan hasil refleksi beserta penjelasan keterbatasan non-diagnosis.

**Ketentuan Metodologis & Pemisahan Etis dari Fitur #3 (Diperkuat v1.1):**

- Kesembilan butir refleksi, sistem skoring, sub-skor dimensi, dan zona refleksi:
  - **Bukan** alat diagnosis psikologis.
  - **Bukan** instrumen psikometri terstandar.
  - **Tidak boleh** diklaim tervalidasi hanya karena Fitur #3 memuat sitasi ilmiah.
  - **Tidak boleh** dianggap memiliki norma populasi.
  - **Tidak boleh** digunakan untuk menetapkan diagnosis burnout atau gangguan mental.
- Sitasi ilmiah pada Fitur #3 berfungsi mendukung materi konsep teoretis dan strategi coping, **bukan** mengesahkan atau memvalidasi instrumen refleksi pada Fitur #2.
- Skema skor Fitur #2 telah diimplementasikan dan dikunci kontraknya pada `src/data/reflectionItems.js` dan `src/logic/scoring.js` (teruji pada `src/logic/scoring.test.js`).

**Contoh perbedaan bahasa hasil refleksi:**

| Hindari (Bernada Diagnosis / Klinis) | Gunakan (Reflektif, Edukatif, Non-Diagnosis) |
| :--- | :--- |
| "Anda mengalami burnout klinis." | "Ringkasan refleksi Anda menunjukkan beberapa pengalaman yang sering berkaitan dengan kelelahan akademik." |
| "Anda menderita gangguan stres berat." | "Skor ini bersifat edukatif dan bukan diagnosis. Jika tekanan terasa berat atau berlangsung lama, pertimbangkan berkonsultasi dengan tenaga profesional." |

### E.3 Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor *(Status: Implementasi Inti Selesai — commit `2d1443f`; Penguatan Sitasi APA 7: `PERLU DIVERIFIKASI`)*

**Fungsi:**

- Menampilkan kartu edukasi yang menjelaskan ringkasan hasil refleksi dengan bahasa sederhana dan tidak menghakimi (`src/components/PsychoeducationSection.js`, `src/data/psychoeducationCards.js`).
- Menghubungkan ringkasan skor otomatis dengan kartu psikoedukasi dan strategi coping yang relevan melalui aturan pemetaan deterministik yang transparan (`src/logic/recommendation.js`: 3 kartu zona utama, 3 paket strategi dimensi, penanganan dimensi dominan tunggal, seri 2/3 dimensi dengan urutan kanonis `academic` → `energy` → `focus`, serta kondisi semua sub-skor `0/0/0`).
- Menyediakan peninjauan **Bahan Bacaan Zona Lain** melalui state pratinjau terpisah (`previewZoneId`) tanpa mengubah skor atau zona hasil asli.
- Memberikan materi edukasi awal mengenai stres dan burnout akademik serta langkah awal strategi coping yang bersifat umum (seperti pengelolaan beban akademik, istirahat dan pemulihan, fokus belajar, dukungan sosial, serta tanda kapan mempertimbangkan bantuan profesional).

**Ketentuan & Standar Kredibilitas Ilmiah Global (Diperkuat v1.1):**

- Strategi coping bersifat **edukatif umum**, tidak boleh diklaim sebagai terapi individual atau rencana penanganan klinis.
- Interpretasi pada kartu tidak boleh melebihi kemampuan sistem refleksi mandiri edukatif.
- **Standar wajib sumber akademik (lihat rincian protokol pada Bagian L):**
  1. Setiap konsep teoretis pada kartu psikoedukasi harus terhubung dengan **sitasi inline APA 7**.
  2. Setiap strategi coping harus memiliki dukungan literatur yang relevan langsung dengan strategi yang dijelaskan.
  3. Sitasi harus benar-benar mendukung klaim atau strategi yang dirujuk (dilarang merujuk hanya karena judul tampak mirip, dan hindari satu sitasi umum untuk banyak klaim yang tidak berhubungan).
  4. Sumber harus berasal dari jurnal *peer-reviewed* atau sumber akademik resmi yang kredibel, dengan mengutamakan literatur yang dapat ditelusuri, jelas metadata bibliografisnya, serta literatur internasional bila relevan dan tersedia.
  5. Keberadaan sitasi **tidak boleh** disamakan dengan bukti bahwa suatu strategi pasti efektif untuk semua mahasiswa.
  6. Sitasi pada Fitur #3 **tidak** mengubah status non-diagnostik Fitur #2.
- **Status pada v1.1:** Implementasi inti Fitur #3 belum memuat sitasi fiktif; seluruh referensi spesifik untuk penguatan sitasi inline Fitur #3 berstatus **`PERLU DIVERIFIKASI`** sebelum diintegrasikan bersama tahap Fitur #4.

### E.4 Fitur #4 — Halaman Rujukan APA 7 & Kotak Layanan Bantuan *(Status: Belum Dikerjakan)*

**Fungsi (Diperluas Resmi pada v1.1 ke Dua Kelompok):**

1. **Kelompok 1 — Literatur dan Daftar Pustaka Akademik APA 7:**
   - Menampilkan daftar pustaka lengkap berdasarkan **APA Style Edisi ke-7 (APA 7th Edition)** yang konsisten dengan seluruh sitasi inline pada materi psikoedukasi dan strategi coping Fitur #3.
   - Menampilkan tautan DOI resmi (`https://doi.org/[DOI-ASLI]`) atau URL/identitas publikasi resmi bagi sumber akademik yang memang tidak memiliki DOI (sesuai Bagian L).
   - Menampilkan penjelasan singkat cara membaca sumber materi edukasi dan batasan informasi non-diagnosis.
2. **Kelompok 2 — Kotak Layanan Bantuan dan Direktori Rujukan:**
   - Menyediakan informasi umum mengenai kapan mahasiswa perlu mempertimbangkan bantuan profesional.
   - Mencakup **layanan resmi Indonesia**, **direktori rujukan global yang terverifikasi**, sumber bantuan yang relevan dengan kebutuhan dukungan psikologis, serta sumber bantuan yang dapat diakses sesuai lokasi pengguna.
   - Menggunakan struktur data terpisah yang mudah diperbarui dan memuat jejak verifikasi (tanggal pemeriksaan terakhir & sumber resmi).

**Ketentuan Verifikasi Layanan Bantuan & Direktori Global (Rincian lengkap pada Bagian K.5):**

- Setiap layanan wajib melalui verifikasi 10 poin (nama resmi, pengelola/otoritas, wilayah cakupan, jenis bantuan, kriteria akses, kanal kontak resmi, jam operasional bila ada, status aktif, sumber resmi verifikasi, tanggal pemeriksaan terakhir).
- Untuk direktori global: harus dikelola lembaga terpercaya, cakupan geografis dan ketentuan akses dinyatakan tegas, tidak menganggap semua layanan global tersedia bagi pengguna di Indonesia, serta **tidak menyajikan direktori umum sebagai layanan darurat lokal**.

> [!CAUTION]
> **Status Daftar Pustaka & Kotak Layanan Bantuan pada v1.1: `PERLU DIVERIFIKASI`.**
> Dilarang mengarang nama penulis, tahun, judul jurnal, DOI, nama lembaga/layanan, nomor telepon, nomor WhatsApp, alamat, jam operasional, atau tautan yang belum diperiksa. Seluruh data spesifik hanya boleh dimuat setelah verifikasi resmi selesai dilakukan.

### E.5 Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN) *(Penambahan Resmi v1.1 — Status: Belum Dikerjakan)*

**Posisi Wajib pada Roadmap Fase 1:**

- Dikerjakan **SETELAH Fitur #4 selesai dan diverifikasi**, dan **SEBELUM deployment ke Netlify**.
- Fitur #5 **tidak boleh** mendahului atau menggantikan Fitur #4.

**Tujuan:**

Menyediakan antarmuka dwibahasa utuh agar pengguna dapat memakai seluruh platform secara konsisten dalam **Bahasa Indonesia (`ID`)** dan **Bahasa Inggris (`EN`)**.

**Arsitektur Modular i18n (Rencana — Belum Dibuat):**

```text
src/
└── i18n/
    ├── id.js
    └── en.js
```

Ketentuan arsitektur:

1. Setiap file bahasa menyimpan kamus terjemahan terstruktur.
2. Gunakan *key* terjemahan yang konsisten dan setara pada `id.js` dan `en.js`.
3. Hindari teks antarmuka yang ditulis langsung (*hardcoded*) secara berulang pada komponen.
4. Pisahkan konten bahasa dari logika antarmuka dan logika perhitungan.
5. Pastikan seluruh *key* yang dibutuhkan tersedia di kedua bahasa.
6. Sediakan mekanisme penanganan (*fallback*) apabila ada *key* terjemahan yang hilang.
7. Gunakan **Bahasa Indonesia (`id`)** sebagai bahasa awal dan bahasa *fallback*.
8. Jangan menambahkan framework atau pustaka i18n baru apabila implementasi Vanilla JavaScript ES Modules sudah memadai.

**Tombol Pengalih Bahasa (`ID | EN`):**

- Ditempatkan pada bagian **header aplikasi** dan tersedia pada seluruh halaman/tampilan yang relevan.
- Pengguna dapat mengganti bahasa secara langsung; bahasa yang aktif terlihat jelas secara visual.
- Dapat dioperasikan menggunakan **keyboard** dan memiliki label yang terbaca oleh **teknologi bantu** (aksesibel).
- Pergantian bahasa **tidak boleh** dianggap sebagai pengulangan asesmen/refleksi.

**Sinkronisasi Atribut `lang`:**

- Bahasa awal pada `index.html` adalah Bahasa Indonesia (`lang="id"`).
- Saat pengguna memilih `EN`, JavaScript memperbarui atribut `lang` pada elemen `<html>` utama menjadi `en`.
- Saat pengguna memilih `ID`, atribut `lang` dikembalikan menjadi `id`.

**Cakupan Terjemahan Wajib (Menyeluruh — Bukan Hanya Tombol dan Judul):**

1. Beranda.
2. Disclaimer Etis.
3. Petunjuk refleksi.
4. Kesembilan pernyataan refleksi.
5. Opsi skala jawaban.
6. Indikator progres.
7. Pesan validasi.
8. Ringkasan skor.
9. Label zona refleksi.
10. Nama dan penjelasan dimensi.
11. Kartu psikoedukasi.
12. Strategi coping.
13. Tombol dan navigasi.
14. Pesan status serta catatan etis.
15. Konten Fitur #4 setelah dikembangkan (Rujukan APA 7 & Kotak Layanan Bantuan).

**Ketepatan Istilah Psikologi:**

- Terjemahan Inggris wajib menggunakan istilah psikologi akademik yang sesuai, mempertahankan makna konsep Bahasa Indonesia, konsisten di seluruh halaman, serta menghindari penerjemahan harfiah yang menyesatkan makna.
- Terjemahan **tidak boleh** meningkatkan klaim non-diagnostik menjadi klaim diagnosis klinis.
- Rencanakan **glosarium istilah ID/EN** untuk istilah psikologi dan akademik yang berulang; bila terdapat beberapa padanan, pilih padanan paling tepat sesuai konteks dan penggunaan akademik.

**Preservasi State In-Memory (Persyaratan Teknis Wajib):**

Pergantian bahasa **TIDAK BOLEH** menghapus atau mengulang state aplikasi. State yang wajib tetap utuh:

- Jawaban refleksi yang sudah dipilih.
- Jawaban yang belum selesai diisi.
- Jumlah progres jawaban.
- Skor yang telah dihitung.
- Hasil ringkasan refleksi.
- Zona hasil refleksi.
- Rekomendasi psikoedukasi.
- Posisi atau status peninjauan kartu/zona lain yang sedang digunakan (`previewZoneId`), sejauh relevan dengan arsitektur aktual.

Ketentuan implementasi preservasi state:

1. State jawaban dan hasil scoring wajib dipisahkan dari teks terjemahan.
2. Mengubah bahasa hanya memperbarui tampilan dan label antarmuka.
3. Dilarang menginisialisasi ulang formulir ketika bahasa berubah.
4. Dilarang menghapus state yang belum lengkap.
5. Dilarang menghitung ulang jawaban dari data yang sudah hilang.
6. Dilarang mengubah skor hanya karena bahasa berganti.
7. Dilarang menyimpan jawaban ke `localStorage` hanya untuk mendukung i18n.
8. Gunakan state **in-memory** yang sudah tersedia.

**Persyaratan Pengujian Fitur #5:**

1. Kesetaraan *key* antara `id.js` dan `en.js`.
2. Tidak ada teks antarmuka utama yang tertinggal dalam bahasa lain.
3. Pengalih bahasa bekerja pada semua halaman yang relevan.
4. Atribut `lang` pada `<html>` berubah sesuai bahasa aktif (`id` / `en`).
5. Jawaban yang belum lengkap tetap utuh setelah pergantian bahasa.
6. Skor dan zona tidak berubah setelah pergantian bahasa.
7. Ringkasan dan rekomendasi tetap tersedia.
8. Navigasi tetap berfungsi.
9. Tampilan kedua bahasa tetap responsif.
10. Istilah psikologi konsisten dan tepat.

> [!NOTE]
> **Batas tahap dokumentasi v1.1:** Folder `src/i18n/`, file `id.js`/`en.js`, tombol `ID | EN`, dan perubahan `index.html`/kode/stylesheet **belum dibuat** pada tahap revisi dokumen ini dan baru diimplementasikan setelah Fitur #4 selesai.

### E.6 Persyaratan Teknis Lintas Fitur (Bukan Fitur Produk Tambahan)

Hal berikut bukan fitur produk tambahan, melainkan standar teknis yang wajib dipenuhi seluruh fitur Fase 1 di atas:

- **Responsivitas:** Tampilan mendukung desktop, laptop, tablet, dan smartphone dengan pendekatan *mobile-first* (pada kedua bahasa setelah Fitur #5).
- **Validasi input:** Pemeriksaan kelengkapan jawaban refleksi dengan pesan yang sopan dan jelas.
- **Navigasi dasar:** Perpindahan antarbagian (Beranda, Refleksi Mandiri, Hasil & Kartu Edukasi, Rujukan & Bantuan) selalu jelas.
- **Aksesibilitas dasar:** Struktur heading HTML semantik, label formulir jelas, kontras warna memadai, atribut `lang` sinkron, dan navigasi keyboard dasar.
- **Modularitas kode:** Pemisahan `styles`, `data`, `components`, `logic` (serta `i18n` pada implementasi Fitur #5).
- **Keamanan & privasi:** Pengolahan data refleksi di browser secara in-memory tanpa pengiriman ke server, tanpa `localStorage` untuk jawaban/i18n, dan tanpa pengumpulan data identitas.
- **Pengelolaan tampilan:** Konsistensi gaya, tipografi, dan tata letak.

### E.7 Pengendalian Ruang Lingkup & Pemindahan Fitur di Luar Fase 1

Seluruh kebutuhan atau ide di luar 5 fitur Fase 1 (4 fitur inti MVP + Fitur #5 Sistem Dwibahasa ID/EN) dipindahkan secara tegas sebagai berikut:

| Kelompok | Daftar Fitur / Kemampuan | Status di Fase 1 |
| :--- | :--- | :--- |
| **Fase 2** | Database; penyimpanan hasil refleksi jangka panjang (dengan persetujuan pengguna); Dashboard pengguna (riwayat refleksi pribadi); Dashboard pengelola/administrator; registrasi, login, dan pengelolaan akun (bila dibutuhkan); manajemen konten psikoedukasi berbasis admin; pelaporan data agregat anonim & visualisasi data | **Tidak dikerjakan** |
| **Pengembangan Lanjutan** | Personalisasi lanjutan; kajian & kemungkinan adopsi instrumen psikometrik tervalidasi (melalui daftar periksa Bagian K.3); integrasi API eksternal (bila ada kebutuhan nyata); analitik pengguna dengan kebijakan privasi ketat | **Tidak dikerjakan** |
| **Non-Goals / Di Luar Ruang Lingkup MVP** | Backend khusus pada Fase 1; sistem akun kompleks pada Fase 1; forum, chat, atau konsultasi daring; serta **segala bentuk diagnosis atau layanan klinis** (terlarang di semua fase) | **Tidak dikerjakan / Dilarang** |

---

## F. MVP Acceptance Criteria

*Acceptance criteria* (kriteria penerimaan) adalah syarat terukur agar sebuah fitur atau persyaratan teknis dianggap selesai. Status di bawah ini disinkronkan dengan kondisi aktual proyek per v1.1 (Fitur #1–#3 telah selesai dan di-commit; Fitur #4, Fitur #5, dan deployment Netlify belum dikerjakan).

| No. | Cakupan | Tujuan | Kriteria Keberhasilan | Cara Pengujian | Status Aktual |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Fitur #1:** Beranda & Disclaimer Etis | Memperkenalkan platform dan batasan non-diagnosis | Halaman beranda terbuka; identitas, tujuan, topik stres & burnout akademik, disclaimer non-diagnosis, tombol mulai refleksi, dan informasi akses rujukan terlihat jelas | Uji manual: buka beranda, verifikasi setiap elemen dan tombol navigasi | **Selesai** (commit `949db44`) |
| 2 | **Fitur #2a:** Persetujuan Disclaimer & Alur Refleksi | Memastikan pengguna memahami batasan dan dapat mengisi seluruh 9 pernyataan | Refleksi tidak dimulai sebelum pengguna menyetujui pemahaman disclaimer; 9 pernyataan dapat diisi; indikator progres dan tombol navigasi bekerja | Uji manual: coba mulai tanpa menyetujui (harus ditahan), lalu isi dari pernyataan pertama sampai akhir | **Selesai** (commit `9072a96`) |
| 3 | **Fitur #2b:** Validasi Input & Skor Otomatis | Mencegah jawaban kosong dan menjamin akurasi perhitungan edukatif | Jawaban kosong pada pertanyaan wajib ditolak dengan pesan jelas; skor otomatis (`0–27`, 3 dimensi `0–9`) cocok dengan rubrik terdokumentasi; ringkasan hasil bebas bahasa diagnosis | Uji manual melewati soal wajib + unit test `scoring.test.js` (20/20 lulus) + tinjauan teks terhadap frasa terlarang | **Selesai** (commit `9072a96`) |
| 4 | **Fitur #3:** Kartu Psikoedukasi & Strategi Coping Sesuai Skor | Menyajikan kartu edukasi dan strategi coping yang relevan dengan skor & dimensi | Kartu zona & dimensi sesuai aturan pemetaan deterministik; bahasa edukatif tidak menghakimi; tidak mengklaim terapi individual; Bahan Bacaan Zona Lain tidak mengubah skor asli; konsep teori & coping dilengkapi sitasi inline APA 7 terverifikasi | Unit test `recommendation.test.js` (29/29 lulus) + verifikasi browser + pemeriksaan sitasi APA 7 setelah verifikasi literatur selesai | **Implementasi inti selesai** (commit `2d1443f`); **penguatan sitasi APA 7: `PERLU DIVERIFIKASI`** |
| 5 | **Fitur #4:** Halaman Rujukan APA 7 & Kotak Layanan Bantuan | Menyediakan daftar pustaka APA 7 terverifikasi dan direktori layanan bantuan (Indonesia & global) yang bertanggung jawab | Daftar pustaka sesuai format APA 7 & konsisten dengan sitasi inline Fitur #3 (DOI resmi `https://doi.org/[DOI-ASLI]` atau keterangan resmi tanpa DOI); Kotak Layanan Bantuan mencakup layanan resmi Indonesia & direktori global yang lulus verifikasi 10 poin, tanpa kontak fiktif | Tinjau format APA 7 & verifikasi DOI setiap entri; periksa protokol 10 poin layanan bantuan & batas geografis direktori global | **Belum dikerjakan** *(referensi & kontak: `PERLU DIVERIFIKASI`)* |
| 6 | **Fitur #5:** Sistem Dwibahasa Indonesia & Inggris (ID/EN) | Menyediakan peralihan bahasa penuh ID/EN tanpa kehilangan state in-memory | Kesetaraan *key* `id.js` & `en.js`; tidak ada teks utama tertinggal dalam bahasa lain; tombol `ID \| EN` aksesibel di header; atribut `lang` sinkron (`id`/`en`); jawaban belum lengkap, skor, zona, ringkasan, rekomendasi, & `previewZoneId` tetap utuh tanpa `localStorage`; navigasi & responsivitas terjaga; istilah psikologi tepat | Uji kesetaraan *key*, uji manual pergantian bahasa saat pengisian belum selesai & sesudah hasil tampil, periksa `document.documentElement.lang`, DevTools Storage, & responsivitas kedua bahasa | **Belum dikerjakan** *(dijadwalkan setelah Fitur #4)* |
| 7 | **Teknis:** Responsivitas & Aksesibilitas Dasar | Tampilan nyaman dan mudah diakses di berbagai layar | Tidak ada *overflow* horizontal yang tidak direncanakan pada ukuran layar uji (`320×640` & `1280×800`); label formulir terhubung dengan input; elemen utama bisa diakses lewat keyboard | Uji di mode perangkat browser (DevTools) + uji tombol `Tab` dan `Enter` | **Terpenuhi pada Fitur #1–#3**; diuji ulang pada Fitur #4–#5 |
| 8 | **Teknis:** Navigasi Dasar | Pengguna dapat berpindah antarbagian dengan jelas | Seluruh bagian utama Fase 1 dapat dijangkau dan pengguna dapat kembali ke Beranda tanpa jalan buntu | Uji manual semua tautan dan tombol navigasi | **Terpenuhi pada Fitur #1–#3**; diuji ulang pada Fitur #4–#5 |
| 9 | **Teknis:** Privasi & Keamanan Data | Melindungi privasi pengguna pada Fase 1 | Jawaban refleksi tidak dikirim ke server mana pun dan hanya berada di memori sesi (tanpa `localStorage`/`sessionStorage`, termasuk saat i18n aktif); tidak ada pengumpulan data identitas | Periksa tab Network dan Application/Storage di DevTools selama mengisi refleksi dan saat beralih bahasa | **Terpenuhi pada Fitur #1–#3**; diuji ulang pada Fitur #4–#5 |
| 10 | **Rilis:** Build Vite & Deployment Netlify | Mempublikasikan aplikasi Fase 1 secara daring | `npm run build` berhasil tanpa galat; aplikasi dapat dibuka melalui tautan publik **Netlify** dan kriteria 1–9 tetap terpenuhi | Jalankan build lokal, lalu ulangi pengujian 1–9 pada tautan publik Netlify | **Build lokal lulus untuk Fitur #1–#3; Deployment Netlify belum dikerjakan** |

> [!NOTE]
> Angka target performa (misalnya waktu muat halaman dalam milidetik) **belum ditetapkan** karena belum ada dasar kebutuhan pengujian. Target dapat ditambahkan setelah versi pertama dapat diukur.

---

## G. Arsitektur Teknologi — Fase 1

| Teknologi | Fungsi dengan Bahasa Sederhana |
| :--- | :--- |
| **Vite** | Alat bantu pengembangan. Saat bekerja, Vite menjalankan server lokal yang otomatis memuat ulang halaman ketika file diubah. Saat siap terbit, Vite "merakit" (*build*) semua file menjadi versi statis siap pakai di folder `dist/`. |
| **HTML5** | Kerangka halaman: judul, paragraf, tombol, formulir, dan struktur semantik. |
| **CSS3** | Tampilan: warna, ukuran huruf, jarak, tata letak, dan penyesuaian ukuran layar. |
| **JavaScript ES Modules** | Cara memecah kode JavaScript menjadi banyak file kecil yang saling terhubung dengan `import` (mengambil) dan `export` (membagikan). |
| **Vanilla JavaScript** | JavaScript murni tanpa framework berat seperti React, Vue, atau Angular. |
| **Modular Frontend Architecture** | Cara menyusun kode sehingga setiap bagian (tampilan, data, logika) berada di file dan folder masing-masing. |
| **Netlify (DIKUNCI)** | Layanan hosting statis untuk mempublikasikan hasil *build* Vite (`dist/`) dari repository GitHub agar dapat diakses lewat tautan publik. |

### Mengapa Tanpa Framework Berat pada Fase 1?

1. Pengembang masih belajar. Memahami hubungan antar file, data, logika, dan tampilan lebih mudah tanpa lapisan framework tambahan.
2. Kebutuhan empat fitur inti MVP beserta Sistem Dwibahasa ID/EN (Fitur #5) dapat dipenuhi secara bersih dengan Vanilla JavaScript ES Modules tanpa menambah pustaka i18n atau framework berat.
3. Jumlah dependensi tetap sedikit sehingga proyek lebih ringan dan mudah dirawat.
4. Pemahaman dasar ini tetap berguna jika proyek suatu saat beralih ke framework.

### Perbandingan dengan Cara Lama (Satu File HTML)

| Cara Lama | Cara Baru (Fase 1) |
| :--- | :--- |
| Semua HTML, CSS, dan JavaScript dalam satu file | Dipisah ke banyak file sesuai tanggung jawabnya |
| Dibuka langsung dengan klik dua kali | Dijalankan melalui server pengembangan Vite |
| Sulit dirawat ketika file makin panjang | Setiap file pendek dan fokus pada satu tugas |
| Tidak ada proses *build* | Ada proses *build* Vite untuk publikasi di Netlify |

---

## H. Struktur Folder (Aktual dan Rancangan)

> [!IMPORTANT]
> **Status sinkronisasi v1.1:** Kerangka Vite, struktur modular `src/`, dan implementasi **Fitur #1, Fitur #2, serta Fitur #3** sudah **tersedia dan di-commit** pada repository lokal (`main`, 4 commit). Struktur untuk **Fitur #4** dan **Fitur #5 (`src/i18n/`)** masih berstatus **RENCANA (belum dibuat)** dan dipisahkan secara tegas pada diagram di bawah ini.

```text
platform-psikoedukasi/
│
├── RENCANA.md                          ← tersedia (dokumen perencanaan v1.1)
├── STATUS.md                           ← tersedia (catatan operasional proyek)
├── index.html                          ← tersedia (pintu masuk Vite, lang="id", memuat /src/main.js)
├── package.json                        ← tersedia (type: module, Vite ^8.4.0, skrip dev/build/preview)
├── package-lock.json                   ← tersedia (pengunci dependensi, Vite 8.4.2)
├── .gitignore                          ← tersedia (mengabaikan node_modules/ dan dist/)
├── node_modules/                       ← tersedia (dihasilkan npm install, diabaikan Git)
├── dist/                               ← tersedia (hasil build Vite produksi, diabaikan Git)
│
└── src/                                ← tersedia (arsitektur modular aktif)
    │
    ├── main.js                         ← tersedia (orkestrasi tampilan, navigasi, & state in-memory)
    │
    ├── styles/                         ← tersedia
    │   └── main.css                    ← tersedia (gaya terpadu responsif untuk Fitur #1–#3)
    │
    ├── data/                           ← tersedia
    │   ├── reflectionItems.js          ← tersedia (Fitur #2: 9 butir refleksi, 3 dimensi, skala 0–3)
    │   ├── psychoeducationCards.js     ← tersedia (Fitur #3: 3 kartu zona & 3 paket strategi dimensi)
    │   └── referencesData.js           ← [RENCANA — BELUM DIBUAT] (Fitur #4: data rujukan APA 7 & layanan bantuan)
    │
    ├── components/                     ← tersedia
    │   ├── HomeView.js                 ← tersedia (Fitur #1: Beranda & Disclaimer Etis)
    │   ├── ReflectionView.js           ← tersedia (Fitur #2: Alur Refleksi, Validasi, Ringkasan Skor)
    │   ├── PsychoeducationSection.js   ← tersedia (Fitur #3: Kartu Psikoedukasi, Coping, & Zona Lain)
    │   └── ReferenceHelpSection.js     ← [RENCANA — BELUM DIBUAT] (Fitur #4: Rujukan APA 7 & Kotak Layanan Bantuan)
    │
    ├── logic/                          ← tersedia
    │   ├── scoring.js                  ← tersedia (Fitur #2: hitung skor 0–27, 3 sub-skor, & zona)
    │   ├── scoring.test.js             ← tersedia (unit test node --test untuk scoring.js)
    │   ├── recommendation.js           ← tersedia (Fitur #3: rekomendasi deterministik zona & dimensi)
    │   └── recommendation.test.js      ← tersedia (unit test node --test untuk recommendation.js)
    │
    └── i18n/                           ← [RENCANA — BELUM DIBUAT] (Fitur #5: setelah Fitur #4 selesai)
        ├── id.js                       ← [RENCANA — BELUM DIBUAT] (kamus Bahasa Indonesia — default/fallback)
        └── en.js                       ← [RENCANA — BELUM DIBUAT] (kamus Bahasa Inggris)
```

> [!NOTE]
> **Ketertelusuran evolusi nama file (v1.0 → v1.1):** Pada rancangan awal v1.0, beberapa nama file draf seperti `variables.css`, `layout.css`, `components.css`, `assessmentData.js`, `psychoeducationData.js`, `HomeSection.js`, `AssessmentForm.js`, `ResultPanel.js`, `EducationCard.js`, `assessmentEngine.js`, dan `scoringEngine.js` masih bersifat perkiraan pra-inisialisasi. Pada implementasi aktual Fitur #1–#3, struktur empat folder modular (`styles/`, `data/`, `components/`, `logic/`) tetap dipertahankan secara utuh dengan penyederhanaan penamaan file aktual seperti tercantum di atas (serta penambahan file uji `scoring.test.js` dan `recommendation.test.js`). Struktur `src/` di atas selaras penuh dengan `STATUS.md` dan pemeriksaan direktori proyek aktual.

### H.1 Fungsi File di Root

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `RENCANA.md` | **Tersedia (v1.1)** | Acuan utama produk, keputusan resmi, standar kredibilitas ilmiah, ruang lingkup Fase 1, dan arsitektur |
| `STATUS.md` | **Tersedia** | Catatan operasional ringkas mengenai posisi terakhir proyek |
| `index.html` | **Tersedia** | Halaman HTML utama (`lang="id"`). Memuat `/src/main.js` melalui `<script type="module">` sebagai pintu masuk Vite |
| `package.json` | **Tersedia** | Identitas proyek Node.js (`"type": "module"`), dependensi pengembangan (`vite: ^8.4.0`), dan skrip `dev`, `build`, `preview` |
| `package-lock.json` | **Tersedia** | Pengunci versi dependensi aktual (`vite 8.4.2`) |
| `.gitignore` | **Tersedia** | Mengabaikan `node_modules/` dan `dist/` dari pencatatan Git |

### H.2 Fungsi Folder di `src/`

| Lokasi | Status | Tanggung Jawab | File Aktual / Rencana |
| :--- | :--- | :--- | :--- |
| `src/main.js` | **Tersedia** | Titik masuk aplikasi. Menghubungkan tampilan, navigasi, dan state in-memory sesi | `src/main.js` *(tersedia)* |
| `src/styles/` | **Tersedia** | Mengelola tampilan: warna, tipografi, tata letak responsif, dan gaya komponen | `main.css` *(tersedia; dapat dipecah bila berkembang pada Fitur #4–#5)* |
| `src/data/` | **Tersedia** *(sebagian rencana)* | Menyimpan data statis: butir refleksi, kartu psikoedukasi & strategi coping, serta kelak data rujukan APA 7 & layanan bantuan (`PERLU DIVERIFIKASI`). **Tidak berisi logika.** | `reflectionItems.js`, `psychoeducationCards.js` *(tersedia)*; `referencesData.js` *(rencana Fitur #4 — belum dibuat)* |
| `src/components/` | **Tersedia** *(sebagian rencana)* | Komponen antarmuka modular. Setiap file fokus pada bagian tampilan tertentu | `HomeView.js`, `ReflectionView.js`, `PsychoeducationSection.js` *(tersedia)*; `ReferenceHelpSection.js` *(rencana Fitur #4 — belum dibuat)* |
| `src/logic/` | **Tersedia** | Menangani perhitungan skor otomatis, rekomendasi psikoedukasi deterministik, serta unit test. **Tidak merakit tampilan secara langsung.** | `scoring.js`, `scoring.test.js`, `recommendation.js`, `recommendation.test.js` *(tersedia)* |
| `src/i18n/` | **Rencana (belum dibuat)** | Kamus terjemahan dwibahasa ID/EN dengan *key* konsisten dan *fallback* Bahasa Indonesia untuk Fitur #5 | `id.js`, `en.js` *(rencana Fitur #5 — belum dibuat)* |

### H.3 Kecukupan Arsitektur untuk 5 Fitur Fase 1

| Fitur Fase 1 | Modul Utama (Aktual / Rencana) | Status Implementasi |
| :--- | :--- | :--- |
| 1. Beranda & Disclaimer Etis | `src/components/HomeView.js`, `src/main.js`, `src/styles/main.css` | **Tersedia** (`949db44`) |
| 2. Modul Refleksi Mandiri Interaktif dengan Skor Otomatis | `src/components/ReflectionView.js`, `src/data/reflectionItems.js`, `src/logic/scoring.js`, `src/logic/scoring.test.js` | **Tersedia** (`9072a96`) |
| 3. Kartu Psikoedukasi & Strategi Coping Sesuai Skor | `src/components/PsychoeducationSection.js`, `src/data/psychoeducationCards.js`, `src/logic/recommendation.js`, `src/logic/recommendation.test.js` | **Tersedia** (`2d1443f`; penguatan sitasi APA 7: `PERLU DIVERIFIKASI`) |
| 4. Halaman Rujukan APA 7 & Kotak Layanan Bantuan | `src/components/ReferenceHelpSection.js`, `src/data/referencesData.js` *(nama final ditetapkan saat implementasi)* | **Rencana — belum dibuat** |
| 5. Sistem Dwibahasa Indonesia & Inggris (ID/EN) | `src/i18n/id.js`, `src/i18n/en.js`, integrasi tombol `ID \| EN` pada header & sinkronisasi `lang` | **Rencana — belum dibuat** *(setelah Fitur #4 selesai)* |

### H.4 Hubungan Antarbagian

```text
index.html (lang="id", disinkronkan via JS pada Fitur #5)
   └── memuat src/main.js
          ├── mengimpor styles/main.css
          ├── mengimpor components/*  ──► merakit tampilan & state in-memory
          │        ├── memanggil logic/* (scoring, recommendation)
          │        └── (rencana Fitur #5) membaca kamus teks dari i18n/id.js & i18n/en.js
          └── logic/*  ──► membaca data/*
```

### H.5 Folder dan File Opsional

| Item | Status | Keterangan |
| :--- | :--- | :--- |
| `vite.config.js` | **Belum dibuat (opsional)** | Hanya dibuat jika proyek memerlukan pengaturan khusus saat proses *build* Vite. |
| `netlify.toml` | **Belum dibuat (opsional)** | Hanya dibuat pada tahap konfigurasi deployment Netlify jika diperlukan pengaturan perintah *build* atau *redirect* secara tertulis di repository. |
| `public/` | **Belum dibuat (opsional)** | Untuk aset statis tambahan; saat ini ikon SVG telah disematkan langsung pada `index.html`. |
| `.gitignore` | **Tersedia** | Mengabaikan `node_modules/` dan `dist/` dari repository Git. |
| `node_modules/`, `dist/` | **Tersedia (otomatis)** | Dihasilkan oleh `npm install` dan `npm run build`. Tidak diubah secara manual. |

> [!NOTE]
> Inisialisasi proyek Vite telah selesai dan file contoh bawaan template telah dibersihkan serta digantikan dengan struktur modular aktual di atas. Tidak ada file untuk Fitur #4 maupun folder `src/i18n/` yang dibuat pada tahap revisi dokumentasi v1.1.

---

## I. Arsitektur Modular dan Aturan Kode

### I.1 Prinsip Utama

1. **Satu file, satu tanggung jawab utama.**
2. **Pisahkan tampilan, data, dan logika.**
3. **Hindari file JavaScript monolitik** (satu file raksasa yang berisi semua hal).
4. **Gunakan ES Modules** dengan `import` dan `export`.
5. **Konsisten dalam penamaan** file dan variabel.
6. **Hindari duplikasi kode.** Jika logika yang sama muncul dua kali atau lebih, jadikan fungsi bersama.
7. **Hindari dependensi yang tidak diperlukan.** Setiap paket baru harus punya alasan yang dicatat.
8. **Komentar hanya untuk logika penting**, terutama logika skor otomatis, pemetaan kartu edukasi, dan validasi.
9. **Setiap modul dapat dipahami secara mandiri.**
10. **Bertahap dan ramah pemula.** Satu fitur selesai dan diuji sebelum pindah ke fitur berikutnya.

### I.2 Konvensi Penamaan

| Jenis | Aturan | Contoh |
| :--- | :--- | :--- |
| File komponen | PascalCase (huruf awal setiap kata kapital) | `ResultPanel.js`, `ReferenceHelpSection.js` |
| File logika dan data | camelCase (kata pertama huruf kecil) | `scoringEngine.js`, `assessmentData.js` |
| File CSS | huruf kecil | `layout.css` |
| Variabel dan fungsi | camelCase, nama jelas dalam bahasa Inggris | `calculateScore`, `currentQuestionIndex` |
| Konstanta tetap | UPPER_SNAKE_CASE | `MAX_QUESTIONS` |
| Kelas CSS | huruf kecil dengan tanda hubung | `.result-panel`, `.education-card` |

> [!NOTE]
> Nama kode memakai bahasa Inggris agar konsisten dengan istilah pemrograman. **Teks yang tampil ke pengguna** pada implementasi Fitur #1–#3 memakai Bahasa Indonesia, dan pada implementasi **Fitur #5 (ID/EN)** akan dipisahkan ke kamus dwibahasa `src/i18n/id.js` (default/fallback) serta `src/i18n/en.js` agar tidak *hardcoded* di komponen.

### I.3 Contoh Pola Modul (Ilustrasi, Bukan File yang Dibuat)

```js
// Ilustrasi pola export/import — BUKAN kode yang dibuat pada tahap ini
// src/logic/validation.js
export function isAnswered(answer) {
  return answer !== null && answer !== undefined;
}

// src/components/AssessmentForm.js
import { isAnswered } from '../logic/validation.js';
```

### I.4 Aturan Khusus Skor Otomatis & Pemetaan Kartu

- Aturan skor otomatis dan aturan pemetaan ke kartu psikoedukasi harus **transparan, terdokumentasi, dan dapat ditelusuri**.
- Butir refleksi dan kartu psikoedukasi disimpan di `src/data/reflectionItems.js` dan `src/data/psychoeducationCards.js`, sedangkan logika hitung skor dan pemetaan deterministik berada di `src/logic/scoring.js` dan `src/logic/recommendation.js` (teruji melalui `scoring.test.js` dan `recommendation.test.js`).
- Pengelompokan skor hanya digunakan untuk memilih ringkasan edukatif dan kartu strategi coping yang relevan — **bukan** kategori diagnosis dan **tidak** mengklaim validitas psikometrik.
- Skema skor Fitur #2 dan pemetaan kartu Fitur #3 sudah diimplementasikan dan dikunci kontraknya; pada implementasi Fitur #5, state jawaban dan hasil skor wajib tetap terpisah dari teks terjemahan.
- Setiap perubahan aturan skor wajib dicatat di `STATUS.md`.

---

## J. Peta Pengembangan Proyek

### J.0 Tahap Dokumentasi & Penguncian Keputusan — SELESAI

| Langkah | Status |
| :--- | :--- |
| Penyusunan awal `RENCANA.md` dan `STATUS.md` | **Selesai** |
| Peninjauan dan persetujuan `RENCANA.md` oleh pengguna | **Selesai (Disetujui pengguna)** |
| Penguncian 4 keputusan resmi Fase 1 & pembaruan dokumen (`RENCANA.md` v1.0, `STATUS.md` ringkas) | **Selesai** |
| Revisi penyelarasan resmi `RENCANA.md` v1.1 (sinkronisasi status aktual, standar kredibilitas ilmiah & perluasan rujukan bantuan, penambahan Fitur #5 ID/EN) & pembaruan `STATUS.md` | **Selesai** |

### J.1 Fase 1 — Fondasi, 4 Fitur Inti MVP, Sistem Dwibahasa ID/EN, Git/GitHub, Build, Pengujian, dan Deployment Netlify

#### Urutan Wajib Roadmap Fase 1 (Ringkasan Linear)

1. **Fondasi proyek** (kerangka Vite, Git lokal, struktur folder modular) — **Selesai**.
2. **Fitur #1 — Beranda & Disclaimer Etis** — **Selesai** (commit `949db44`).
3. **Fitur #2 — Refleksi Mandiri Interaktif & Skor Otomatis** — **Selesai** (commit `9072a96`).
4. **Fitur #3 — Kartu Psikoedukasi & Strategi Coping** — **Selesai** (implementasi inti commit `2d1443f`; penguatan sitasi inline APA 7 menunggu verifikasi literatur).
5. **Fitur #4 — Rujukan APA 7 & Kotak Layanan Bantuan (Indonesia & Direktori Global)** — **Belum dikerjakan** *(didahului verifikasi sumber literatur & layanan bantuan resmi)*.
6. **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN)** — **Belum dikerjakan** *(wajib SETELAH Fitur #4 selesai & diverifikasi, dan SEBELUM deployment Netlify)*.
7. **Deployment ke Netlify** (termasuk publikasi GitHub, build final, & pengujian ulang) — **Belum dikerjakan**.

#### Rincian Langkah & Status Aktual Fase 1

| No. | Langkah | Keluaran yang Diharapkan / Aktual | Syarat Mulai | Status Aktual |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Inisialisasi proyek Vite, Git lokal, & struktur folder modular | `package.json`, `package-lock.json`, `index.html`, `.gitignore`, Vite `8.4.2`, repository Git lokal (`main`), folder `src/styles`, `src/data`, `src/components`, `src/logic` | `RENCANA.md` v1.0 disetujui | **Selesai** (Commit 1) |
| 2 | Implementasi **Fitur #1 — Beranda & Disclaimer Etis** | `HomeView.js`, beranda, disclaimer non-diagnosis, navigasi dasar, gaya *mobile-first* (`main.css`) | Langkah 1 selesai | **Selesai** (Commit 2: `949db44`) |
| 3 | Implementasi **Fitur #2 — Modul Refleksi Mandiri Interaktif & Skor Otomatis** | `ReflectionView.js`, `reflectionItems.js` (9 butir, 3 dimensi, skala 0–3), `scoring.js` (0–27, 3 zona), `scoring.test.js` (20/20 lulus), ringkasan non-diagnosis | Langkah 2 selesai | **Selesai** (Commit 3: `9072a96`) |
| 4 | Implementasi **Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor** | `PsychoeducationSection.js`, `psychoeducationCards.js` (3 zona + 3 paket dimensi), `recommendation.js`, `recommendation.test.js` (29/29 lulus), Bahan Bacaan Zona Lain (`previewZoneId`), uji browser & build lokal lulus | Langkah 3 selesai | **Selesai** (Commit 4: `2d1443f`; penguatan sitasi APA 7: `PERLU DIVERIFIKASI`) |
| 5 | **Verifikasi Pra-Implementasi Sumber APA 7 & Layanan Bantuan Resmi** *(Langkah berikutnya)* | Literatur terverifikasi (protokol 9 langkah + DOI `https://doi.org/[DOI-ASLI]` / aturan tanpa DOI) untuk Fitur #3 & #4; daftar layanan resmi Indonesia & direktori global lulus verifikasi 10 poin | `RENCANA.md` v1.1 selesai | **Belum dikerjakan** *(semua referensi & kontak: `PERLU DIVERIFIKASI`)* |
| 6 | Implementasi **Fitur #4 — Halaman Rujukan APA 7 & Kotak Layanan Bantuan** (serta integrasi sitasi inline APA 7 terverifikasi pada Fitur #3) | Halaman daftar pustaka APA 7 lengkap yang konsisten dengan sitasi inline Fitur #3 + Kotak Layanan Bantuan resmi Indonesia & direktori global terverifikasi | Langkah 5 selesai | **Belum dikerjakan** |
| 7 | Implementasi **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN)** | `src/i18n/id.js` & `en.js`, tombol header `ID \| EN`, sinkronisasi `lang`, glosarium istilah psikologi ID/EN, cakupan penuh 15 area teks, preservasi state in-memory, & lulus 10 kriteria pengujian i18n | **Langkah 6 (Fitur #4) selesai & diverifikasi** | **Belum dikerjakan** |
| 8 | Pengujian menyeluruh akhir & uji *build* Vite (`dist/`) | Seluruh kriteria Bagian F (Fitur #1–#5, responsivitas kedua bahasa, aksesibilitas, privasi in-memory) terverifikasi & `dist/` bersih | Langkah 7 selesai | **Belum dikerjakan** |
| 9 | Pengelolaan versi Git & publikasi repository ke **GitHub** | Riwayat commit rapi (termasuk checkpoint Fitur #4 & #5) dan repository daring di GitHub | Langkah 8 selesai & akun GitHub siap | **Belum dikerjakan** |
| 10 | Konfigurasi & publikasi **Live Deployment di Netlify** | Tautan publik aplikasi aktif di Netlify | Langkah 8–9 selesai | **Belum dikerjakan** |
| 11 | Pengujian ulang pada versi publik **Netlify** | Seluruh kriteria Bagian F (termasuk Fitur #4 & #5 ID/EN) terverifikasi di tautan publik | Langkah 10 selesai | **Belum dikerjakan** |

#### Status Checkpoint Git Lokal (`main`)

Berdasarkan riwayat perkembangan proyek yang dilaporkan dan catatan `STATUS.md`, repository Git lokal memiliki **empat commit** pada branch `main` dan berada dalam kondisi bersih setelah checkpoint Fitur #3:

| Urutan Commit | Cakupan Checkpoint | Hash Commit | Status |
| :--- | :--- | :--- | :--- |
| Commit 1 | Inisialisasi proyek (kerangka Vite, konfigurasi dasar, struktur fondasi) | *(Hash tidak tercatat pada konteks dokumen)* | **Selesai** |
| Commit 2 | **Fitur #1** — Beranda & Disclaimer Etis | `949db44` | **Selesai & di-commit** |
| Commit 3 | **Fitur #2** — Modul Refleksi Mandiri Interaktif & Skor Otomatis | `9072a96` | **Selesai & di-commit** |
| Commit 4 | **Fitur #3** — Kartu Psikoedukasi & Strategi Coping Sesuai Skor | `2d1443f` | **Selesai & di-commit** |

#### Ketetapan Layanan Deployment Fase 1 — NETLIFY (DIKUNCI)

- **Netlify** adalah layanan deployment resmi yang dikunci untuk Fase 1.
- Frontend dikembangkan dengan Vite dan hasil *build* (`dist/`) disiapkan untuk publikasi melalui Netlify yang terhubung ke repository GitHub, **setelah Fitur #4 dan Fitur #5 (ID/EN) selesai serta diuji**.
- Detail konfigurasi Netlify (perintah build, direktori publikasi, dan *redirect* bila dibutuhkan) dilakukan pada tahap implementasi (Langkah 10), bukan pada tahap dokumentasi ini.
- Layanan deployment tidak boleh diganti dengan layanan lain tanpa keputusan baru dari pengguna.

### J.2 Fase 2 — Database, Dashboard, dan Pengembangan Lanjutan

> [!IMPORTANT]
> Fase 2 **tidak dikerjakan** sebelum seluruh Fase 1 (4 fitur inti MVP + Fitur #5 Sistem Dwibahasa ID/EN) selesai, diuji, dan dipublikasikan di Netlify. Fase 2 tidak boleh memperumit implementasi Fase 1.

| No. | Langkah | Catatan |
| :--- | :--- | :--- |
| 1 | Pemilihan sistem database | Evaluasi berdasarkan kebutuhan, biaya, keamanan, dan kemudahan perawatan |
| 2 | Perancangan struktur data | Prinsip minimalisasi data (hanya data yang benar-benar diperlukan) |
| 3 | Pengelolaan identitas & autentikasi (registrasi/login, bila dibutuhkan) | Pertimbangkan mode anonim lebih dulu; akun hanya jika fitur memerlukannya |
| 4 | Penyimpanan hasil refleksi jangka panjang dengan persetujuan pengguna | Persetujuan eksplisit, transparan, dapat dicabut, dan tersedia opsi hapus data |
| 5 | Dashboard pengguna | Misalnya riwayat refleksi pribadi dari waktu ke waktu |
| 6 | Dashboard pengelola/administrator | Akses terbatas dan tercatat |
| 7 | Manajemen konten psikoedukasi berbasis admin | Memperbarui kartu edukasi, rujukan APA 7, dan kotak bantuan tanpa mengubah kode |
| 8 | Visualisasi data & pelaporan data agregat anonim | Hanya data teragregasi tanpa identitas pribadi |
| 9 | Pengembangan lanjutan opsional | Personalisasi lanjutan, kajian instrumen psikometrik tervalidasi (Bagian K.3), analitik pengguna dengan kontrol privasi, dan integrasi API eksternal bila ada kebutuhan nyata |
| 10 | Pengamanan dan pengelolaan akses data | Aturan akses, enkripsi, dan kebijakan privasi lengkap |

---

## K. Privasi, Etika, dan Keamanan Metodologis

Bagian ini **wajib dipatuhi** di seluruh fase.

### K.1 Prinsip Dasar

1. **Refleksi mandiri edukatif bukan alat diagnosis** dan tidak menggantikan asesmen maupun layanan psikolog profesional.
2. **Jangan mengklaim validitas psikometrik, reliabilitas, ketepatan diagnosis, penentuan kondisi klinis, atau klasifikasi gangguan psikologis** tanpa bukti ilmiah yang sesuai.
3. **Skor otomatis** hanya digunakan untuk memberikan gambaran edukatif berdasarkan jawaban dan aturan refleksi yang transparan dan dapat ditelusuri.
4. **Pengelompokan skor bukan kategori diagnosis.** Jangan membuat ambang skor seolah-olah telah tervalidasi secara klinis.
5. **Hasil refleksi dijelaskan sesuai batas kemampuannya** dengan bahasa yang tidak menghakimi.
6. **Strategi coping** bersifat edukatif, tidak mengklaim sebagai terapi individual, relevan dengan materi, dan memiliki dasar sumber APA 7 bila dikaitkan dengan klaim ilmiah.
7. **Perlindungan data:** terapkan prinsip minimalisasi data, transparansi, persetujuan pengguna, keamanan penyimpanan, dan hak penghapusan data apabila penyimpanan diterapkan di Fase 2.
8. **Informasi bantuan profesional** disusun secara bertanggung jawab dan hanya memakai informasi yang terverifikasi.

### K.2 Kebijakan Data pada Fase 1

| Aspek | Kebijakan Fase 1 |
| :--- | :--- |
| Database & backend | Tidak ada (direncanakan pada Fase 2) |
| Akun pengguna | Tidak ada |
| Pengiriman jawaban ke server | Tidak ada. Seluruh pengolahan refleksi dilakukan di browser pengguna |
| Penyimpanan jawaban | Hanya di memori (**in-memory**) selama sesi berjalan. Dilarang menyimpan jawaban ke `localStorage` atau `sessionStorage` — termasuk untuk mendukung pengalih bahasa Fitur #5 (ID/EN). Jika kelak di Fase 2 ada penyimpanan permanen, alasan, cakupan, persetujuan, dan tombol hapus data wajib dirancang eksplisit |
| Data identitas | Tidak diminta (nama, NIM, email, nomor telepon tidak dikumpulkan) |
| Analitik/pelacakan pihak ketiga | Tidak dipasang pada MVP |

### K.3 Ketentuan Rubrik Skor Otomatis (Fase 1) & Pedoman Instrumen Tervalidasi (Fase Lanjutan)

#### 1. Aturan Fase 1 — Refleksi Mandiri Edukatif (DIKUNCI)

- Setiap jawaban memiliki nilai berdasarkan aturan yang **transparan dan terdokumentasi**.
- Perhitungan di `src/logic/scoring.js` dan pemetaan di `src/logic/recommendation.js` **dapat ditelusuri** langkah demi langkah, deterministik, dan teruji melalui unit test (`scoring.test.js` dan `recommendation.test.js`).
- Interpretasi dan pengelompokan skor hanya untuk memetakan ringkasan edukatif dan kartu strategi coping, **bukan** kategori diagnosis atau ambang klinis.
- **Status saat ini:** Rubrik skor Fitur #2 (9 butir, 3 dimensi `academic`, `energy`, `focus`, skala 0–3, total 0–27, tiga zona edukatif) dan aturan pemetaan Fitur #3 telah diimplementasikan pada commit `9072a96` dan `2d1443f`.
- **Pemisahan Etis Tegas Fitur #2 dan Fitur #3 (v1.1):** Status Fitur #2 tetap dikunci sebagai **OPSI 2 — REFLEKSI MANDIRI EDUKATIF, NON-DIAGNOSIS**. Kesembilan butir refleksi, sistem skoring, sub-skor, dan zona refleksi bukan alat diagnosis psikologis, bukan instrumen psikometri terstandar, tidak boleh diklaim tervalidasi hanya karena Fitur #3 memiliki sitasi ilmiah, tidak boleh dianggap memiliki norma populasi, dan tidak boleh digunakan untuk menetapkan diagnosis burnout atau gangguan mental. Sitasi ilmiah pada Fitur #3 hanya mendukung konsep teori dan strategi coping edukatif, bukan mengesahkan instrumen refleksi Fitur #2.

#### 2. Pedoman Fase Lanjutan — Daftar Periksa Kelayakan Instrumen Psikometrik (Tidak Dipakai pada Fase 1)

Daftar periksa berikut **tidak berlaku untuk implementasi MVP Fase 1** (karena Fase 1 dikunci pada Opsi 2), namun dipertahankan sebagai pengaman metodologis jika proyek pada fase lanjutan mempertimbangkan instrumen psikometrik tervalidasi:

| Aspek | Pertanyaan Pemeriksaan |
| :--- | :--- |
| Sumber asli | Siapa penyusunnya, di mana dipublikasikan, dan apakah publikasi aslinya dapat diakses? |
| Tujuan pengukuran | Apa yang diukur? Apakah sesuai dengan stres atau burnout akademik? |
| Validitas & reliabilitas | Bukti penelitian apa yang menunjukkan validitas dan konsistensi pengukurannya? |
| Kesesuaian populasi & adaptasi | Apakah diuji pada mahasiswa dan tersedia adaptasi Bahasa Indonesia yang teruji? |
| Hak penggunaan/lisensi | Apakah boleh dipakai di aplikasi web publik? Apakah berbayar atau perlu izin tertulis? |
| Skoring dan interpretasi | Apakah aturan skoring dan interpretasi tersedia resmi dari sumber? |

> [!NOTE]
> Catatan penelusuran awal untuk fase lanjutan (belum diverifikasi dan **tidak dipakai** di Fase 1): literatur burnout mahasiswa (seperti turunan *Maslach Burnout Inventory* versi mahasiswa, *Copenhagen Burnout Inventory* versi pelajar, *Oldenburg Burnout Inventory* versi pelajar), stres umum (*Perceived Stress Scale*), serta skala stres akademik berbahasa Indonesia. Tidak ada satu pun yang dipilih atau diverifikasi saat ini.

### K.4 Aturan Penulisan Hasil, Materi, dan Strategi Coping

- Hindari frasa diagnosis ("Anda mengalami...", "Anda menderita...", "Anda positif burnout...").
- Gunakan bahasa deskriptif-reflektif ("Ringkasan refleksi Anda menunjukkan...", "Jawaban Anda menggambarkan...").
- Tampilkan keterbatasan hasil non-diagnosis pada setiap tampilan ringkasan skor.
- Pastikan strategi coping ditulis sebagai langkah awal edukatif umum, bukan terapi individual.
- Sediakan arahan kapan perlu mempertimbangkan bantuan tenaga profesional.

### K.5 Kotak Layanan Bantuan dan Direktori Rujukan (`PERLU DIVERIFIKASI`)

- Status resmi seluruh nama layanan dan rincian kontak spesifik pada dokumen v1.1 adalah **`PERLU DIVERIFIKASI`**.
- **Cakupan layanan bantuan yang direncanakan pada Fitur #4:**
  1. Layanan resmi Indonesia.
  2. Direktori rujukan global yang terverifikasi.
  3. Sumber bantuan yang relevan dengan kebutuhan dukungan psikologis.
  4. Sumber bantuan yang dapat diakses sesuai lokasi pengguna.
- **Kewajiban Verifikasi 10 Poin** sebelum suatu layanan boleh ditampilkan pada aplikasi:
  1. Nama resmi lembaga atau layanan.
  2. Otoritas atau pengelola layanan.
  3. Negara atau wilayah cakupan.
  4. Jenis bantuan yang disediakan.
  5. Kriteria pengguna atau kelayakan akses.
  6. Nomor telepon, alamat, atau kanal kontak resmi.
  7. Jam operasional apabila tersedia.
  8. Status layanan yang masih aktif.
  9. Sumber resmi yang digunakan untuk verifikasi.
  10. Tanggal pemeriksaan terakhir.
- **Ketentuan Khusus Direktori Rujukan Global:**
  - Pastikan direktori benar-benar dikelola lembaga yang kredibel dan dapat dipercaya.
  - Nyatakan cakupan geografisnya secara eksplisit dan jelas.
  - Jangan menganggap semua layanan global tersedia atau dapat diakses bagi pengguna di Indonesia.
  - Jelaskan batas geografis serta ketentuan aksesnya secara transparan.
  - **Jangan menyajikan direktori umum sebagai layanan darurat lokal.**
- **Larangan Mutlak:** Dilarang mengarang nama layanan, nomor telepon, nomor WhatsApp, alamat lembaga, jam operasional, tautan, atau identitas tenaga profesional — termasuk larangan membuat contoh kontak fiktif yang dapat disalahartikan sebagai data nyata.
- Sebelum verifikasi selesai, desain antarmuka hanya boleh menampilkan arahan umum (misalnya menyarankan menghubungi layanan konseling kampus, fasilitas kesehatan terdekat, atau tenaga psikologi berizin) disertai keterangan bahwa daftar kontak layanan resmi sedang menunggu verifikasi.

---

## L. Sumber dan Rujukan Materi (APA 7)

> [!IMPORTANT]
> **KEPUTUSAN 3 — DIKUNCI (Diperkuat pada v1.1):** Seluruh rujukan ilmiah, sitasi inline, verifikasi DOI, dan daftar pustaka pada Fitur #3 dan Fitur #4 wajib memenuhi standar kredibilitas ilmiah global dengan format **APA Style Edisi ke-7 (APA 7th Edition)**.

### L.1 Standar Wajib Kredibilitas Ilmiah untuk Fitur #3 dan Fitur #4

#### 1. Cakupan Standar Akademik Fitur #3 (Kartu Psikoedukasi & Strategi Coping)

1. Setiap konsep teoretis yang disajikan pada kartu psikoedukasi harus terhubung dengan **sitasi inline APA 7**.
2. Setiap strategi coping harus memiliki dukungan literatur yang relevan langsung dengan strategi yang dijelaskan.
3. Sitasi harus benar-benar mendukung klaim atau strategi yang dirujuk.
4. Dilarang memilih referensi hanya karena judulnya tampak berkaitan.
5. Hindari penggunaan satu sitasi umum untuk mendukung banyak klaim yang tidak berhubungan.
6. Sumber harus berasal dari jurnal *peer-reviewed* atau sumber akademik/institusional resmi yang kredibel.
7. Utamakan literatur yang relevan, dapat ditelusuri, dan memiliki informasi bibliografis yang lengkap serta jelas.
8. Gunakan literatur internasional apabila relevan dan tersedia.
9. Bedakan secara tegas antara **temuan penelitian** dan **rekomendasi edukatif**.
10. **Jangan menyamakan keberadaan sitasi dengan bukti bahwa suatu strategi pasti efektif untuk semua mahasiswa.**

#### 2. Standar Sitasi APA 7 (Konsistensi Fitur #3 dan Fitur #4)

- Gunakan format sitasi dalam teks (*inline citation*) APA 7 secara konsisten pada materi Fitur #3.
- Cantumkan entri referensi lengkap pada daftar pustaka di halaman Fitur #4.
- Pastikan korespondensi penuh antara sitasi inline dan daftar pustaka: setiap sumber yang disitasi wajib memiliki entri daftar pustaka, dan setiap entri daftar pustaka wajib benar-benar digunakan atau dijelaskan relevansinya.
- Dilarang menggunakan sitasi sekunder seolah-olah membaca sumber primer.

#### 3. Verifikasi DOI dan Aturan Sumber Tanpa DOI

Setiap DOI yang dicantumkan wajib memenuhi enam syarat:

1. Berasal dari publikasi yang benar-benar ada.
2. Sesuai dengan judul publikasi.
3. Sesuai dengan nama penulis.
4. Sesuai dengan tahun publikasi.
5. Dapat ditelusuri melalui layanan DOI resmi atau metadata penerbit.
6. Tidak dibuat berdasarkan perkiraan atau pola penulisan DOI.

Gunakan DOI dalam format URL resmi:

`https://doi.org/[DOI-ASLI]`

**Aturan Sumber Tanpa DOI:**

Tidak semua sumber akademik resmi memiliki DOI. Apabila suatu sumber memang tidak memiliki DOI:

- Dilarang mengarang atau memaksakan DOI palsu hanya untuk memenuhi format daftar pustaka.
- Catat `DOI tidak tersedia` apabila diperlukan.
- Gunakan URL resmi atau identitas publikasi yang dapat diverifikasi.
- Pastikan sumber tersebut tetap memenuhi standar otoritas akademik.

#### 4. Protokol Verifikasi Sumber 9 Langkah (Tahap Pra-Implementasi & Implementasi)

Sebelum suatu sumber digunakan pada Fitur #3 atau Fitur #4, pengembang wajib memverifikasi langsung:

1. Keberadaan publikasi.
2. Identitas penulis atau lembaga.
3. Tahun publikasi.
4. Judul asli.
5. Nama jurnal atau institusi penerbit.
6. Status *peer-reviewed* apabila relevan.
7. DOI (`https://doi.org/[DOI-ASLI]`) atau URL resmi.
8. Kesesuaian isi sumber dengan klaim atau strategi yang didukung.
9. Kelayakan sumber untuk konteks mahasiswa dan psikologi.

Utamakan **sumber primer** serta halaman penerbit atau repositori institusi resmi. Apabila metadata berbeda antara beberapa sumber, tandai perbedaan tersebut dan jangan memilih informasi secara sembarang. Sumber yang belum lulus verifikasi langsung **tidak boleh** disajikan sebagai referensi final.

#### 5. Pemisahan Etis dengan Fitur #2

Penguatan standar sitasi ilmiah pada Fitur #3 dan daftar pustaka pada Fitur #4 **tidak mengubah** status Fitur #2 (**Opsi 2 — Refleksi Mandiri Edukatif, Non-Diagnosis**). Sembilan butir refleksi, sistem skoring, sub-skor, dan zona pada Fitur #2 tidak boleh diklaim tervalidasi secara psikometrik atau memiliki norma populasi hanya karena materi psikoedukasi pada Fitur #3 bersumber dari literatur ilmiah.

### L.2 Format Pencatatan Rujukan (Templat APA 7)

| ID | Sitasi Dalam Teks (APA 7) | Entri Daftar Pustaka (APA 7) | DOI (`https://doi.org/[DOI-ASLI]`) / URL Resmi | Dipakai pada Fitur / Kartu | Status Verifikasi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| R-001 | — | — | — | — | `PERLU DIVERIFIKASI` |

### L.3 Status Referensi dan Kontak Layanan pada Dokumen v1.1

> [!NOTE]
> **`RENCANA.md` versi 1.1 merupakan dokumen perencanaan, bukan implementasi Fitur #4.**
> - Semua daftar pustaka spesifik tetap berstatus **`PERLU DIVERIFIKASI`**.
> - Semua nama layanan bantuan dan rincian kontak spesifik (Indonesia maupun direktori global) tetap berstatus **`PERLU DIVERIFIKASI`**.
> - Dokumen ini sengaja tidak mengisi nama penulis, tahun, judul jurnal, DOI, nomor telepon, alamat, maupun contoh referensi/kontak fiktif yang dapat disalahartikan sebagai data nyata. Pengumpulan dan verifikasi resmi dilaksanakan pada tahap pra-implementasi Fitur #4.

---

## M. Risiko dan Mitigasi

| No. | Risiko | Dampak | Strategi Pencegahan | Prioritas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Salah tafsir refleksi mandiri sebagai alat diagnosis atau instrumen tervalidasi | Pengguna merasa didiagnosis; pelanggaran etika metodologis | Disclaimer non-diagnosis di Beranda & Hasil; larangan klaim psikometrik; tinjauan bahasa (Bagian K.4) | Tinggi |
| 2 | Kesalahan perhitungan skor otomatis atau pemetaan kartu | Ringkasan dan kartu edukasi tidak cocok dengan jawaban | Logika dipisah di `scoring.js` & `recommendation.js`; data di `reflectionItems.js` & `psychoeducationCards.js`; teruji lewat unit test `scoring.test.js` & `recommendation.test.js` | Tinggi |
| 3 | Interpretasi hasil berlebihan atau saran coping bernada terapi | Pengguna cemas atau menganggap saran sebagai terapi individual | Aturan bahasa tidak menghakimi; keterangan bahwa strategi coping bersifat edukatif umum; pemisahan etis Fitur #2 & #3 | Tinggi |
| 4 | Kebocoran data pribadi | Pelanggaran privasi pengguna | Fase 1 tanpa database, tanpa pengiriman server, tanpa `localStorage` (termasuk pada Fitur #5 i18n), tanpa pengumpulan identitas; verifikasi lewat DevTools | Tinggi |
| 5 | Kontak bantuan fiktif, tidak aktif, atau salah cakupan geografis pada Kotak Layanan Bantuan | Risiko keselamatan pengguna dan informasi menyesatkan | Kunci status `PERLU DIVERIFIKASI`; protokol verifikasi 10 poin (layanan resmi Indonesia & direktori global); batas geografis jelas; larangan menyajikan direktori umum sebagai darurat lokal | Tinggi |
| 6 | Rujukan APA 7 tidak akurat, DOI palsu, atau sitasi tidak relevan | Konten salah; kredibilitas platform turun | Standar kredibilitas ilmiah Bagian L: protokol verifikasi 9 langkah, verifikasi DOI resmi (`https://doi.org/[DOI-ASLI]`) & aturan sumber tanpa DOI, korespondensi sitasi–daftar pustaka | Tinggi |
| 7 | Melebarnya ruang lingkup Fase 1 (*scope creep*) | Proyek makin rumit dan Fase 1 tertunda | Kunci ruang lingkup Fase 1 pada 4 fitur inti MVP + Fitur #5 ID/EN (Bagian E); pindahkan fitur tambahan lain ke Fase 2 | Tinggi |
| 8 | Kompleksitas kode bagi pemula | Pengembangan terhambat; kode sulit dirawat | Struktur modular sederhana; tanpa framework berat; satu fitur diuji sebelum pindah fitur berikutnya | Sedang |
| 9 | Ketergantungan pada paket pihak ketiga yang tidak perlu | Kerusakan saat paket berubah; risiko keamanan | Dependensi minimum; setiap paket baru wajib dicatat alasannya | Sedang |
| 10 | Kendala biaya atau konfigurasi layanan hosting Netlify | Publikasi tertunda atau terhenti | Periksa ketentuan paket gratis Netlify terbaru sebelum publikasi; siapkan uji *build* Vite lokal lebih dulu | Sedang |
| 11 | Kehilangan konteks antarsesi pengembangan | Keputusan berulang atau saling bertentangan | Baca `RENCANA.md` dan `STATUS.md` di awal sesi; jaga `STATUS.md` tetap ringkas dan akurat | Sedang |
| 12 | Pelanggaran hak cipta atau lisensi sumber | Masalah hukum dan etika | Gunakan sumber yang jelas status aksesnya; parafrasa dengan sitasi APA 7; tidak memakai instrumen berlisensi tanpa izin | Tinggi |
| 13 | Terjemahan psikologi tidak tepat atau hilangnya state saat ganti bahasa (`ID \| EN`) | Makna non-diagnostik melenceng; jawaban/skor pengguna hilang | Glosarium istilah psikologi ID/EN; pemisahan state in-memory dari teks terjemahan; kesetaraan *key* `id.js`/`en.js`; 10 kriteria pengujian Fitur #5 | Tinggi |

---

## N. Keputusan Resmi dan Teknis yang Harus Dipertahankan

> **Status:** `RENCANA.md` **v1.1 — PENYELARASAN RESMI FASE 1** (melanjutkan persetujuan v1.0). Seluruh ketetapan di bawah ini menjadi pedoman wajib setiap sesi pengembangan berikutnya.

### N.1 Keputusan Resmi Fase 1 (DIKUNCI — Diselaraskan pada v1.1)

1. **Jenis Asesmen — DIKUNCI:** **Opsi 2 — Refleksi Mandiri Edukatif dengan Disclaimer Non-Diagnosis** (9 butir refleksi, skor, sub-skor, dan zona pada Fitur #2 bersifat edukatif transparan, bukan diagnosis, bukan instrumen psikometri terstandar, tanpa norma populasi, serta terpisah secara etis dari sitasi ilmiah Fitur #3).
2. **Layanan Deployment — DIKUNCI:** **Netlify** (untuk publikasi hasil *build* Vite pada Fase 1 setelah Fitur #4 dan Fitur #5 selesai serta diuji).
3. **Gaya Sitasi & Kredibilitas Ilmiah — DIKUNCI (Diperkuat v1.1):** **APA Style Edisi ke-7 (APA 7th Edition)** beserta protokol verifikasi 9 langkah, verifikasi DOI resmi (`https://doi.org/[DOI-ASLI]`) dan aturan sumber tanpa DOI untuk Fitur #3 dan #4, serta perluasan Fitur #4 mencakup layanan resmi Indonesia dan direktori global terverifikasi (protokol 10 poin; saat ini seluruh referensi dan kontak tetap `PERLU DIVERIFIKASI`).
4. **Ruang Lingkup Fase 1 — DIKUNCI (Diperluas Resmi v1.1):** Empat fitur inti MVP tetap dipertahankan, ditambah **Fitur #5 — Sistem Dwibahasa Indonesia & Inggris (ID/EN)** sebelum deployment Netlify:
   - Fitur #1: Beranda & Disclaimer Etis *(Selesai — `949db44`)*.
   - Fitur #2: Modul Refleksi Mandiri Interaktif dengan Skor Otomatis *(Selesai — `9072a96`)*.
   - Fitur #3: Kartu Psikoedukasi & Strategi Coping Sesuai Skor *(Implementasi inti selesai — `2d1443f`; penguatan sitasi APA 7: `PERLU DIVERIFIKASI`)*.
   - Fitur #4: Halaman Rujukan APA 7 & Kotak Layanan Bantuan — Indonesia & Direktori Global *(Belum dikerjakan; referensi & kontak: `PERLU DIVERIFIKASI`)*.
   - Fitur #5: Sistem Dwibahasa Indonesia & Inggris (ID/EN) dengan arsitektur modular `src/i18n/` dan preservasi state in-memory *(Belum dikerjakan; dikerjakan setelah Fitur #4 selesai & sebelum Netlify)*.

### N.2 Keputusan Arsitektur dan Alur Kerja (Disetujui Pengguna)

1. **Vite** sebagai fondasi proyek Fase 1.
2. **HTML5, CSS3, dan Vanilla JavaScript ES Modules.**
3. **Tanpa framework berat** (React, Vue, Angular, dan sejenisnya) maupun pustaka i18n tambahan pada Fase 1 apabila Vanilla JavaScript memadai.
4. **Struktur modular** dengan pemisahan `styles`, `data`, `components`, `logic`, serta rencana `i18n` (`id.js`, `en.js`) untuk Fitur #5.
5. **Fokus MVP** pada stres dan burnout akademik mahasiswa.
6. **Git, GitHub, Build, Pengujian, dan Deployment Netlify** termasuk dalam Fase 1.
7. **Database, Dashboard, dan fitur lanjutan** berada pada Fase 2.
8. **Pengembangan bertahap** yang ramah pemula.
9. **Dokumentasi** (`RENCANA.md` dan `STATUS.md`) menjadi sumber memori utama proyek.

### N.3 Kebutuhan Desain dan Keputusan Operasional yang Masih Terbuka

Keputusan resmi di N.1 sudah dikunci. Status hal operasional berikut disinkronkan per v1.1:

| No. | Hal Operasional / Desain | Status (v1.1) | Kapan Diperlukan |
| :--- | :--- | :--- | :--- |
| 1 | Rincian 9 butir refleksi, rubrik skor otomatis (`0–27`), dan aturan pemetaan kartu edukasi (non-klinis) | **Selesai diimplementasikan** (`9072a96`, `2d1443f`) | Sudah aktif pada Fitur #2 & #3 |
| 2 | Pengumpulan & verifikasi daftar rujukan ilmiah APA 7 + DOI resmi (protokol 9 langkah) | **`PERLU DIVERIFIKASI`** | Pra-implementasi Fitur #4 & penguatan sitasi inline Fitur #3 |
| 3 | Verifikasi sumber resmi layanan bantuan Indonesia & direktori global (protokol 10 poin) | **`PERLU DIVERIFIKASI`** | Pra-implementasi Fitur #4 |
| 4 | Penyusunan glosarium istilah psikologi ID/EN & struktur *key* `src/i18n/id.js`–`en.js` | **Belum dikerjakan** | Setelah Fitur #4 selesai (untuk Fitur #5) |
| 5 | Identitas visual & tata letak responsif (`320×640` & `1280×800`) | **Diterapkan pada Fitur #1–#3** (`src/styles/main.css`) | Dilanjutkan konsisten & diuji ulang pada Fitur #4–#5 serta pra-rilis Netlify |
| 6 | Pilihan sistem database dan arsitektur Fase 2 | **Belum ditetapkan** | Dibahas pada Fase 2 |

Perubahan terhadap keputusan yang sudah dikunci wajib disetujui secara eksplisit oleh pengguna dan dicatat di dokumen ini.

---

## O. Non-Goals / Di Luar Ruang Lingkup MVP

Hal berikut **bukan target Fase 1**:

1. Database dan penyimpanan hasil refleksi jangka panjang.
2. Dashboard pengguna dan dashboard administrator.
3. Registrasi, login, pengelolaan akun, atau sistem autentikasi kompleks.
4. Backend khusus (server aplikasi sendiri).
5. Manajemen konten berbasis admin.
6. Personalisasi lanjutan.
7. Analitik pengguna skala besar dan pelaporan data agregat.
8. Integrasi API atau layanan eksternal yang belum memiliki kebutuhan nyata.
9. Fitur di luar cakupan resmi Fase 1 (4 fitur inti MVP + Fitur #5 Sistem Dwibahasa ID/EN), misalnya forum, chat, atau konsultasi daring.
10. **Diagnosis psikologis, pengukuran klinis, atau layanan terapi** dalam bentuk apa pun (terlarang di semua fase).

Item nomor 1–9 dapat dievaluasi kembali pada Fase 2 atau pengembangan lanjutan setelah Fase 1 selesai dan diuji.

---

## Lampiran: Glosarium Istilah untuk Pemula

| Istilah | Arti Singkat |
| :--- | :--- |
| MVP | Versi paling sederhana dari produk yang sudah bisa dipakai dan diuji |
| Disclaimer | Pernyataan resmi mengenai batas fungsi dan tanggung jawab platform (misalnya: bukan alat diagnosis) |
| Strategi Coping | Cara atau upaya yang dilakukan seseorang untuk mengelola tekanan atau tuntutan yang dihadapi |
| Frontend | Bagian aplikasi yang dilihat dan dipakai pengguna di browser |
| Backend | Bagian aplikasi di server yang mengolah dan menyimpan data |
| Build | Proses merakit kode menjadi file statis siap terbit (di folder `dist/`) |
| Dependensi | Paket kode buatan pihak lain yang dipakai proyek |
| ES Modules | Cara memecah JavaScript menjadi banyak file dengan `import` dan `export` |
| Komponen | Bagian tampilan yang dapat dipakai ulang, misalnya kartu edukasi atau panel hasil |
| Responsif | Tampilan yang menyesuaikan berbagai ukuran layar perangkat |
| Repository | Tempat penyimpanan kode beserta riwayat perubahannya |
| Commit | Satu catatan perubahan yang disimpan di Git |
| Deployment | Proses menerbitkan aplikasi agar dapat diakses melalui tautan publik |
| Validitas | Sejauh mana sebuah alat ukur psikometrik benar-benar mengukur hal yang dimaksud |
| Reliabilitas | Sejauh mana sebuah alat ukur psikometrik memberi hasil yang konsisten |
| Psikoedukasi | Penyampaian informasi psikologis secara edukatif agar seseorang memahami kondisi dan langkah awal penanganannya |
| DOI | *Digital Object Identifier*, pengenal permanen resmi untuk publikasi ilmiah dalam format tautan `https://doi.org/[DOI-ASLI]` |
| i18n | *Internationalization*, rancangan arsitektur agar antarmuka aplikasi dapat disajikan dalam lebih dari satu bahasa (seperti ID dan EN) |

---

*Akhir dokumen `RENCANA.md` (v1.1 — Revisi Penyelarasan Resmi Fase 1). Posisi terakhir proyek dicatat secara ringkas di `STATUS.md`.*
