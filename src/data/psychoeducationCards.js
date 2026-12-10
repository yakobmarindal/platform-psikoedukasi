/**
 * Sumber data terpusat untuk Fitur #3 — Kartu Psikoedukasi & Strategi Coping Sesuai Skor.
 *
 * Catatan etis & non-klinis:
 * Seluruh materi pada file ini adalah informasi edukatif dan ide pengelolaan diri
 * secara umum untuk mahasiswa terkait stres dan kelelahan akademik.
 * Materi ini bukan diagnosis psikologis, bukan terapi klinis, tidak menjanjikan
 * hasil pemulihan tertentu, dan tidak menggantikan layanan tenaga profesional.
 * Daftar rujukan APA 7 serta informasi layanan bantuan dikelola terpusat pada
 * src/data/references.js (Fitur #4) dan dihubungkan melalui referenceIds.
 */

export const PSYCHOEDUCATION_NON_CLINICAL_NOTE =
  'Materi di bawah ini bersifat edukatif umum untuk membantu refleksi dan pengelolaan diri sehari-hari. Informasi ini bukan diagnosis psikologis, bukan terapi klinis, dan bukan pengganti konsultasi dengan tenaga profesional.';

export const FEATURE_FOUR_UPCOMING_NOTE =
  'Daftar rujukan APA 7 dan informasi layanan bantuan yang telah diverifikasi akan disiapkan pada tahap pengembangan berikutnya.';

export const ALL_ZERO_DIMENSIONS_MESSAGE =
  'Tidak ada dimensi yang memiliki skor lebih tinggi pada refleksi ini. Anda tetap dapat membaca strategi umum pada kartu zona utama apabila dirasa bermanfaat.';

/**
 * Tiga kartu psikoedukasi utama berdasarkan zona refleksi (0–9, 10–18, 19–27).
 * ID zona dan rentang skor mengikuti kontrak aktual src/data/reflectionItems.js.
 */
