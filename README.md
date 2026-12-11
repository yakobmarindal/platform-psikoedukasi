# Platform Asesmen Mandiri & Psikoedukasi Interaktif

**Situs Live:** https://platform-psikoedukasi.netlify.app

Sarana refleksi mandiri edukatif dan psikoedukasi interaktif bagi mahasiswa untuk mengenali pengalaman stres akademik serta kelelahan belajar (*academic burnout*) secara terstruktur, tenang, dan mudah dipahami.

> **English Overview:** *Interactive Self-Assessment & Psychoeducation Platform* is an educational self-reflection and interactive psychoeducation web application focused on academic stress and academic burnout among university students. It is designed strictly for educational reflection—not as a clinical diagnostic instrument, not as a psychometrically validated scale, and not as a substitute for qualified mental health professionals.

---

## Tujuan Platform

Platform ini bertujuan menyediakan ruang refleksi awal yang bersifat edukatif untuk membantu mahasiswa:

- Mengenali pola pengalaman beban akademik, kelelahan energi/emosi, serta fokus dan motivasi belajar selama dua minggu terakhir.
- Membaca materi psikoedukasi dan strategi *coping* praktis yang selaras dengan hasil refleksi.
- Menyusun rencana tindakan pemulihan sederhana untuk 72 jam ke depan serta menelusuri rujukan ilmiah APA 7 dan informasi layanan bantuan yang relevan.

---

## Prinsip Penggunaan Etis

Sebelum dan selama menggunakan platform ini, pengguna perlu memahami batasan berikut:

- **Edukasi dan Refleksi Mandiri:** Seluruh konten dan hasil refleksi ditujukan semata-mata untuk keperluan edukasi serta refleksi pribadi.
- **Bukan Alat Diagnosis Klinis:** Sistem skor (0–27), sub-skor dimensi (0–9), dan kategori zona refleksi merupakan skema deskriptif edukatif yang ditetapkan untuk aplikasi ini—bukan *cut-off* klinis, bukan instrumen psikometri terstandar, dan tidak diklaim tervalidasi secara klinis maupun psikometrik.
- **Tidak Menetapkan Gangguan Psikologis:** Pengguna tidak boleh menafsirkan hasil refleksi sebagai penetapan diagnosis medis atau psikologis.
- **Bukan Pengganti Tenaga Profesional:** Informasi di dalam platform tidak menggantikan pemeriksaan, asesmen, terapi, atau konsultasi dengan psikolog, psikiater, maupun layanan kesehatan mental resmi. Apabila tekanan terasa berat, berkepanjangan, atau mengganggu aktivitas harian, pengguna dianjurkan mencari dukungan profesional.

---

## Fitur Utama (#1–#6)

