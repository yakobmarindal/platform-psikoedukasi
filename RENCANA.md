# RENCANA PENGEMBANGAN PLATFORM PSIKOEDUKASI DAN ASESMEN MANDIRI

> **Status dokumen:** v1.0 — **SUDAH DISETUJUI PENGGUNA** (empat keputusan resmi Fase 1 telah **DIKUNCI**).
> **Tanggal disusun:** 10 Desember 2026 · **Terakhir diperbarui:** 10 Desember 2026
> **Pasangan dokumen:** `STATUS.md` (catatan operasional posisi terakhir proyek)

Dokumen ini adalah **sumber utama keputusan produk, ruang lingkup MVP, dan arsitektur teknis** proyek `platform-psikoedukasi`. Setiap sesi pengembangan berikutnya wajib membaca dokumen ini lebih dulu, lalu membaca `STATUS.md` untuk mengetahui posisi terakhir pekerjaan.

---

## Daftar Isi

- [A. Identitas dan Ringkasan Proyek](#a-identitas-dan-ringkasan-proyek)
- [B. Latar Belakang dan Permasalahan](#b-latar-belakang-dan-permasalahan)
- [C. Visi dan Tujuan Produk](#c-visi-dan-tujuan-produk)
- [D. Target Pengguna dan User Journey](#d-target-pengguna-dan-user-journey)
- [E. Ruang Lingkup MVP & Pengendalian Perubahan](#e-ruang-lingkup-minimum-viable-product-mvp--pengendalian-perubahan)
- [F. MVP Acceptance Criteria](#f-mvp-acceptance-criteria)
- [G. Arsitektur Teknologi — Fase 1](#g-arsitektur-teknologi--fase-1)
- [H. Rancangan Struktur Folder](#h-rancangan-struktur-folder)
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
| Tahapan pengembangan | Fase 1: Frontend MVP (4 fitur inti), Git & GitHub, Build, Pengujian, Deployment Netlify. Fase 2: Database, Dashboard, dan pengembangan lanjutan |
| Status rencana | **SUDAH DISETUJUI PENGGUNA** |

### Ringkasan Empat Keputusan Resmi Fase 1 (DIKUNCI)

| No. | Keputusan | Ketetapan Resmi | Status |
| :--- | :--- | :--- | :--- |
| 1 | Jenis Asesmen | **Opsi 2 — Refleksi Mandiri Edukatif dengan Disclaimer Non-Diagnosis** | **DIKUNCI** |
| 2 | Layanan Deployment | **Netlify** | **DIKUNCI** |
| 3 | Gaya Sitasi | **APA Style Edisi ke-7 (APA 7th Edition)** | **DIKUNCI** |
| 4 | Ruang Lingkup MVP Fase 1 | **Tepat 4 Fitur Inti:** (1) Beranda & Disclaimer Etis, (2) Modul Refleksi Mandiri Interaktif dengan Skor Otomatis, (3) Kartu Psikoedukasi & Strategi Coping Sesuai Skor, (4) Halaman Rujukan APA 7 & Kotak Layanan Bantuan *(Perlu Diverifikasi)* | **DIKUNCI** |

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
| Data yang perlu diteliti | Sumber resmi layanan bantuan profesional yang valid dan aktif | **Perlu diverifikasi** |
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
4. Menyediakan **Halaman Rujukan APA 7 & Kotak Layanan Bantuan** agar sumber materi dapat ditelusuri dan informasi bantuan profesional dapat diperbarui setelah diverifikasi.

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
2. Pengguna dapat menyelesaikan alur keempat fitur inti: Beranda & Disclaimer Etis → Modul Refleksi Mandiri Interaktif → Ringkasan Skor & Kartu Psikoedukasi/Strategi Coping → Halaman Rujukan APA 7 & Kotak Layanan Bantuan.
3. Perhitungan skor otomatis dan pemetaan ke kartu edukasi mengikuti aturan transparan yang terdokumentasi dan diuji dengan contoh jawaban, tanpa klaim diagnosis atau validitas psikometrik.
4. Seluruh materi yang memuat klaim ilmiah dilengkapi rujukan terverifikasi dengan format **APA edisi ke-7**, dan Kotak Layanan Bantuan tetap berstatus **PERLU DIVERIFIKASI** sampai sumber resminya benar-benar diperiksa.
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

### D.3 Rancangan Alur Penggunaan (Selaras dengan 4 Fitur Inti MVP)

> [!NOTE]
> Alur di bawah ini adalah **rancangan produk**. Aplikasi **belum dibuat**.

| No. | Langkah Pengguna | Fitur Inti MVP | Komponen / Modul Rancangan |
| :--- | :--- | :--- | :--- |
| 1 | Membuka platform, membaca pengantar, tujuan, topik stres & burnout akademik, serta disclaimer etis non-diagnosis | **Fitur 1:** Beranda & Disclaimer Etis | `HomeSection.js`, `Header.js` |
| 2 | Menuju modul refleksi dan menyatakan memahami disclaimer non-diagnosis | **Fitur 1 → Fitur 2** | `Navigation.js`, `AssessmentForm.js` |
| 3 | Mengisi pertanyaan refleksi mandiri (sistem memvalidasi input) | **Fitur 2:** Modul Refleksi Mandiri Interaktif dengan Skor Otomatis | `AssessmentForm.js`, `validation.js` |
| 4 | Sistem mengolah jawaban dan menghitung skor otomatis edukatif sesuai aturan terdokumentasi | **Fitur 2** | `assessmentEngine.js`, `scoringEngine.js` |
| 5 | Melihat ringkasan hasil refleksi, skor edukatif, dan penjelasan keterbatasan non-diagnosis | **Fitur 2** | `ResultPanel.js` |
| 6 | Membaca kartu psikoedukasi dan strategi coping yang dipetakan sesuai skor | **Fitur 3:** Kartu Psikoedukasi & Strategi Coping Sesuai Skor | `EducationCard.js` |
| 7 | Memeriksa daftar pustaka APA 7 dan informasi pada kotak layanan bantuan | **Fitur 4:** Halaman Rujukan APA 7 & Kotak Layanan Bantuan | `ReferenceHelpSection.js` |

```text
[1. Beranda & Disclaimer Etis]
       │
       ├──► [2. Modul Refleksi Mandiri Interaktif (Skor Otomatis)]
       │           │
       │           ▼
       │    [3. Kartu Psikoedukasi & Strategi Coping Sesuai Skor]
       │           │
       ▼           ▼
[4. Halaman Rujukan APA 7 & Kotak Layanan Bantuan (PERLU DIVERIFIKASI)]
```

Pengguna juga dapat mengakses **Halaman Rujukan APA 7 & Kotak Layanan Bantuan** secara langsung melalui navigasi dasar dari Beranda tanpa harus mengisi refleksi lebih dulu.

---

## E. Ruang Lingkup Minimum Viable Product (MVP) & Pengendalian Perubahan

> [!IMPORTANT]
> **KEPUTUSAN RESMI — DIKUNCI:** Ruang lingkup MVP Fase 1 dibatasi **tepat pada empat fitur inti** di bawah ini. Tidak boleh ada fitur produk kelima yang ditambahkan ke Fase 1 tanpa keputusan baru dari pengguna.

### E.1 Fitur 1 — Beranda & Disclaimer Etis

**Fungsi:**

- Memperkenalkan platform dan menjelaskan tujuan penggunaan.
- Memperkenalkan topik stres dan burnout akademik pada mahasiswa.
- Menampilkan batasan refleksi mandiri dan **disclaimer etis non-diagnosis** (menjelaskan secara tegas bahwa platform bukan alat diagnosis, bukan penentu burnout klinis, dan bukan pengganti psikolog profesional).
- Menyediakan akses utama menuju Modul Refleksi Mandiri serta akses navigasi dasar ke Halaman Rujukan APA 7 & Kotak Layanan Bantuan.

**Batas fungsi:** Beranda tidak memuat formulir registrasi, login, pengumpulan data pribadi, atau klaim klinis.

### E.2 Fitur 2 — Modul Refleksi Mandiri Interaktif dengan Skor Otomatis

**Status Pendekatan (KEPUTUSAN 1 — DIKUNCI):** **Opsi 2 — Refleksi Mandiri Edukatif dengan Disclaimer Non-Diagnosis.**

**Fungsi:**

- Menampilkan petunjuk pengisian dan pernyataan persetujuan bahwa pengguna memahami disclaimer non-diagnosis sebelum memulai.
- Menampilkan pertanyaan refleksi mandiri dan pilihan jawaban.
- Menyediakan navigasi pengisian (tombol kembali, lanjut, indikator progres) dan validasi input (pertanyaan wajib tidak boleh kosong).
- Memproses jawaban dan menghitung **skor otomatis** berdasarkan aturan perhitungan yang transparan dan terdokumentasi.
- Menampilkan ringkasan hasil refleksi beserta penjelasan keterbatasan non-diagnosis.

**Ketentuan Metodologis:**

- Skor bersifat **edukatif** untuk merangkum jawaban refleksi, **bukan** diagnosis dan **bukan** hasil pengukuran klinis.
- Platform **tidak boleh** mengklaim validitas psikometrik, reliabilitas, atau kesetaraan dengan instrumen tervalidasi tanpa bukti ilmiah.
- **Kebutuhan Desain Sebelum Implementasi:** Daftar pertanyaan refleksi, nilai setiap pilihan jawaban, rumus perhitungan skor otomatis, dan rentang pengelompokan skor edukatif (non-klinis) **belum ditetapkan** dan wajib dirancang serta didokumentasikan sebelum penulisan kode modul ini.

**Contoh perbedaan bahasa hasil refleksi:**

| Hindari (Bernada Diagnosis / Klinis) | Gunakan (Reflektif, Edukatif, Non-Diagnosis) |
| :--- | :--- |
| "Anda mengalami burnout klinis." | "Ringkasan refleksi Anda menunjukkan beberapa pengalaman yang sering berkaitan dengan kelelahan akademik." |
| "Anda menderita gangguan stres berat." | "Skor ini bersifat edukatif dan bukan diagnosis. Jika tekanan terasa berat atau berlangsung lama, pertimbangkan berkonsultasi dengan tenaga profesional." |

### E.3 Fitur 3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor

**Fungsi:**

- Menampilkan kartu edukasi yang menjelaskan ringkasan hasil refleksi dengan bahasa sederhana dan tidak menghakimi.
- Menghubungkan ringkasan skor otomatis dengan kartu psikoedukasi dan strategi coping yang relevan melalui aturan pemetaan yang jelas.
- Memberikan materi edukasi awal mengenai stres dan burnout akademik (pengertian, perbedaan stres vs burnout akademik, faktor pemicu, cara mengenali kondisi diri) serta langkah awal strategi coping yang bersifat umum (misalnya pengaturan waktu belajar, pengelolaan beban akademik, istirahat dan pemulihan, dukungan sosial, serta tanda kapan mempertimbangkan bantuan profesional).

**Ketentuan:**

- Hubungan antara rentang skor dan kartu edukasi harus menggunakan **aturan pemetaan yang jelas dan dapat ditelusuri**. Rincian aturan pemetaan masih merupakan **kebutuhan desain sebelum implementasi modul**.
- Strategi coping bersifat **edukatif umum**, tidak boleh diklaim sebagai terapi individual atau rencana penanganan klinis.
- Materi yang memuat klaim ilmiah wajib bersumber dari referensi terverifikasi dalam format **APA edisi ke-7**.
- Interpretasi pada kartu tidak boleh melebihi kemampuan sistem refleksi mandiri edukatif.

### E.4 Fitur 4 — Halaman Rujukan APA 7 & Kotak Layanan Bantuan

**Fungsi:**

- Menampilkan daftar pustaka lengkap berdasarkan **APA Style Edisi ke-7 (APA 7th Edition)** yang menjadi rujukan materi psikoedukasi dan strategi coping.
- Menampilkan penjelasan singkat cara membaca sumber materi edukasi.
- Menyediakan informasi umum mengenai kapan mahasiswa perlu mempertimbangkan bantuan profesional.
- Menyediakan **Kotak Layanan Bantuan** dengan struktur data yang mudah diperbarui.

> [!CAUTION]
> **Status Kotak Layanan Bantuan: `PERLU DIVERIFIKASI`.**
> Dilarang mengarang nomor telepon, nomor WhatsApp, alamat lembaga, nama layanan, jam operasional, alamat situs, atau identitas tenaga profesional. Status hanya boleh diubah menjadi terverifikasi setelah sumber resmi dan keberlakuannya benar-benar diperiksa.

### E.5 Persyaratan Teknis Lintas Fitur (Bukan Fitur Produk Tambahan)

Hal berikut bukan fitur produk kelima, melainkan standar teknis yang wajib dipenuhi keempat fitur di atas:

- **Responsivitas:** Tampilan mendukung desktop, laptop, tablet, dan smartphone dengan pendekatan *mobile-first*.
- **Validasi input:** Pemeriksaan kelengkapan jawaban refleksi dengan pesan yang sopan dan jelas.
- **Navigasi dasar:** Perpindahan antarbagian (Beranda, Refleksi Mandiri, Hasil & Kartu Edukasi, Rujukan & Bantuan) selalu jelas.
- **Aksesibilitas dasar:** Struktur heading HTML semantik, label formulir jelas, kontras warna memadai, dan navigasi keyboard dasar.
- **Modularitas kode:** Pemisahan `styles`, `data`, `components`, dan `logic`.
- **Keamanan & privasi:** Pengolahan data refleksi di browser tanpa pengiriman ke server dan tanpa pengumpulan data identitas.
- **Pengelolaan tampilan:** Konsistensi gaya, tipografi, dan tata letak.

### E.6 Pengendalian Ruang Lingkup & Pemindahan Fitur di Luar MVP

Seluruh kebutuhan atau ide di luar 4 fitur inti MVP dipindahkan secara tegas sebagai berikut:

| Kelompok | Daftar Fitur / Kemampuan | Status di Fase 1 |
| :--- | :--- | :--- |
| **Fase 2** | Database; penyimpanan hasil refleksi jangka panjang (dengan persetujuan pengguna); Dashboard pengguna (riwayat refleksi pribadi); Dashboard pengelola/administrator; registrasi, login, dan pengelolaan akun (bila dibutuhkan); manajemen konten psikoedukasi berbasis admin; pelaporan data agregat anonim & visualisasi data | **Tidak dikerjakan** |
| **Pengembangan Lanjutan** | Personalisasi lanjutan; kajian & kemungkinan adopsi instrumen psikometrik tervalidasi (melalui daftar periksa Bagian K.3); integrasi API eksternal (bila ada kebutuhan nyata); analitik pengguna dengan kebijakan privasi ketat | **Tidak dikerjakan** |
| **Non-Goals / Di Luar Ruang Lingkup MVP** | Backend khusus pada Fase 1; sistem akun kompleks pada Fase 1; forum, chat, atau konsultasi daring; serta **segala bentuk diagnosis atau layanan klinis** (terlarang di semua fase) | **Tidak dikerjakan / Dilarang** |

---

## F. MVP Acceptance Criteria

*Acceptance criteria* (kriteria penerimaan) adalah syarat terukur agar sebuah fitur atau persyaratan teknis dianggap selesai. Semua status saat ini masih **Belum dimulai** karena aplikasi belum dibuat.

| No. | Cakupan | Tujuan | Kriteria Keberhasilan | Cara Pengujian | Status Aktual |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Fitur 1:** Beranda & Disclaimer Etis | Memperkenalkan platform dan batasan non-diagnosis | Halaman beranda terbuka; identitas, tujuan, topik stres & burnout akademik, disclaimer non-diagnosis, tombol mulai refleksi, dan akses ke halaman rujukan terlihat jelas | Uji manual: buka beranda, verifikasi setiap elemen dan tombol navigasi | Belum dimulai |
| 2 | **Fitur 2a:** Persetujuan Disclaimer & Alur Refleksi | Memastikan pengguna memahami batasan dan dapat mengisi seluruh pertanyaan | Refleksi tidak dimulai sebelum pengguna menyetujui pemahaman disclaimer; seluruh pertanyaan dapat diisi; tombol kembali/lanjut dan indikator progres bekerja | Uji manual: coba mulai tanpa menyetujui (harus ditahan), lalu isi dari pertanyaan pertama sampai akhir | Belum dimulai |
| 3 | **Fitur 2b:** Validasi Input & Skor Otomatis | Mencegah jawaban kosong dan menjamin akurasi perhitungan edukatif | Jawaban kosong pada pertanyaan wajib ditolak dengan pesan jelas; skor otomatis sama persis dengan perhitungan manual berdasarkan rubrik terdokumentasi; ringkasan hasil bebas bahasa diagnosis | Uji manual melewati soal wajib + uji beberapa set contoh jawaban dibandingkan hitungan manual + tinjauan teks terhadap frasa terlarang | Belum dimulai |
| 4 | **Fitur 3:** Kartu Psikoedukasi & Strategi Coping Sesuai Skor | Menyajikan kartu edukasi dan strategi coping yang relevan dengan skor | Kartu yang tampil sesuai aturan pemetaan skor yang terdokumentasi; bahasa edukatif tidak menghakimi; tidak mengklaim terapi individual; materi ilmiah merujuk sumber APA 7 | Uji manual dengan beberapa skenario skor untuk memverifikasi pemetaan kartu dan memeriksa sitasi | Belum dimulai |
| 5 | **Fitur 4:** Halaman Rujukan APA 7 & Kotak Layanan Bantuan | Menyediakan rujukan terstandar dan informasi bantuan yang bertanggung jawab | Daftar pustaka sesuai format APA 7 dan cocok dengan sumber materi; Kotak Layanan Bantuan tampil rapi dengan label `PERLU DIVERIFIKASI` (tanpa kontak fiktif) kecuali sudah diverifikasi resmi | Tinjau format APA 7 setiap entri; periksa bahwa tidak ada nomor/alamat fiktif pada kotak bantuan | Belum dimulai |
| 6 | **Teknis:** Responsivitas & Aksesibilitas Dasar | Tampilan nyaman dan mudah diakses di berbagai layar | Tidak ada *overflow* horizontal yang tidak direncanakan pada ukuran layar uji; label formulir terhubung dengan input; elemen utama bisa diakses lewat keyboard | Uji di mode perangkat browser (DevTools) sesuai daftar ukuran layar uji + uji tombol `Tab` dan `Enter` | Belum dimulai |
| 7 | **Teknis:** Navigasi Dasar | Pengguna dapat berpindah antarbagian dengan jelas | Seluruh 4 bagian utama dapat dijangkau dan pengguna dapat kembali ke Beranda tanpa jalan buntu | Uji manual semua tautan dan tombol navigasi | Belum dimulai |
| 8 | **Teknis:** Privasi & Keamanan Data | Melindungi privasi pengguna pada Fase 1 | Jawaban refleksi tidak dikirim ke server mana pun dan tidak disimpan permanen tanpa dasar dan mekanisme yang jelas; tidak ada pengumpulan data identitas | Periksa tab Network dan Application/Storage di DevTools selama mengisi refleksi | Belum dimulai |
| 9 | **Rilis:** Build Vite & Deployment Netlify | Mempublikasikan MVP secara daring | `npm run build` berhasil tanpa galat; aplikasi dapat dibuka melalui tautan publik **Netlify** dan kriteria 1–8 tetap terpenuhi | Jalankan build lokal, lalu ulangi pengujian 1–8 pada tautan publik Netlify | Belum dimulai |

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
2. Kebutuhan empat fitur inti MVP dapat dipenuhi secara bersih dengan Vanilla JavaScript ES Modules.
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

## H. Rancangan Struktur Folder

> [!IMPORTANT]
> Meskipun `RENCANA.md` sudah disetujui pengguna, struktur di bawah ini masih berupa **RANCANGAN**. Folder dan file kode aplikasi **belum dibuat** pada tahap dokumentasi ini dan baru akan diinisialisasi pada obrolan baru. Saat ini root proyek hanya berisi `RENCANA.md` dan `STATUS.md`.

```text
platform-psikoedukasi/
│
├── RENCANA.md              ← sudah ada (disetujui pengguna)
├── STATUS.md               ← sudah ada (diperbarui)
├── index.html              ← rencana
├── package.json            ← rencana (dibuat otomatis saat inisialisasi Vite)
│
└── src/                    ← rencana
    │
    ├── main.js
    │
    ├── styles/
    │   ├── main.css
    │   ├── variables.css
    │   ├── layout.css
    │   └── components.css
    │
    ├── data/
    │   ├── assessmentData.js
    │   └── psychoeducationData.js
    │
    ├── components/
    │   ├── Header.js
    │   ├── Navigation.js
    │   ├── HomeSection.js
    │   ├── AssessmentForm.js
    │   ├── ResultPanel.js
    │   ├── EducationCard.js
    │   └── ReferenceHelpSection.js
    │
    └── logic/
        ├── assessmentEngine.js
        ├── scoringEngine.js
        ├── validation.js
        └── navigation.js
```

### H.1 Fungsi File di Root

| File | Fungsi |
| :--- | :--- |
| `RENCANA.md` | Acuan utama produk, 4 keputusan resmi, ruang lingkup MVP, dan arsitektur |
| `STATUS.md` | Catatan operasional ringkas mengenai posisi terakhir proyek |
| `index.html` | Halaman HTML utama. Berisi kerangka dasar dan memuat `src/main.js` melalui `<script type="module">`. Vite memakai file ini sebagai pintu masuk |
| `package.json` | "Kartu identitas" proyek Node.js. Berisi nama proyek, dependensi (seperti Vite), dan skrip seperti `npm run dev` dan `npm run build` |

### H.2 Fungsi Folder di `src/`

| Lokasi | Tanggung Jawab | Contoh Isi |
| :--- | :--- | :--- |
| `src/main.js` | Titik masuk aplikasi. Menghubungkan komponen, data, dan logika, lalu menampilkan halaman awal | Mengimpor CSS dan komponen, mengatur alur tampilan utama |
| `src/styles/` | Mengelola tampilan: warna, tipografi, tata letak responsif, dan gaya komponen | `variables.css`, `layout.css`, `components.css`, `main.css` |
| `src/data/` | Menyimpan data statis: pertanyaan refleksi, rubrik skor edukatif, aturan pemetaan kartu, konten psikoedukasi, strategi coping, rujukan APA 7, dan struktur Kotak Layanan Bantuan (`PERLU DIVERIFIKASI`). **Tidak berisi logika.** | `assessmentData.js`, `psychoeducationData.js` *(dapat dipisah `referencesData.js` bila data rujukan makin panjang)* |
| `src/components/` | Komponen antarmuka yang dapat dipakai ulang. Setiap file fokus pada satu bagian tampilan | `Header.js`, `Navigation.js`, `HomeSection.js`, `AssessmentForm.js`, `ResultPanel.js`, `EducationCard.js`, `ReferenceHelpSection.js` |
| `src/logic/` | Menangani alur refleksi, perhitungan skor otomatis, pemetaan kartu edukasi, validasi input, dan navigasi. **Tidak merakit tampilan secara langsung.** | `assessmentEngine.js`, `scoringEngine.js`, `validation.js`, `navigation.js` |

### H.3 Kecukupan Arsitektur untuk 4 Fitur Inti MVP

| Fitur Inti MVP | Modul Utama yang Menangani |
| :--- | :--- |
| 1. Beranda & Disclaimer Etis | `Header.js`, `Navigation.js`, `HomeSection.js`, `navigation.js` |
| 2. Modul Refleksi Mandiri Interaktif dengan Skor Otomatis | `AssessmentForm.js`, `ResultPanel.js`, `assessmentData.js`, `assessmentEngine.js`, `scoringEngine.js`, `validation.js` |
| 3. Kartu Psikoedukasi & Strategi Coping Sesuai Skor | `EducationCard.js`, `ResultPanel.js`, `psychoeducationData.js`, `scoringEngine.js` |
| 4. Halaman Rujukan APA 7 & Kotak Layanan Bantuan | `ReferenceHelpSection.js`, `psychoeducationData.js` *(atau `referencesData.js`)*, `navigation.js` |

### H.4 Hubungan Antarbagian

```text
index.html
   └── memuat src/main.js
          ├── mengimpor styles/main.css
          ├── mengimpor components/*  ──► membuat tampilan
          │        └── memanggil logic/* saat pengguna berinteraksi
          └── logic/*  ──► membaca data/*
```

### H.5 Folder dan File Opsional

| Item | Keterangan |
| :--- | :--- |
| `vite.config.js` | **Opsional.** Hanya dibuat jika proyek memerlukan pengaturan khusus saat proses *build* Vite. Tidak dibuat di awal tanpa alasan. |
| `netlify.toml` | **Opsional.** Hanya dibuat pada tahap konfigurasi deployment Netlify jika diperlukan pengaturan perintah *build* atau *redirect* secara tertulis di repository. |
| `public/` | **Opsional.** Untuk aset statis seperti ikon (`favicon`). Dibuat hanya jika diperlukan. |
| `.gitignore` | Diperlukan saat inisialisasi Git agar folder `node_modules/` dan `dist/` tidak ikut tersimpan di repository. |
| `node_modules/`, `dist/` | Dibuat otomatis oleh `npm install` dan `npm run build`. Tidak diubah secara manual. |

> [!NOTE]
> Template Vite biasanya membuat beberapa file contoh (misalnya `counter.js` dan `style.css`). Saat inisialisasi pada obrolan baru, file contoh tersebut akan dirapikan agar sesuai struktur di atas dan dicatat di `STATUS.md`.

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
> Nama kode memakai bahasa Inggris agar konsisten dengan istilah pemrograman. **Teks yang tampil ke pengguna** memakai Bahasa Indonesia.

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
- Pertanyaan, nilai tiap pilihan jawaban, dan rentang pemetaan disimpan di `src/data/assessmentData.js`, sedangkan logika hitung dan pemetaannya di `src/logic/scoringEngine.js`.
- Pengelompokan skor hanya digunakan untuk memilih ringkasan edukatif dan kartu strategi coping yang relevan — **bukan** kategori diagnosis dan **tidak** mengklaim validitas psikometrik.
- Rincian rubrik skor dan aturan pemetaan wajib dirancang dan disepakati sebelum implementasi Fitur 2 dan Fitur 3.
- Setiap perubahan aturan skor wajib dicatat di `STATUS.md`.

---

## J. Peta Pengembangan Proyek

### J.0 Tahap Dokumentasi & Penguncian Keputusan — SELESAI

| Langkah | Status |
| :--- | :--- |
| Penyusunan awal `RENCANA.md` dan `STATUS.md` | **Selesai** |
| Peninjauan dan persetujuan `RENCANA.md` oleh pengguna | **Selesai (Disetujui pengguna)** |
| Penguncian 4 keputusan resmi Fase 1 & pembaruan dokumen (`RENCANA.md` v1.0, `STATUS.md` ringkas) | **Selesai** |

### J.1 Fase 1 — Frontend MVP (4 Fitur Inti), Git/GitHub, Build, Pengujian, dan Deployment Netlify

| No. | Langkah | Keluaran yang Diharapkan | Syarat Mulai |
| :--- | :--- | :--- | :--- |
| 1 | **Inisialisasi proyek Vite & Git lokal** *(Langkah berikutnya pada obrolan baru)* | `package.json`, `index.html`, `.gitignore`, dependensi Vite, repository Git lokal | `RENCANA.md` sudah disetujui (terpenuhi) |
| 2 | Pembuatan struktur folder modular | Folder `src/styles`, `src/data`, `src/components`, `src/logic` | Langkah 1 selesai |
| 3 | Desain pra-implementasi konten & metodologi | Rancangan rubrik skor otomatis & pemetaan kartu edukasi (non-klinis); rujukan ilmiah terverifikasi (APA 7); struktur Kotak Layanan Bantuan (`PERLU DIVERIFIKASI`) | Langkah 2 selesai (dapat disiapkan paralel sebelum coding fitur terkait) |
| 4 | Implementasi **Fitur 1 — Beranda & Disclaimer Etis** | Halaman beranda, disclaimer non-diagnosis, navigasi dasar, gaya *mobile-first* | Langkah 2 selesai |
| 5 | Implementasi **Fitur 2 — Modul Refleksi Mandiri Interaktif dengan Skor Otomatis** | Pertanyaan refleksi, validasi, navigasi soal, `scoringEngine.js`, ringkasan hasil non-diagnosis | Rubrik skor pada Langkah 3 selesai |
| 6 | Implementasi **Fitur 3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor** | Kartu edukasi & strategi coping terpetakan ke skor dengan sitasi APA 7 | Aturan pemetaan & rujukan APA 7 pada Langkah 3 selesai |
| 7 | Implementasi **Fitur 4 — Halaman Rujukan APA 7 & Kotak Layanan Bantuan** | Daftar pustaka APA 7 dan Kotak Layanan Bantuan (label `PERLU DIVERIFIKASI` sampai diverifikasi resmi) | Rujukan APA 7 pada Langkah 3 selesai |
| 8 | Penyempurnaan responsivitas, aksesibilitas dasar, pengujian fungsi, & uji *build* Vite | Hasil uji seluruh kriteria Bagian F + build `dist/` bersih | Langkah 4–7 selesai |
| 9 | Pengelolaan versi Git & publikasi repository ke **GitHub** | Riwayat commit rapi dan repository daring di GitHub | Akun GitHub siap & izin publikasi |
| 10 | Konfigurasi & publikasi **Live Deployment di Netlify** | Tautan publik aplikasi aktif di Netlify | Langkah 8–9 selesai |
| 11 | Pengujian ulang pada versi publik **Netlify** | Seluruh kriteria Bagian F terverifikasi di tautan publik | Langkah 10 selesai |

#### Ketetapan Layanan Deployment Fase 1 — NETLIFY (DIKUNCI)

- **Netlify** adalah layanan deployment resmi yang dikunci untuk Fase 1.
- Frontend dikembangkan dengan Vite dan hasil *build* (`dist/`) disiapkan untuk publikasi melalui Netlify yang terhubung ke repository GitHub.
- Detail konfigurasi Netlify (perintah build, direktori publikasi, dan *redirect* bila dibutuhkan) dilakukan pada tahap implementasi (Langkah 10), bukan pada tahap dokumentasi ini.
- Layanan deployment tidak boleh diganti dengan layanan lain tanpa keputusan baru dari pengguna.

### J.2 Fase 2 — Database, Dashboard, dan Pengembangan Lanjutan

> [!IMPORTANT]
> Fase 2 **tidak dikerjakan** sebelum MVP Fase 1 (4 fitur inti) selesai, diuji, dan dipublikasikan di Netlify. Fase 2 tidak boleh memperumit implementasi Fase 1.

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
| Penyimpanan jawaban | Hanya di memori selama sesi berjalan. Jika kelak memakai `localStorage` atau `sessionStorage`, alasan, cakupan, dan tombol hapus data wajib dijelaskan kepada pengguna dan dicatat di dokumen ini |
| Data identitas | Tidak diminta (nama, NIM, email, nomor telepon tidak dikumpulkan) |
| Analitik/pelacakan pihak ketiga | Tidak dipasang pada MVP |

### K.3 Ketentuan Rubrik Skor Otomatis (Fase 1) & Pedoman Instrumen Tervalidasi (Fase Lanjutan)

#### 1. Aturan Fase 1 — Refleksi Mandiri Edukatif (DIKUNCI)

- Setiap jawaban memiliki nilai berdasarkan aturan yang **transparan dan terdokumentasi**.
- Perhitungan di `scoringEngine.js` harus **dapat ditelusuri** langkah demi langkah dan cocok dengan hitungan manual.
- Interpretasi dan pengelompokan skor hanya untuk memetakan ringkasan edukatif dan kartu strategi coping, **bukan** kategori diagnosis atau ambang klinis.
- **Status saat ini:** Rincian rubrik skor dan aturan pemetaan kartu **belum tersedia** dan dicatat sebagai **kebutuhan desain pra-implementasi** sebelum pengerjaan Fitur 2 dan Fitur 3.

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

### K.5 Kotak Layanan Bantuan (`PERLU DIVERIFIKASI`)

- Status resmi Kotak Layanan Bantuan pada dokumen ini adalah **`PERLU DIVERIFIKASI`**.
- **Dilarang mengarang** nomor telepon, nomor WhatsApp, alamat lembaga, nama layanan, jam operasional, alamat situs, atau identitas tenaga profesional.
- Sebelum verifikasi selesai, desain antarmuka hanya boleh menampilkan teks arahan umum (misalnya menyarankan menghubungi layanan konseling kampus, puskesmas/fasilitas kesehatan terdekat, atau psikolog berizin) disertai keterangan bahwa daftar kontak layanan resmi sedang menunggu verifikasi.
- Informasi kontak hanya boleh dimasukkan setelah sumber resmi dan status keberlakuannya benar-benar diperiksa dan dicatat.

---

## L. Sumber dan Rujukan Materi (APA 7)

> [!IMPORTANT]
> **KEPUTUSAN 3 — DIKUNCI:** Seluruh rujukan ilmiah, sitasi dalam teks, dan daftar pustaka pada proyek ini wajib mengikuti **APA Style Edisi ke-7 (APA 7th Edition)**.

### L.1 Aturan Pengembangan Konten & Rujukan

1. Gunakan sumber ilmiah dan institusional yang relevan (penelitian asli, jurnal ilmiah tinjauan sejawat, buku akademik, atau lembaga kesehatan/perguruan tinggi terpercaya).
2. Terapkan standar **APA edisi ke-7** secara konsisten untuk sitasi dalam teks maupun daftar pustaka pada Fitur 4.
3. Periksa konsistensi dan kebenaran identitas bibliografi: **nama penulis, tahun, judul, sumber/jurnal, volume/halaman, DOI, dan URL**.
4. **Dilarang mengarang** DOI, penulis, tahun, judul penelitian, atau isi temuan.
5. Bedakan secara jelas antara **temuan penelitian** dan **rekomendasi edukatif**.
6. Sumber yang belum berhasil diverifikasi langsung ke sumber aslinya **tidak boleh** disajikan sebagai referensi final.

### L.2 Format Pencatatan Rujukan (Templat APA 7)

| ID | Sitasi Dalam Teks (APA 7) | Entri Daftar Pustaka (APA 7) | DOI / URL | Dipakai pada Fitur / Kartu | Status Verifikasi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| R-001 | — | — | — | — | Belum ada rujukan |

### L.3 Status Rujukan Saat Ini

> [!NOTE]
> **Belum ada rujukan ilmiah yang dikumpulkan dan diverifikasi.** Pengumpulan dan verifikasi rujukan APA 7 merupakan pekerjaan pra-implementasi untuk Fitur 3 dan Fitur 4. Dokumen ini sengaja tidak mencantumkan daftar pustaka agar tidak ada rujukan fiktif.

---

## M. Risiko dan Mitigasi

| No. | Risiko | Dampak | Strategi Pencegahan | Prioritas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Salah tafsir refleksi mandiri sebagai alat diagnosis atau instrumen tervalidasi | Pengguna merasa didiagnosis; pelanggaran etika metodologis | Disclaimer non-diagnosis di Beranda & Hasil; larangan klaim psikometrik; tinjauan bahasa (Bagian K.4) | Tinggi |
| 2 | Kesalahan perhitungan skor otomatis atau pemetaan kartu | Ringkasan dan kartu edukasi tidak cocok dengan jawaban | Logika dipisah di `scoringEngine.js`; rubrik terdokumentasi di `assessmentData.js`; uji banding dengan hitungan manual | Tinggi |
| 3 | Interpretasi hasil berlebihan atau saran coping bernada terapi | Pengguna cemas atau menganggap saran sebagai terapi individual | Aturan bahasa tidak menghakimi; keterangan bahwa strategi coping bersifat edukatif umum | Tinggi |
| 4 | Kebocoran data pribadi | Pelanggaran privasi pengguna | Fase 1 tanpa database, tanpa pengiriman server, tanpa pengumpulan identitas; verifikasi lewat DevTools | Tinggi |
| 5 | Kontak bantuan fiktif atau tidak aktif pada Kotak Layanan Bantuan | Risiko keselamatan pengguna dan informasi menyesatkan | Kunci status `PERLU DIVERIFIKASI`; larangan mutlak mengarang kontak; hanya muat kontak resmi terverifikasi | Tinggi |
| 6 | Rujukan APA 7 tidak akurat atau fiktif | Konten salah; kredibilitas platform turun | Aturan Bagian L; verifikasi langsung penulis, tahun, judul, DOI/URL sebelum masuk daftar pustaka | Tinggi |
| 7 | Melebarnya ruang lingkup MVP (*scope creep*) | Proyek makin rumit dan Fase 1 tertunda | Kunci ruang lingkup tepat pada 4 fitur inti (Bagian E); pindahkan fitur tambahan ke Fase 2 | Tinggi |
| 8 | Kompleksitas kode bagi pemula | Pengembangan terhambat; kode sulit dirawat | Struktur modular sederhana; tanpa framework berat; satu fitur diuji sebelum pindah fitur berikutnya | Sedang |
| 9 | Ketergantungan pada paket pihak ketiga yang tidak perlu | Kerusakan saat paket berubah; risiko keamanan | Dependensi minimum; setiap paket baru wajib dicatat alasannya | Sedang |
| 10 | Kendala biaya atau konfigurasi layanan hosting Netlify | Publikasi tertunda atau terhenti | Periksa ketentuan paket gratis Netlify terbaru sebelum publikasi; siapkan uji *build* Vite lokal lebih dulu | Sedang |
| 11 | Kehilangan konteks antarsesi pengembangan | Keputusan berulang atau saling bertentangan | Baca `RENCANA.md` dan `STATUS.md` di awal sesi; jaga `STATUS.md` tetap ringkas dan akurat | Sedang |
| 12 | Pelanggaran hak cipta atau lisensi sumber | Masalah hukum dan etika | Gunakan sumber yang jelas status aksesnya; parafrasa dengan sitasi APA 7; tidak memakai instrumen berlisensi tanpa izin | Tinggi |

---

## N. Keputusan Resmi dan Teknis yang Harus Dipertahankan

> **Status:** `RENCANA.md` **SUDAH DISETUJUI PENGGUNA**. Seluruh ketetapan di bawah ini menjadi pedoman wajib setiap sesi pengembangan berikutnya.

### N.1 Empat Keputusan Resmi Fase 1 (DIKUNCI)

1. **Jenis Asesmen — DIKUNCI:** **Opsi 2 — Refleksi Mandiri Edukatif dengan Disclaimer Non-Diagnosis** (dengan skor otomatis edukatif yang transparan, tanpa klaim diagnosis atau validitas psikometrik).
2. **Layanan Deployment — DIKUNCI:** **Netlify** (untuk publikasi hasil *build* Vite pada Fase 1).
3. **Gaya Sitasi — DIKUNCI:** **APA Style Edisi ke-7 (APA 7th Edition)** untuk sitasi dalam teks dan daftar pustaka.
4. **Ruang Lingkup MVP Fase 1 — DIKUNCI:** Dibatasi tepat pada **4 fitur inti**:
   - Beranda & Disclaimer Etis.
   - Modul Refleksi Mandiri Interaktif dengan Skor Otomatis.
   - Kartu Psikoedukasi & Strategi Coping Sesuai Skor.
   - Halaman Rujukan APA 7 & Kotak Layanan Bantuan *(Kotak Layanan Bantuan: `PERLU DIVERIFIKASI`)*.

### N.2 Keputusan Arsitektur dan Alur Kerja (Disetujui Pengguna)

1. **Vite** sebagai fondasi proyek Fase 1.
2. **HTML5, CSS3, dan Vanilla JavaScript ES Modules.**
3. **Tanpa framework berat** (React, Vue, Angular, dan sejenisnya) pada Fase 1.
4. **Struktur modular** dengan pemisahan `styles`, `data`, `components`, dan `logic`.
5. **Fokus MVP** pada stres dan burnout akademik mahasiswa.
6. **Git, GitHub, Build, Pengujian, dan Deployment Netlify** termasuk dalam Fase 1.
7. **Database, Dashboard, dan fitur lanjutan** berada pada Fase 2.
8. **Pengembangan bertahap** yang ramah pemula.
9. **Dokumentasi** (`RENCANA.md` dan `STATUS.md`) menjadi sumber memori utama proyek.

### N.3 Kebutuhan Desain dan Keputusan Operasional yang Masih Terbuka

Empat keputusan resmi di N.1 sudah dikunci. Hal berikut masih berstatus **belum ditetapkan** dan akan diselesaikan sesuai tahapannya:

| No. | Hal yang Masih Terbuka | Status | Kapan Diperlukan |
| :--- | :--- | :--- | :--- |
| 1 | Rincian pertanyaan refleksi, rubrik skor otomatis, dan aturan pemetaan ke kartu edukasi (non-klinis) | Belum dirancang | Sebelum implementasi Fitur 2 & Fitur 3 |
| 2 | Daftar rujukan ilmiah terverifikasi (APA 7) untuk materi psikoedukasi dan strategi coping | Belum dikumpulkan | Sebelum implementasi Fitur 3 & Fitur 4 |
| 3 | Verifikasi sumber resmi untuk Kotak Layanan Bantuan | **PERLU DIVERIFIKASI** | Sebelum memuat kontak layanan pada Fitur 4 |
| 4 | Identitas visual (nama tampilan platform, palet warna, tipografi) | Belum ditetapkan | Saat mulai implementasi antarmuka (dapat memakai gaya dasar sementara) |
| 5 | Daftar ukuran layar uji responsivitas | Belum ditetapkan | Sebelum pengujian kriteria Bagian F |
| 6 | Pilihan sistem database dan arsitektur Fase 2 | Belum ditetapkan | Dibahas pada Fase 2 |

Perubahan terhadap keputusan yang sudah dikunci wajib disetujui secara eksplisit oleh pengguna dan dicatat di dokumen ini.

---

## O. Non-Goals / Di Luar Ruang Lingkup MVP

Hal berikut **bukan target MVP Fase 1**:

1. Database dan penyimpanan hasil refleksi jangka panjang.
2. Dashboard pengguna dan dashboard administrator.
3. Registrasi, login, pengelolaan akun, atau sistem autentikasi kompleks.
4. Backend khusus (server aplikasi sendiri).
5. Manajemen konten berbasis admin.
6. Personalisasi lanjutan.
7. Analitik pengguna skala besar dan pelaporan data agregat.
8. Integrasi API atau layanan eksternal yang belum memiliki kebutuhan nyata.
9. Fitur di luar 4 fitur inti MVP (misalnya forum, chat, atau konsultasi daring).
10. **Diagnosis psikologis, pengukuran klinis, atau layanan terapi** dalam bentuk apa pun (terlarang di semua fase).

Item nomor 1–9 dapat dievaluasi kembali pada Fase 2 atau pengembangan lanjutan setelah MVP diuji.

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

---

*Akhir dokumen `RENCANA.md` (v1.0 — Disetujui pengguna). Posisi terakhir proyek dicatat secara ringkas di `STATUS.md`.*