export const PSYCHOEDUCATION_ZONE_CARDS = Object.freeze([
  Object.freeze({
    id: 'zone-card-controlled',
    zoneId: 'controlled',
    zoneLabel: 'Beban Terkendali',
    title: 'Menjaga Ritme Belajar dan Ruang Pemulihan',
    scoreRange: '0–9',
    introduction:
      'Hasil refleksi Anda berada pada rentang skor 0–9 (Beban Terkendali). Kondisi ini memberi ruang yang baik untuk mempertahankan kebiasaan belajar yang sudah membantu sekaligus menjaga keseimbangan harian.',
    description:
      'Meskipun frekuensi tekanan akademik yang Anda rasakan dua minggu terakhir relatif rendah dalam refleksi ini, beban kuliah dapat berubah mengikuti jadwal tugas dan ujian. Memelihara ritme kerja yang wajar dan mengenali tanda awal kelelahan membantu Anda tetap siap menghadapi periode kuliah yang lebih padat. Sesuaikan setiap ide berikut dengan kondisi dan kebutuhan Anda.',
    referenceIds: Object.freeze(['bakker-2017', 'schaufeli-2002']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'controlled-strategy-1',
        title: 'Pertahankan Kebiasaan Pengelolaan Akademik yang Sudah Berjalan',
        explanation:
          'Cara belajar yang terasa nyaman saat ini merupakan modal penting untuk pekan-pekan kuliah yang lebih sibuk.',
        referenceIds: Object.freeze(['bakker-2017', 'schaufeli-2002']),
        practicalSteps: Object.freeze([
          'Catat satu atau dua kebiasaan yang selama ini paling membantu Anda menyelesaikan tugas dengan tenang.',
          'Sisihkan waktu singkat setiap awal pekan untuk melihat daftar tugas, jadwal kelas, dan tenggat terdekat.',
          'Pertahankan target harian yang wajar agar ritme belajar tetap stabil tanpa perlu memaksakan diri.',
        ]),
      }),
      Object.freeze({
        id: 'controlled-strategy-2',
        title: 'Jaga Keseimbangan Akademik dan Waktu Pemulihan Energi',
        explanation:
          'Waktu istirahat bukan hadiah setelah selesai bekerja, melainkan kebutuhan rutin agar energi fisik dan pikiran tetap terjaga.',
        referenceIds: Object.freeze(['albulescu-2022', 'pascoe-2020']),
        practicalSteps: Object.freeze([
          'Tentukan jam berhenti belajar pada malam hari agar Anda memiliki waktu beristirahat dan tidur yang cukup.',
          'Jadwalkan kegiatan non-akademik sederhana yang Anda nikmati, seperti berjalan santai, berbincang, atau menekuni hobi.',
          'Sisipkan jeda singkat di antara sesi belajar meskipun Anda merasa masih sanggup melanjutkan.',
        ]),
      }),
      Object.freeze({
        id: 'controlled-strategy-3',
        title: 'Kenali Tanda Awal Saat Beban Mulai Meningkat',
        explanation:
          'Menyadari perubahan kecil sejak dini memudahkan Anda menyesuaikan ritme sebelum tuntutan terasa menumpuk.',
        referenceIds: Object.freeze(['lazarus-1984', 'pascoe-2020']),
        practicalSteps: Object.freeze([
          'Luangkan lima menit di akhir pekan untuk mengecek kondisi energi, kualitas tidur, dan kenyamanan saat belajar.',
          'Perhatikan sinyal awal seperti mulai sering menunda tugas, cepat lelah, atau sulit berkonsentrasi.',
          'Jika jadwal mulai padat, Anda dapat mencoba menyesuaikan ulang prioritas lebih awal sebelum tenggat berdekatan.',
        ]),
      }),
    ]),
    closingNote:
      'Tidak semua strategi harus dilakukan sekaligus. Anda dapat memilih satu kebiasaan kecil yang paling selaras dengan ritme kuliah Anda saat ini.',
  }),

  Object.freeze({
    id: 'zone-card-attention',
    zoneId: 'attention',
    zoneLabel: 'Perlu Perhatian & Jeda',
    title: 'Menata Ulang Prioritas dan Memberi Ruang Jeda',
    scoreRange: '10–18',
    introduction:
      'Hasil refleksi Anda berada pada rentang skor 10–18 (Perlu Perhatian & Jeda). Jawaban Anda menggambarkan adanya tekanan akademik, kelelahan, atau hambatan fokus yang cukup terasa dalam dua minggu terakhir.',
    description:
      'Rentang ini dapat menjadi pengingat untuk berhenti sejenak dan meninjau ulang beban yang sedang Anda pikul. Mengalami tekanan saat tuntutan perkuliahan menumpuk adalah hal yang wajar dan tidak menandakan kegagalan pribadi. Anda dapat mencoba langkah-langkah sederhana berikut secara bertahap sesuai kondisi Anda.',
    referenceIds: Object.freeze(['bakker-2017', 'pascoe-2020']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'attention-strategy-1',
        title: 'Kenali Sumber Tekanan dan Atur Ulang Prioritas',
        explanation:
          'Melihat daftar tuntutan secara tertulis sering membantu mengurangi rasa penuh di kepala dan memperjelas hal yang perlu didahulukan.',
        referenceIds: Object.freeze(['bakker-2017', 'lazarus-1984']),
        practicalSteps: Object.freeze([
          'Tuliskan seluruh tugas, ujian, dan kegiatan pekan ini dalam satu daftar sederhana.',
          'Pilih maksimal dua hingga tiga hal dengan tenggat terdekat atau dampak terbesar sebagai fokus utama.',
          'Pertimbangkan untuk menunda atau menyederhanakan kegiatan tambahan yang belum mendesak minggu ini.',
        ]),
      }),
      Object.freeze({
        id: 'attention-strategy-2',
        title: 'Bagi Pekerjaan Besar Menjadi Langkah Kecil',
        explanation:
          'Tugas yang tampak besar sering kali terasa lebih ringan ketika dipecah menjadi bagian yang dapat diselesaikan dalam waktu singkat.',
        referenceIds: Object.freeze(['lazarus-1984', 'regehr-2013']),
        practicalSteps: Object.freeze([
          'Pecah satu tugas utama menjadi 3–4 sub-tugas kecil, misalnya membaca instruksi, membuat kerangka, lalu menulis bagian pertama.',
          'Mulailah dari langkah yang paling mungkin dilakukan dalam 15–20 menit tanpa menuntut hasil sempurna sejak awal.',
          'Tandai setiap bagian kecil yang selesai agar Anda dapat melihat progres secara nyata.',
        ]),
      }),
      Object.freeze({
        id: 'attention-strategy-3',
        title: 'Sediakan Ruang Pemulihan dan Minta Dukungan Secara Wajar',
        explanation:
          'Memaksakan diri terus belajar saat energi menurun dapat membuat proses belajar terasa semakin berat.',
        referenceIds: Object.freeze(['albulescu-2022', 'bakker-2017']),
        practicalSteps: Object.freeze([
          'Ambil jeda 10–15 menit setelah satu sesi belajar untuk menjauh sejenak dari layar, minum air, atau meregangkan tubuh.',
          'Jaga kebutuhan dasar harian seperti waktu tidur dan pola makan agar tubuh memiliki ruang memulihkan tenaga.',
          'Jika ada materi atau instruksi tugas yang membingungkan, Anda dapat bertanya kepada teman, asisten, atau dosen pembimbing.',
        ]),
      }),
    ]),
    closingNote:
      'Mulailah dari langkah yang paling mungkin dilakukan hari ini. Tidak masalah apabila satu cara belum langsung cocok—Anda dapat menyesuaikannya dengan kebutuhan diri Anda.',
  }),

  Object.freeze({
    id: 'zone-card-high-load',
    zoneId: 'high-load',
    zoneLabel: 'Beban Akademik Tinggi',
    title: 'Meringankan Beban Bertahap dan Membuka Ruang Dukungan',
    scoreRange: '19–27',
    introduction:
      'Hasil refleksi Anda berada pada rentang skor 19–27 (Beban Akademik Tinggi). Jawaban Anda menggambarkan bahwa tuntutan belajar, kelelahan energi atau emosi, maupun hambatan fokus terasa cukup berat dalam dua minggu terakhir.',
    description:
      'Skor pada zona ini bersifat edukatif dan bukan diagnosis psikologis, melainkan sinyal bahwa kondisi yang Anda jalani saat ini layak mendapat perhatian dan perawatan yang lebih lembut. Saat beban terasa penuh, fokus utama bukan menyelesaikan segalanya sekaligus, melainkan menyaring kebutuhan paling mendesak, menjaga ruang pemulihan, dan mempertimbangkan dukungan dari sekitar.',
    referenceIds: Object.freeze(['pascoe-2020', 'schaufeli-2002']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'high-load-strategy-1',
        title: 'Saring Kebutuhan Paling Mendesak dan Kurangi Penumpukan',
        explanation:
          'Menetapkan prioritas yang realistis membantu Anda mengarahkan tenaga yang terbatas pada hal-hal yang paling penting terlebih dahulu.',
        referenceIds: Object.freeze(['bakker-2017', 'lazarus-1984']),
        practicalSteps: Object.freeze([
          'Identifikasi satu atau dua kewajiban akademik yang benar-benar mendesak dalam 48–72 jam ke depan.',
          'Izinkan diri Anda menurunkan standar kesempurnaan sementara dan berfokus pada target "selesai dengan memadai".',
          'Bila beban terasa melampaui kapasitas saat ini, Anda dapat mempertimbangkan berdiskusi dengan dosen wali atau pembimbing mengenai penyesuaian jadwal tugas.',
        ]),
      }),
      Object.freeze({
        id: 'high-load-strategy-2',
        title: 'Beri Ruang Pemulihan Energi dan Emosi Tanpa Menyalahkan Diri',
        explanation:
          'Rasa lelah berkepanjangan menandakan tubuh dan pikiran membutuhkan istirahat, bukan tambahan kritik terhadap diri sendiri.',
        referenceIds: Object.freeze(['lazarus-1984', 'regehr-2013']),
        practicalSteps: Object.freeze([
          'Prioritaskan pemenuhan kebutuhan dasar seperti tidur, makan teratur, dan hidrasi sebelum memaksakan sesi belajar panjang.',
          'Sisihkan blok waktu istirahat singkat setiap hari tanpa membawa tugas kuliah atau memantau pesan akademik.',
          'Kurangi komitmen tambahan di luar kewajiban inti untuk sementara agar ruang pemulihan Anda tetap terjaga.',
        ]),
      }),
      Object.freeze({
        id: 'high-load-strategy-3',
        title: 'Pertimbangkan Dukungan dari Orang Tepercaya atau Tenaga Profesional',
        explanation:
          'Anda tidak harus menanggung seluruh tekanan akademik sendirian; berbicara dengan pihak lain dapat membantu melihat pilihan langkah dengan lebih jernih.',
        referenceIds: Object.freeze(['bakker-2017', 'regehr-2013']),
        practicalSteps: Object.freeze([
          'Ceritakan apa yang Anda rasakan kepada orang tepercaya, seperti teman dekat, keluarga, atau kerabat.',
          'Untuk kendala teknis perkuliahan, pertimbangkan belajar bersama atau meminta penjelasan kepada rekan sekelas maupun pembimbing akademik.',
          'Apabila beban terasa sulit dikelola sendiri atau berlangsung berlarut-larut, pertimbangkan berkonsultasi dengan layanan konseling kampus, puskesmas, atau tenaga profesional kesehatan mental.',
        ]),
      }),
    ]),
    closingNote:
      'Anda tidak perlu menerapkan semua langkah sekaligus. Ambillah satu langkah kecil yang terasa paling aman dan terjangkau hari ini, dan jangan ragu mempertimbangkan dukungan profesional bila diperlukan.',
  }),
]);