1. **Beranda & Disclaimer Etis (#1):** Pengantar ruang lingkup topik stres serta burnout akademik mahasiswa, lencana ringkas privasi sisi klien, dan kotak Disclaimer Etis sebelum memulai refleksi.
2. **Modul Refleksi Mandiri & Skor Otomatis (#2):** Sembilan pernyataan refleksi dalam 3 dimensi (*Beban Akademik*, *Kelelahan Energi/Emosi*, *Fokus & Motivasi Belajar*) pada skala frekuensi 0–3, pelacakan progres, validasi kelengkapan, penghitungan skor total otomatis (0–27), sub-skor dimensi (0–9), dan pemetaan tiga zona reflektif (*Beban Terkendali*, *Perlu Perhatian & Jeda*, *Beban Akademik Tinggi*).
3. **Kartu Psikoedukasi & Strategi Coping (#3):** Kartu zona utama sesuai skor, sorotan paket strategi berdasarkan dimensi dominan (mendukung satu dimensi dominan, skor seri 2 atau 3 dimensi, serta kondisi semua sub-skor nol), panel bahan bacaan zona lain tanpa mengubah hasil asli, dan sitasi *inline* APA 7 tertaut.
4. **Rujukan Ilmiah APA 7 & Layanan Bantuan (#4):** Daftar pustaka 6 referensi akademik berformat APA 7, bagian Transparansi Metodologis, serta Kotak Layanan Bantuan berisi 3 layanan/direktori Indonesia (*Healing119.id*, *Puskesmas & Fasilitas Kesehatan Terdekat*, *Into The Light Indonesia*), 2 direktori bantuan global (*Find A Helpline*, *Befrienders Worldwide*), dan catatan umum unit konseling kampus.
5. **Sistem Dwibahasa Indonesia & Inggris (#5):** Pengalih bahasa antarmuka **ID | EN** secara *in-memory* tanpa muat ulang halaman dan tetap mempertahankan jawaban, skor, rekomendasi, timer, serta pilihan rencana aktif.
6. **USP & UI/UX Polish (#6):**
   - **Grafik Profil Tiga Dimensi SVG:** Grafik batang horizontal *inline* SVG aksesibel pada skala sub-skor 0–9.
   - **Jeda Mikro 90 Detik:** Timer interaktif 3 fase (30 detik per fase) dengan kontrol Mulai, Jeda, dan Ulangi.
   - **Efek Suara Lembut Opsional:** Berbasis Web Audio API murni dalam kondisi *default* **mati** (*off*), aktif hanya jika dinyalakan pengguna.
   - **Penyusun Rencana Pemulihan 72 Jam & Cetak PDF A4:** Memilih 1–3 strategi kanonis serta tata letak cetak/PDF A4 portrait tepat 2 halaman lengkap dengan disclaimer non-diagnosis dan daftar pustaka APA 7 relevan.
   - **Berbagi Pesan Undangan Dwibahasa Zero-Tracking:** Kontrol tunggal `#share-toggle-btn` dan panel *disclosure* nonmodal `#share-panel` di header samping pengalih bahasa **ID | EN** (`src/logic/sharePlatform.js` & `mountHeaderShareControl()` di `src/components/SiteChrome.js`). Mendukung pesan undangan dwibahasa ID/EN dengan URL publik kanonis, Clipboard API + *fallback* `<textarea readonly>` (dengan pembersihan elemen dan pemulihan fokus), Web Share API kondisional + penanganan `AbortError` senyap, isolasi penuh dari data asesmen/refleksi, nol `innerHTML` di jalur Share (dirakit murni via DOM API), serta tersembunyi otomatis di `@media print`.

---

## Landasan Literatur (APA 7)

Materi edukasi dan strategi pengelolaan diri pada platform ini merujuk pada enam sumber akademik berikut (keberadaan referensi ilmiah mendukung materi edukasi umum dan tidak berarti sembilan butir refleksi telah tervalidasi secara psikometrik):

1. Albulescu, P., Macsinga, I., Rusu, A., Sulea, C., Bodnaru, A., & Tulbure, B. T. (2022). "Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance. *PLOS ONE*, *17*(8), e0272460. https://doi.org/10.1371/journal.pone.0272460
2. Bakker, A. B., & Demerouti, E. (2017). Job demands–resources theory: Taking stock and looking forward. *Journal of Occupational Health Psychology*, *22*(3), 273–285. https://doi.org/10.1037/ocp0000056
3. Lazarus, R. S., & Folkman, S. (1984). *Stress, appraisal, and coping*. Springer Publishing Company.
4. Pascoe, M. C., Hetrick, S. E., & Parker, A. G. (2020). The impact of stress on students in secondary school and higher education. *International Journal of Adolescence and Youth*, *25*(1), 104–112. https://doi.org/10.1080/02673843.2019.1596823
5. Regehr, C., Glancy, D., & Pitts, A. (2013). Interventions to reduce stress in university students: A review and meta-analysis. *Journal of Affective Disorders*, *148*(1), 1–11. https://doi.org/10.1016/j.jad.2012.11.026
6. Schaufeli, W. B., Martínez, I. M., Marques-Pinto, A., Salanova, M., & Bakker, A. B. (2002). Burnout and engagement in university students: A cross-national study. *Journal of Cross-Cultural Psychology*, *33*(5), 464–481. https://doi.org/10.1177/0022022102033005003

---

## Teknologi yang Digunakan

- **Build Tool:** Vite (`^8.4.0`)
- **Frontend:** HTML5 semantik, CSS3 (tipografi sistem tanpa font eksternal, responsif, dukungan `prefers-reduced-motion` dan `@media print` A4), Vanilla JavaScript ES Modules tanpa framework atau dependensi runtime tambahan
- **Audio Opsional:** Web Audio API bawaan peramban (default nonaktif)
- **Pengujian:** Node.js built-in test runner (`node --test`)

---

## Struktur Direktori

```text
platform-psikoedukasi/
├── index.html
├── package.json
├── README.md
├── STATUS.md
├── LICENSE
└── src/
    ├── main.js
    ├── components/
    │   ├── ActionPlanBuilder.js
    │   ├── DimensionChart.js
    │   ├── HomeView.js
    │   ├── MicroBreakTimer.js
    │   ├── PsychoeducationSection.js
    │   ├── ReflectionView.js
    │   ├── ResourcesView.js
    │   └── SiteChrome.js
    ├── data/
    │   ├── psychoeducationCards.js
    │   ├── references.js
    │   └── reflectionItems.js
    ├── i18n/
    │   ├── en.js
    │   ├── i18n.js
    │   └── id.js
    ├── logic/
    │   ├── actionPlan.js
    │   ├── audit.test.js
    │   ├── i18n.test.js
    │   ├── privacy.test.js
    │   ├── recommendation.js
    │   ├── recommendation.test.js
    │   ├── references.test.js
    │   ├── scoring.js
    │   ├── scoring.test.js
    │   ├── sharePlatform.js
    │   ├── sharePlatform.test.js
    │   ├── sound.js
    │   ├── ui.test.js
    │   └── usp.test.js
    └── styles/
        └── main.css
```

---

## Cara Menjalankan Secara Lokal

Pastikan Node.js telah terpasang, lalu jalankan perintah berikut pada direktori root proyek:

```bash
# 1. Memasang dependensi pengembangan (Vite)
npm install

# 2. Menjalankan server pengembangan lokal
npm run dev

# 3. Menjalankan seluruh unit test otomatis
node --test

# 4. Membangun bundel produksi ke direktori dist/
npm run build
```

Untuk meninjau hasil build produksi secara lokal setelah `npm run build`, Anda juga dapat menjalankan:

```bash
npm run preview
```

---

## Pengujian

Pengujian menggunakan test runner bawaan Node.js tanpa pustaka pengujian tambahan:

```bash
node --test
```

Status rangkaian unit test terbaru: **`119/119` lulus (`38` suites, `0` gagal, `0` skipped, `0` todo)**.

Rangkaian uji mencakup validasi skema dan batas skor (`scoring.test.js`), pemetaan rekomendasi zona serta skor seri dimensi (`recommendation.test.js`), integritas 6 referensi APA 7 dan 5 layanan bantuan (`references.test.js`), kesejajaran kamus dwibahasa ID/EN (`i18n.test.js`), fitur USP (`usp.test.js`), logika payload undangan dwibahasa/Clipboard API/fallback/Web Share API (`sharePlatform.test.js`), interaksi DOM & aksesibilitas panel Share tanpa `innerHTML` (`ui.test.js`), audit privasi zero-tracking & sterilitas jalur Share (`privacy.test.js`), serta verifikasi keamanan/metadata/Creator Signature/SVG pra-rilis (`audit.test.js`).

### Verifikasi Browser & Cetak (Chrome Headless)

Verifikasi langsung pada bundel produksi `dist/` menggunakan Chrome Headless mencakup:

- **Responsivitas & Tata Letak Panel Share:** `0` *horizontal overflow* dan `0` *overlap* header pada viewport `320px`, `375px`, `768px`, dan `1280px` (baik saat `#share-panel` tertutup maupun terbuka), tanpa *console/page error* dan tanpa permintaan jaringan eksternal.
- **Interaksi & Aksesibilitas:** Uji Clipboard API nyata, *fallback* `<textarea readonly>`, penutupan panel melalui tombol `Escape` beserta pemulihan fokus ke `#share-toggle-btn`, serta preservasi penuh jawaban refleksi, skor, dan status sesi saat berpindah bahasa **ID | EN**.
- **Cetak PDF A4 (Panel Share Terbuka):** Keempat skenario cetak (`ID 0/3`, `ID 3/3`, `EN 0/3`, `EN 3/3`) tetap menghasilkan tepat **2 halaman** A4 portrait bersih dengan seluruh elemen Share tersembunyi melalui `@media print` (`0` teks undangan tercetak).
- **Keterbatasan Jujur:** Pemanggilan Web Share API pada lingkungan Chrome Headless diuji menggunakan *mock* fungsi `navigator.share`, bukan pengiriman fisik melalui OS *share sheet* ke aplikasi penerima nyata.

---

## Build Produksi

Perintah berikut menghasilkan artefak statis siap tayang di direktori `dist/`:

```bash
npm run build
```

Hasil build produksi terbaru: **`24 modules transformed`** (`0` warning, `0` error), menghasilkan `dist/index.html` beserta bundel JavaScript dan CSS di `dist/assets/`.

---

## Privasi dan Pengelolaan Data

Berdasarkan audit kode aplikasi sisi klien (`src/`, `index.html`, dan bundel produksi `dist/`):

- Seluruh jawaban refleksi, hasil skor, status bahasa, timer jeda mikro, dan pilihan rencana 72 jam diproses secara lokal di memori sesi peramban (*in-memory*).
- Kode aplikasi sisi klien tidak menggunakan `localStorage`, `sessionStorage`, `document.cookie`, `fetch`, `XMLHttpRequest`, skrip analitik, maupun pelacak pihak ketiga.
- Efek suara berbasis Web Audio API berada dalam kondisi *default* **mati** dan tidak memuat berkas audio eksternal.
- Fitur **Berbagi Pesan Undangan** (`#share-toggle-btn` + `#share-panel` melalui `src/logic/sharePlatform.js` dan `mountHeaderShareControl()` di `src/components/SiteChrome.js`) terisolasi penuh dari data asesmen maupun refleksi: hanya membentuk pesan undangan dwibahasa kanonis dengan URL publik bersih (`https://platform-psikoedukasi.netlify.app`, tanpa *query string* atau *fragment*), dirakit dengan nol `innerHTML` melalui DOM API, tidak pernah menyertakan skor, jawaban, atau rencana pribadi pengguna, serta tersembunyi di `@media print`.
- Tautan eksternal (DOI referensi dan direktori layanan bantuan) hanya dibuka apabila diklik secara eksplisit oleh pengguna di tab baru dengan atribut `target="_blank" rel="noopener noreferrer"`.

**Batasan Cakupan Privasi:** Pernyataan di atas berlaku untuk kode aplikasi sisi klien. Log akses standar tingkat server/penyedia hosting, cache peramban, maupun jaringan internet pengguna berada di luar cakupan audit kode aplikasi ini.

---

## Repository

- **Situs Live:** https://platform-psikoedukasi.netlify.app
- **Repository GitHub:** https://github.com/yakobmarindal/platform-psikoedukasi

---

## Lisensi dan Catatan Etis

- **Lisensi:** MIT License — teks lisensi lengkap tersedia pada berkas [LICENSE](./LICENSE).
- **Catatan Etis:** Platform ini bersifat edukatif, tidak dimaksudkan untuk diagnosis psikologis atau medis, dan bukan pengganti asesmen profesional. Apabila Anda atau orang di sekitar Anda mengalami tekanan akademik atau kondisi emosional yang berat dan berkepanjangan, silakan memanfaatkan unit konseling kampus, fasilitas kesehatan terdekat, atau layanan bantuan resmi yang tercantum pada halaman **Rujukan & Bantuan**.