/**
 * Tiga paket strategi praktis berdasarkan dimensi refleksi.
 * ID dimensi dan urutan mengikuti kontrak aktual src/data/reflectionItems.js:
 * 1. academic (Beban Akademik)
 * 2. energy (Kelelahan Energi/Emosi)
 * 3. focus (Fokus & Motivasi Belajar)
 */
export const PSYCHOEDUCATION_DIMENSION_PACKAGES = Object.freeze([
  Object.freeze({
    id: 'dimension-pkg-academic',
    dimensionId: 'academic',
    dimensionLabel: 'Beban Akademik',
    title: 'Strategi Praktis: Mengelola Beban Akademik',
    introduction:
      'Strategi ini dapat Anda coba ketika jumlah tugas, jadwal kuliah, dan tenggat waktu terasa padat atau sulit dibagi dengan kebutuhan pribadi.',
    referenceIds: Object.freeze(['bakker-2017', 'pascoe-2020']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'academic-strategy-1',
        title: 'Tentukan Prioritas Berdasarkan Tenggat dan Dampak',
        explanation:
          'Membedakan tugas yang mendesak dari yang dapat dikerjakan nanti membantu Anda mengalokasikan waktu secara lebih terarah.',
        referenceIds: Object.freeze(['lazarus-1984']),
        practicalSteps: Object.freeze([
          'Kumpulkan seluruh tenggat tugas dan jadwal ujian pekan ini di satu tempat yang mudah dilihat.',
          'Kelompokkan tugas ke dalam tiga kategori: perlu dikerjakan hari ini, minggu ini, dan dapat menunggu.',
          'Kerjakan satu prioritas utama terlebih dahulu sebelum berpindah ke daftar berikutnya.',
        ]),
      }),
      Object.freeze({
        id: 'academic-strategy-2',
        title: 'Pecah Tugas Besar Menjadi Bagian Kecil yang Terukur',
        explanation:
          'Memecah proyek atau makalah menjadi sub-tugas konkret memudahkan Anda memulai dan memantau tenggat tanpa kewalahan.',
        referenceIds: Object.freeze(['lazarus-1984']),
        practicalSteps: Object.freeze([
          'Tulis tahapan sederhana untuk setiap tugas besar, seperti mencari bahan, menyusun poin utama, menulis draf, dan memeriksa ulang.',
          'Tetapkan tenggat pribadi yang lebih awal 1–2 hari untuk tahap awal agar ada ruang cadangan bila muncul kendala.',
          'Fokus menyelesaikan satu tahap kecil pada satu waktu, bukan seluruh tugas sekaligus.',
        ]),
      }),
      Object.freeze({
        id: 'academic-strategy-3',
        title: 'Susun Jadwal Realistis Lengkap dengan Waktu Istirahat',
        explanation:
          'Jadwal yang terlalu padat sering sulit dijalankan; menyisakan ruang jeda membuat rencana belajar lebih mudah diikuti.',
        referenceIds: Object.freeze(['albulescu-2022', 'bakker-2017']),
        practicalSteps: Object.freeze([
          'Perkirakan durasi pengerjaan secara realistis dan tambahkan waktu cadangan sekitar 20–30 menit untuk hal tak terduga.',
          'Masukkan waktu makan, tidur, dan istirahat sebagai bagian resmi dalam jadwal, bukan hanya waktu sisa.',
          'Tinjau ulang jadwal di akhir hari dan pindahkan sisa tugas secara wajar tanpa menyalahkan diri sendiri.',
        ]),
      }),
    ]),
  }),

  Object.freeze({
    id: 'dimension-pkg-energy',
    dimensionId: 'energy',
    dimensionLabel: 'Kelelahan Energi/Emosi',
    title: 'Strategi Praktis: Memulihkan Energi dan Emosi',
    introduction:
      'Strategi ini dapat menjadi pilihan ketika aktivitas perkuliahan membuat tenaga fisik atau emosi terasa cepat terkuras dan membutuhkan waktu lebih lama untuk pulih.',
    referenceIds: Object.freeze(['bakker-2017', 'schaufeli-2002']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'energy-strategy-1',
        title: 'Beri Jeda Transisi Setelah Aktivitas Akademik',
        explanation:
          'Memberikan jarak singkat antara satu aktivitas akademik dan berikutnya membantu tubuh dan pikiran meredakan ketegangan.',
        referenceIds: Object.freeze(['albulescu-2022']),
        practicalSteps: Object.freeze([
          'Setelah kelas atau sesi belajar selesai, luangkan 10–15 menit tanpa langsung membuka tugas baru.',
          'Lakukan peregangan ringan, minum air putih, atau keluar ruangan sejenak untuk mengganti suasana.',
          'Matikan atau senyapkan notifikasi grup akademik selama waktu istirahat agar jeda terasa lebih utuh.',
        ]),
      }),
      Object.freeze({
        id: 'energy-strategy-2',
        title: 'Pilih Aktivitas Pemulihan Sederhana Sesuai Kebutuhan',
        explanation:
          'Setiap orang memiliki cara pemulihan berbeda; kegiatan singkat yang menenangkan dapat disesuaikan dengan kondisi energi Anda.',
        referenceIds: Object.freeze(['pascoe-2020', 'regehr-2013']),
        practicalSteps: Object.freeze([
          'Kenali jenis lelah yang paling dominan saat ini—apakah lebih butuh istirahat fisik, ketenangan dari keramaian, atau jeda dari layar.',
          'Lakukan aktivitas pemulihan sederhana selama 15–30 menit, seperti tidur siang singkat, mendengarkan musik tenang, atau berjalan santai.',
          'Utamakan pemulihan dasar seperti tidur cukup dan makan teratur sebagai fondasi energi harian.',
        ]),
      }),
      Object.freeze({
        id: 'energy-strategy-3',
        title: 'Kenali Batas Kemampuan Tanpa Menyalahkan Diri Sendiri',
        explanation:
          'Menyadari bahwa kapasitas energi harian memiliki batas membantu Anda mengambil keputusan yang lebih bijak dan welas asih.',
        referenceIds: Object.freeze(['lazarus-1984', 'regehr-2013']),
        practicalSteps: Object.freeze([
          'Gunakan bahasa yang lebih netral kepada diri sendiri saat lelah, misalnya "Saya sedang butuh istirahat" alih-alih menilai diri kurang mampu.',
          'Sesuaikan target belajar pada hari ketika energi sedang rendah dengan memilih tugas yang lebih ringan.',
          'Pertimbangkan untuk mengatakan tidak atau menunda kegiatan non-wajib ketika jadwal dan emosi sedang padat.',
        ]),
      }),
    ]),
  }),

  Object.freeze({
    id: 'dimension-pkg-focus',
    dimensionId: 'focus',
    dimensionLabel: 'Fokus & Motivasi Belajar',
    title: 'Strategi Praktis: Menjaga Fokus dan Motivasi Belajar',
    introduction:
      'Strategi ini dapat Anda coba ketika konsentrasi mudah terpecah, dorongan memulai tugas menurun, atau rasa kewalahan membuat tugas sering tertunda.',
    referenceIds: Object.freeze(['pascoe-2020', 'schaufeli-2002']),
    strategies: Object.freeze([
      Object.freeze({
        id: 'focus-strategy-1',
        title: 'Mulai Tugas dari Langkah Paling Kecil dengan Target Realistis',
        explanation:
          'Memulai sering menjadi bagian tersulit saat merasa kewalahan; langkah awal yang sangat sederhana membantu menurunkan hambatan memulai.',
        referenceIds: Object.freeze(['lazarus-1984', 'schaufeli-2002']),
        practicalSteps: Object.freeze([
          'Pilih satu aksi awal berdurasi 5–10 menit, seperti membuka dokumen, menuliskan judul, atau membaca satu halaman materi.',
          'Tetapkan target belajar yang konkret dan terjangkau untuk satu sesi, bukan target yang terlalu luas.',
          'Jika setelah 10 menit Anda ingin berhenti sejenak, hargai bahwa Anda sudah berhasil memulai langkah pertama.',
        ]),
      }),
      Object.freeze({
        id: 'focus-strategy-2',
        title: 'Kurangi Gangguan dan Gunakan Sesi Belajar Berjeda',
        explanation:
          'Lingkungan belajar yang lebih tenang dan durasi kerja yang jelas membantu mempertahankan perhatian tanpa cepat jenuh.',
        referenceIds: Object.freeze(['albulescu-2022']),
        practicalSteps: Object.freeze([
          'Jauhkan ponsel dari jangkauan sementara atau aktifkan mode senyap selama satu blok belajar singkat.',
          'Tutup tab peramban atau aplikasi yang tidak berkaitan dengan materi yang sedang dikerjakan.',
          'Gunakan pola belajar singkat seperti 20–25 menit fokus lalu 5 menit jeda, dan sesuaikan durasinya dengan kenyamanan Anda.',
        ]),
      }),
      Object.freeze({
        id: 'focus-strategy-3',
        title: 'Tinjau Kembali Tujuan Belajar Secara Wajar',
        explanation:
          'Saat motivasi menurun, mengaitkan kembali tugas dengan tujuan jangka pendek yang masuk akal dapat membantu menumbuhkan arah belajar.',
        referenceIds: Object.freeze(['bakker-2017', 'schaufeli-2002']),
        practicalSteps: Object.freeze([
          'Ingat kembali manfaat terdekat dari menyelesaikan tugas ini, misalnya mengurangi beban akhir pekan atau memahami dasar mata kuliah.',
          'Ganti dorongan untuk langsung merasa termotivasi dengan langkah kecil yang bisa dilakukan lebih dulu.',
          'Bila kebuntuan berlangsung lama, coba ubah lokasi belajar atau diskusikan bagian yang sulit bersama teman.',
        ]),
      }),
    ]),
  }),
]);
