/**
 * Kamus terjemahan Bahasa Indonesia (bahasa default & fallback).
 *
 * Ketentuan:
 * - Seluruh kunci sejajar penuh dengan src/i18n/en.js.
 * - Data kanonis (ID, skor, sitasi APA 7, DOI, nama resmi layanan, URL) tetap
 *   bersumber dari src/data/reflectionItems.js, src/data/psychoeducationCards.js,
 *   dan src/data/references.js.
 * - Tidak menyimpan data apa pun ke penyimpanan permanen browser.
 */

export const id = {
  meta: {
    languageName: 'Bahasa Indonesia',
    shortCode: 'ID',
    documentTitle: {
      home: 'Platform Asesmen Mandiri & Psikoedukasi Interaktif',
      reflection: 'Refleksi Mandiri — Platform Asesmen Mandiri & Psikoedukasi Interaktif',
      resources:
        'Rujukan Ilmiah & Layanan Bantuan — Platform Asesmen Mandiri & Psikoedukasi Interaktif',
    },
    description:
      'Sarana refleksi mandiri edukatif dan psikoedukasi mengenai stres serta burnout akademik mahasiswa.',
  },

  common: {
    skipToMain: 'Langsung ke konten utama',
    brandName: 'Platform Psikoedukasi Mahasiswa',
    brandSub: 'Stres & Burnout Akademik',
    primaryNavLabel: 'Navigasi utama',
    pageNavLabel: 'Navigasi halaman',
    returnNavLabel: 'Navigasi kembali',
    nav: {
      home: 'Beranda',
      reflection: 'Refleksi Mandiri',
      resources: 'Rujukan & Bantuan',
    },
    viewNames: {
      home: 'Beranda',
      reflection: 'Refleksi Mandiri',
      resources: 'Rujukan Ilmiah dan Layanan Bantuan',
    },
    languageSwitcher: {
      groupLabel: 'Pilihan bahasa antarmuka',
      idLabel: 'ID — Pilih Bahasa Indonesia',
      enLabel: 'EN — Pilih Bahasa Inggris',
    },
    announcements: {
      viewChanged: 'Menampilkan halaman {view}.',
      viewChangedWithReference: 'Menampilkan halaman {view} pada entri referensi yang dipilih.',
      languageChanged: 'Bahasa tampilan diubah ke Bahasa Indonesia.',
    },
    actions: {
      backToHome: 'Kembali ke Beranda',
      backToReflection: 'Kembali ke Refleksi Mandiri',
      openResources: 'Buka Rujukan & Bantuan',
      resourcesShort: 'Rujukan & Bantuan',
    },
    externalLinkSrOnly: '(membuka situs eksternal di tab baru)',
    footerText:
      'Platform Asesmen Mandiri & Psikoedukasi Interaktif · Fokus Awal: Stres dan Burnout Akademik Mahasiswa',
    creator: {
      attribution: 'Dikembangkan oleh Yakob Yenbiser Marindal',
      copyrightLicense: '© 2026 · MIT License',
      githubLabel: 'GitHub',
    },
    soundToggle: {
      labelOn: 'Suara: Aktif',
      labelOff: 'Suara: Mati',
      ariaOn: 'Efek suara lembut aktif. Tekan untuk mematikan.',
      ariaOff: 'Efek suara lembut nonaktif. Tekan untuk mengaktifkan.',
      announcedOn: 'Efek suara lembut diaktifkan.',
      announcedOff: 'Efek suara lembut dimatikan.',
      unsupported: 'Peramban ini tidak mendukung Web Audio API sehingga efek suara tetap nonaktif.',
    },
    privacy: {
      badgeTitle: '100% Diproses di Perangkat Anda — Tanpa Pelacakan',
      badgeScopeNote:
        'Jawaban refleksi, skor, dan rencana 72 jam diproses di memori sesi peramban tanpa kode analitik, pelacak, cookie aplikasi, atau pengiriman ke server. Catatan: log akses standar tingkat hosting berada di luar kode aplikasi.',
      shortScope: 'Diproses di memori sesi peramban tanpa pelacak aplikasi.',
    },
    share: {
      toggleLabel: 'Bagikan',
      panelTitle: 'Bagikan platform ini',
      privacyNote: 'Jawaban asesmen dan catatan refleksi pribadi Anda tidak ikut dibagikan.',
      previewLabel: 'Pratinjau pesan undangan',
      copyButton: 'Salin Pesan & Tautan',
      nativeShareButton: 'Bagikan via Aplikasi',
      closeButton: 'Tutup',
      copiedSuccess: 'Tersalin! Siap ditempel ke WhatsApp atau pesan lain.',
      copyUnsupported:
        'Penyalinan otomatis tidak tersedia. Salin pesan dari kotak pratinjau.',
      copyFailed:
        'Penyalinan otomatis gagal. Salin pesan langsung dari kotak pratinjau.',
      nativeShareSuccess: 'Undangan siap dibagikan melalui aplikasi pilihan Anda.',
      nativeShareFailed:
        'Berbagi melalui aplikasi tidak tersedia saat ini. Salin pesan dari kotak pratinjau.',
    },
    print: {
      buttonLabel: 'Cetak / Simpan PDF',
      buttonAria:
        'Buka dialog cetak peramban untuk mencetak atau menyimpan laporan refleksi sebagai PDF',
      dialogHint:
        'Membuka dialog cetak peramban (Anda dapat memilih opsi Simpan sebagai PDF bila tersedia).',
      reportTitle: 'Ringkasan Refleksi Mandiri & Rencana Pemulihan 72 Jam',
      reportSubtitle:
        'Platform Asesmen Mandiri & Psikoedukasi Interaktif · Dokumen Edukatif Non-Diagnosis',
      disclaimerHeading: 'Disclaimer Non-Diagnosis',
      disclaimerBody:
        'Dokumen ini merupakan ringkasan refleksi mandiri dan rencana tindakan edukatif pribadi, bukan hasil pemeriksaan klinis, bukan instrumen psikometri terstandar, bukan diagnosis psikologis, dan bukan pengganti konsultasi dengan tenaga profesional kesehatan mental.',
      bibliographyHeading: 'Daftar Pustaka Relevan (APA 7)',
      bibliographyNote:
        'Daftar pustaka berikut memuat referensi kanonis APA 7 yang relevan dengan zona refleksi dan strategi pada dokumen ini.',
    },
  },

  home: {
    eyebrow: 'Refleksi Mandiri & Psikoedukasi',
    title: 'Platform Asesmen Mandiri & Psikoedukasi Interaktif',
    lead: 'Platform ini dikembangkan sebagai sarana refleksi mandiri dan psikoedukasi bagi mahasiswa untuk mengenali pengalaman stres serta burnout akademik secara lebih terstruktur, tenang, dan mudah dipahami.',
    scope: {
      topicTitle: 'Fokus Topik',
      topicText:
        'Mengenalkan ruang lingkup stres akademik dan kelelahan belajar (burnout akademik) yang dapat dihadapi mahasiswa dalam menjalani tuntutan perkuliahan.',
      purposeTitle: 'Tujuan Penggunaan',
      purposeText:
        'Menjadi ruang refleksi awal yang bersifat edukatif untuk membantu mahasiswa memahami pengalaman belajarnya sebelum mempertimbangkan langkah lanjutan.',
    },
    disclaimer: {
      badge: 'Penting Dibaca',
      title: 'Disclaimer Etis',
      intro: 'Sebelum menggunakan platform ini, harap pahami batasan penggunaan berikut:',
      items: [
        'Platform ini ditujukan semata-mata untuk keperluan edukasi dan refleksi mandiri.',
        'Platform ini bukan alat diagnosis psikologis dan tidak digunakan untuk menentukan kondisi klinis seseorang.',
        'Informasi di dalamnya tidak menggantikan pemeriksaan, asesmen, maupun konsultasi dengan tenaga profesional.',
        'Pengguna tidak boleh menganggap informasi atau hasil refleksi pada platform ini sebagai penetapan diagnosis.',
      ],
    },
    action: {
      title: 'Langkah Awal Refleksi',
      description:
        'Setelah membaca pengantar dan Disclaimer Etis di atas, Anda dapat menekan tombol di bawah ini untuk membuka modul refleksi mandiri.',
      startButton: 'Mulai Refleksi Mandiri',
      resourcesButton: 'Rujukan Ilmiah & Layanan Bantuan',
    },
  },

  reflection: {
    eyebrow: 'Refleksi Edukatif · Non-Diagnosis',
    title: 'Refleksi Mandiri',
    lead: 'Luangkan waktu sejenak untuk mengenali pengalaman Anda terkait tuntutan akademik selama dua minggu terakhir.',
    noticePrefix: 'Catatan Non-Diagnosis:',
    noticeText:
      'Modul ini adalah sarana refleksi mandiri edukatif, bukan alat diagnosis psikologis, bukan instrumen psikometri terstandar, dan bukan pengganti pemeriksaan tenaga profesional.',
    timeframeInstruction:
      'Dalam dua minggu terakhir, seberapa sering Anda mengalami hal-hal berikut?',
    methodologyNote:
      'Rentang skor dan label zona merupakan kategori refleksi edukatif yang ditetapkan untuk aplikasi ini, bukan cut-off klinis, bukan norma populasi, bukan hasil uji validitas/reliabilitas, dan bukan dasar penetapan diagnosis psikologis.',
    progress: {
      sectionLabel: 'Progres pengisian refleksi',
      title: 'Progres Pengisian',
      barLabel: 'Progres pengisian refleksi mandiri',
      countText: '{answered} dari {total} butir terjawab',
    },
    dimensionTag: 'Dimensi {index}',
    dimensionItemCount: '{count} pernyataan',
    itemError: 'Pilih salah satu jawaban untuk pernyataan ini.',
    submitButton: 'Lihat Ringkasan Skor',
    validation: {
      missingSingle:
        'Masih ada {count} pernyataan yang belum dijawab. Lengkapi terlebih dahulu untuk melihat ringkasan refleksi.',
      missingPlural:
        'Masih ada {count} pernyataan yang belum dijawab. Lengkapi terlebih dahulu untuk melihat ringkasan refleksi.',
    },
    answerOptions: {
      0: 'Tidak Pernah',
      1: 'Sesekali',
      2: 'Cukup Sering',
      3: 'Hampir Setiap Hari',
    },
    dimensions: {
      academic: {
        label: 'Beban Akademik',
      },
      energy: {
        label: 'Kelelahan Energi/Emosi',
      },
      focus: {
        label: 'Fokus & Motivasi Belajar',
      },
    },
    items: {
      'academic-1': 'Saya merasa jumlah tugas dan tuntutan perkuliahan sulit saya kelola.',
      'academic-2': 'Saya merasa tertekan oleh tenggat waktu atau jadwal akademik.',
      'academic-3':
        'Saya kesulitan membagi waktu antara kegiatan akademik dan kebutuhan pribadi.',
      'energy-1': 'Saya merasa kehabisan energi setelah menjalani kegiatan akademik.',
      'energy-2': 'Urusan perkuliahan membuat saya merasa terkuras secara emosional.',
      'energy-3':
        'Setelah menyelesaikan kegiatan akademik, saya membutuhkan waktu lebih lama untuk memulihkan energi.',
      'focus-1': 'Saya sulit mempertahankan konsentrasi ketika belajar atau mengerjakan tugas.',
      'focus-2': 'Dorongan saya untuk memulai atau menyelesaikan tugas akademik berkurang.',
      'focus-3': 'Saya menunda tugas akademik karena merasa kewalahan.',
    },
    zones: {
      controlled: {
        label: 'Beban Terkendali',
        description:
          'Jawaban Anda selama dua minggu terakhir menggambarkan frekuensi pengalaman tekanan akademik yang relatif rendah dalam skema refleksi ini. Label ini bersifat deskriptif edukatif dan bukan pernyataan bebas stres maupun diagnosis.',
      },
      attention: {
        label: 'Perlu Perhatian & Jeda',
        description:
          'Jawaban Anda selama dua minggu terakhir menggambarkan pengalaman tekanan akademik, kelelahan, atau hambatan fokus yang muncul cukup terasa. Label ini bersifat reflektif edukatif sebagai pengingat untuk meninjau ritme belajar dan jeda, bukan diagnosis klinis.',
      },
      'high-load': {
        label: 'Beban Akademik Tinggi',
        description:
          'Jawaban Anda selama dua minggu terakhir menggambarkan tingginya frekuensi pengalaman beban akademik, kelelahan energi/emosi, atau penurunan fokus dalam skema refleksi ini. Label ini bersifat edukatif non-diagnosis; jika tekanan terasa berat atau berkepanjangan, pertimbangkan berkonsultasi dengan tenaga profesional.',
      },
    },
    summary: {
      eyebrow: 'Ringkasan Edukatif · Non-Diagnosis',
      heading: 'Ringkasan Skor Refleksi',
      totalScoreLabel: 'Skor Total',
      ofMax: 'dari {max}',
      zoneLabel: 'Zona Refleksi',
      zoneRange: 'Rentang skor {range}',
      dimensionsHeading: 'Sub-skor Dimensi',
      dimensionsHint: 'Rentang tiap dimensi 0–9 (penjumlahan deskriptif non-klinis).',
      dimensionValue: '{score} dari {max}',
      resetButton: 'Ulangi Refleksi',
    },
    chart: {
      heading: 'Profil Tiga Dimensi Refleksi',
      subtitle: 'Visualisasi perbandingan sub-skor tiga dimensi pada skala deskriptif 0–9 (non-klinis).',
      ariaSummary:
        'Grafik batang horizontal profil tiga dimensi refleksi: {academicLabel} {academicScore} dari {max}, {energyLabel} {energyScore} dari {max}, {focusLabel} {focusScore} dari {max}.',
      scaleLabel: 'Skala sub-skor per dimensi (0 hingga 9)',
      scoreShort: '{score} / {max}',
    },
    microBreak: {
      eyebrow: 'Praktik Singkat · Edukatif Non-Klinis',
      heading: 'Jeda Mikro 90 Detik',
      lead: 'Luangkan 90 detik untuk berhenti sejenak sebelum meninjau materi psikoedukasi atau melanjutkan aktivitas akademik.',
      timeAria: 'Sisa waktu jeda mikro',
      progressLabel: 'Progres jeda mikro 90 detik',
      controlsLabel: 'Kontrol timer jeda mikro 90 detik',
      startButton: 'Mulai',
      resumeButton: 'Lanjutkan',
      restartButton: 'Mulai Lagi',
      pauseButton: 'Jeda',
      resetButton: 'Ulangi',
      status: {
        idle: 'Siap dimulai',
        running: 'Sedang berlangsung',
        paused: 'Dijeda',
        completed: 'Selesai',
      },
      phaseBadge: 'Fase {number} dari 3 · Detik {range}',
      activeMarker: 'Aktif',
      phases: [
        {
          range: '00–30',
          title: 'Arahkan Perhatian',
          guidance: 'Berhenti sejenak dan arahkan perhatian pada kondisi sekitar.',
        },
        {
          range: '30–60',
          title: 'Longgarkan Ketegangan',
          guidance:
            'Lepaskan ketegangan aktivitas secara nyaman tanpa memaksakan gerakan atau pola napas tertentu.',
        },
        {
          range: '60–90',
          title: 'Pilih Langkah Kecil',
          guidance: 'Tentukan satu langkah kecil yang realistis untuk dilanjutkan.',
        },
      ],
      completionMessage:
        'Jeda mikro 90 detik selesai. Anda dapat kembali melanjutkan aktivitas secara bertahap sesuai ritme yang terasa nyaman.',
      announcements: {
        started: 'Jeda mikro 90 detik dimulai. Fase 1 dari 3.',
        resumed: 'Jeda mikro dilanjutkan.',
        paused: 'Jeda mikro dijeda pada {time}.',
        reset: 'Jeda mikro diatur ulang ke 01:30.',
        phaseChanged: 'Memasuki fase {number} dari 3: {guidance}',
        completed: 'Jeda mikro 90 detik selesai.',
      },
      referenceNoteBefore:
        'Aktivitas ini adalah praktik refleksi dan jeda edukatif, bukan terapi klinis maupun pengobatan. Gagasan umum mengenai jeda singkat dan strategi pengelolaan stres mahasiswa merujuk pada literatur umum ',
      referenceNoteAfter:
        '; panduan 90 detik ini merupakan adaptasi edukatif aplikasi, bukan protokol spesifik yang diuji langsung oleh kedua penelitian tersebut.',
    },
    actionPlan: {
      eyebrow: 'Rencana Tindakan Mandiri · 72 Jam',
      heading: 'Penyusun Rencana Pemulihan 72 Jam',
      lead: 'Pilih 1 hingga 3 strategi coping dari kartu psikoedukasi yang tampil pada hasil refleksi Anda untuk menyusun kartu rencana pribadi selama 72 jam ke depan.',
      counterText: '{count}/{max} strategi dipilih',
      rangeHint:
        'Minimum {min}, maksimum {max} strategi. Pilihan disimpan hanya di memori sesi saat ini.',
      pickerGroupLabel: 'Pilih 1 sampai 3 strategi untuk rencana 72 jam',
      sourceZoneTag: 'Strategi Zona Anda',
      sourceDimensionTag: 'Dimensi · {dimension}',
      selectAction: 'Pilih',
      selectedAction: 'Dipilih',
      removeButton: 'Hapus',
      removeButtonAria: 'Hapus strategi {title} dari rencana 72 jam',
      clearButton: 'Kosongkan Pilihan',
      feedback: {
        added: 'Strategi ditambahkan ({count}/{max} strategi dipilih).',
        removed: 'Strategi dihapus ({count}/{max} strategi dipilih).',
        limitReached:
          'Batas maksimal 3 strategi telah tercapai. Hapus salah satu pilihan terlebih dahulu untuk mengganti strategi.',
        invalidStrategy: 'Strategi tidak tersedia pada hasil refleksi saat ini.',
        cleared: 'Seluruh pilihan rencana 72 jam dikosongkan.',
      },
      card: {
        title: 'Kartu Rencana Pemulihan 72 Jam',
        timeframeBadge: 'Ruang Waktu: 72 Jam ke Depan',
        disclaimer:
          'Kartu ini merupakan rencana tindakan mandiri yang bersifat edukatif, bukan rencana terapi medis dan tidak menjamin pemulihan kondisi psikologis tertentu.',
        emptyTitle: 'Belum ada strategi yang dipilih',
        emptyText:
          'Pilih minimal 1 dan maksimal 3 strategi pada daftar di atas agar muncul pada Kartu Rencana Pemulihan 72 Jam Anda.',
        emptyPrintNote: 'Belum ada strategi yang dipilih saat dokumen ini dicetak.',
        guideHeading: 'Petunjuk Singkat Penggunaan Rencana',
        guideItems: [
          'Mulai dari satu langkah paling kecil dalam 24 jam pertama sesuai kapasitas energi Anda hari ini.',
          'Sesuaikan ulang langkah secara fleksibel bila jadwal kuliah berubah tanpa menyalahkan diri sendiri.',
          'Bila tekanan terasa berat atau berkepanjangan, pertimbangkan menghubungi konseling kampus atau layanan bantuan resmi.',
        ],
      },
    },
  },

  psychoeducation: {
    eyebrow: 'Materi Edukatif · Non-Klinis',
    heading: 'Psikoedukasi & Strategi Coping',
    nonClinicalNote:
      'Materi di bawah ini bersifat edukatif umum untuk membantu refleksi dan pengelolaan diri sehari-hari. Informasi ini bukan diagnosis psikologis, bukan terapi klinis, dan bukan pengganti konsultasi dengan tenaga profesional.',
    inlineCitationAria: 'Lihat rujukan {citation} di Daftar Pustaka',
    primaryZoneBadge: 'Zona Anda',
    scoreRange: 'Rentang skor {range}',
    primaryStrategiesLabel: 'Strategi Praktis yang Dapat Dicoba',
    previewStrategiesLabel: 'Strategi Praktis (3 Pilihan)',
    practicalStepsLabel: 'Langkah yang dapat dicoba:',
    unavailable: {
      eyebrow: 'Psikoedukasi & Strategi Coping',
      heading: 'Rekomendasi Psikoedukasi Belum Tersedia',
      defaultMessage: 'Rekomendasi psikoedukasi belum tersedia untuk hasil refleksi ini.',
      reasons: {
        INVALID_INPUT:
          'Hasil refleksi tidak sesuai format sehingga rekomendasi psikoedukasi belum dapat ditampilkan.',
        INCOMPLETE_SCORING:
          'Rekomendasi psikoedukasi hanya dapat ditampilkan setelah seluruh pernyataan refleksi terjawab dengan lengkap dan valid.',
        INVALID_SCORING_STATE:
          'Status kelengkapan jawaban tidak valid sehingga rekomendasi tidak dapat ditampilkan.',
        INVALID_TOTAL_SCORE:
          'Skor total berada di luar rentang 0–27 atau bukan bilangan bulat valid sehingga rekomendasi tidak tersedia.',
        INVALID_DIMENSION_SCORES:
          'Data sub-skor dimensi tidak tersedia dalam format yang benar sehingga rekomendasi tidak dapat ditampilkan.',
        INCOMPLETE_DIMENSIONS:
          'Data sub-skor ketiga dimensi refleksi belum lengkap sehingga rekomendasi tidak dapat ditampilkan.',
        INVALID_DIMENSION_SCORE_RANGE:
          'Terdapat sub-skor dimensi di luar rentang 0–9 atau tidak valid sehingga rekomendasi tidak tersedia.',
        SCORE_SUM_MISMATCH:
          'Skor total tidak sesuai dengan jumlah ketiga sub-skor dimensi sehingga rekomendasi tidak dapat ditampilkan.',
        INVALID_ZONE:
          'Informasi zona refleksi tidak valid sehingga rekomendasi tidak dapat ditampilkan.',
        UNKNOWN_ZONE:
          'Zona refleksi tidak dikenal sehingga kartu psikoedukasi tidak dapat ditentukan.',
        ZONE_SCORE_MISMATCH:
          'Zona refleksi tidak selaras dengan skor total sehingga rekomendasi tidak dapat ditampilkan.',
        MISSING_ZONE_CARD: 'Materi kartu psikoedukasi untuk zona refleksi ini belum tersedia.',
        MISSING_DIMENSION_PACKAGE:
          'Paket strategi untuk salah satu dimensi refleksi tidak ditemukan pada sumber data.',
      },
    },
    dimensionsSection: {
      heading: 'Strategi Berdasarkan Dimensi Refleksi',
      allZeroBadge: 'Seluruh Sub-skor Bernilai 0',
      allZeroMessage:
        'Tidak ada dimensi yang memiliki skor lebih tinggi pada refleksi ini. Anda tetap dapat membaca strategi umum pada kartu zona utama apabila dirasa bermanfaat.',
      fallbackBadge: 'Dimensi Sub-skor Tertinggi',
      singleBadge: 'Sub-skor Tertinggi · {dimension} ({score} dari {max})',
      twoWayTieBadge: 'Skor Seri · 2 Dimensi Tertinggi ({score} dari {max})',
      threeWayTieBadge: 'Skor Seri · 3 Dimensi Setara ({score} dari {max})',
      singleMessage:
        'Dimensi {dimension} memperoleh sub-skor tertinggi ({score} dari {max}) pada refleksi ini. Anda dapat meninjau paket strategi di bawah sebagai ide pengelolaan diri awal.',
      twoWayTieMessage:
        'Terdapat dua dimensi dengan sub-skor tertinggi yang sama ({score} dari {max}), yaitu {first} dan {second}. Kedua paket strategi ditampilkan setara sesuai urutan refleksi.',
      threeWayTieMessage:
        'Ketiga dimensi memperoleh sub-skor tertinggi yang sama ({score} dari {max}). Tidak ada satu dimensi yang dipilih secara sepihak; seluruh paket strategi ditampilkan setara sesuai urutan refleksi.',
      subScoreTag: 'Sub-skor {score} dari {max}',
    },
    otherZones: {
      badge: 'Bahan Bacaan Tambahan',
      heading: 'Bahan Bacaan Zona Lain',
      introBefore:
        'Anda dapat membaca ringkasan dua zona refleksi lainnya sebagai bahan belajar tambahan. Membuka kartu di bawah ini tidak mengubah skor maupun zona asli Anda (',
      introAfter: ').',
      controlsLabel: 'Pilih bahan bacaan zona lain',
      metaOpen: 'Skor {range} · Sedang Dibuka',
      metaClosed: 'Skor {range} · Buka Bahan Bacaan',
      statusOpened:
        'Menampilkan bahan bacaan zona lain: {previewZone}. Hasil refleksi Anda tetap {primaryZone}.',
      statusClosed:
        'Bahan bacaan zona lain ditutup. Kembali ke kartu zona Anda: {primaryZone}.',
      previewBadge: 'Bahan Bacaan Zona Lain',
      notYourResultBadge: 'Bukan Hasil Refleksi Anda',
      previewNoteBefore: 'Hasil refleksi Anda tetap pada zona ',
      previewNoteMiddle: ' (rentang skor {range}). Kartu di bawah ini hanya ditampilkan sebagai bahan bacaan edukatif tambahan.',
      closeButton: 'Kembali ke Kartu Zona Anda',
    },
    resourcesCallout: {
      eyebrow: 'Rujukan Ilmiah & Bantuan',
      heading: 'Telusuri Daftar Pustaka APA 7 & Layanan Bantuan',
      text: 'Anda dapat membaca daftar lengkap enam referensi ilmiah yang mendukung materi edukasi di atas, memahami Transparansi Metodologis, atau melihat kotak layanan bantuan Indonesia dan direktori global. Jawaban dan hasil refleksi Anda tetap terjaga selama sesi ini.',
      button: 'Buka Rujukan & Bantuan',
    },
    zoneCards: {
      controlled: {
        title: 'Menjaga Ritme Belajar dan Ruang Pemulihan',
        introduction:
          'Hasil refleksi Anda berada pada rentang skor 0–9 (Beban Terkendali). Kondisi ini memberi ruang yang baik untuk mempertahankan kebiasaan belajar yang sudah membantu sekaligus menjaga keseimbangan harian.',
        description:
          'Meskipun frekuensi tekanan akademik yang Anda rasakan dua minggu terakhir relatif rendah dalam refleksi ini, beban kuliah dapat berubah mengikuti jadwal tugas dan ujian. Memelihara ritme kerja yang wajar dan mengenali tanda awal kelelahan membantu Anda tetap siap menghadapi periode kuliah yang lebih padat. Sesuaikan setiap ide berikut dengan kondisi dan kebutuhan Anda.',
        closingNote:
          'Tidak semua strategi harus dilakukan sekaligus. Anda dapat memilih satu kebiasaan kecil yang paling selaras dengan ritme kuliah Anda saat ini.',
        strategies: {
          'controlled-strategy-1': {
            title: 'Pertahankan Kebiasaan Pengelolaan Akademik yang Sudah Berjalan',
            explanation:
              'Cara belajar yang terasa nyaman saat ini merupakan modal penting untuk pekan-pekan kuliah yang lebih sibuk.',
            practicalSteps: [
              'Catat satu atau dua kebiasaan yang selama ini paling membantu Anda menyelesaikan tugas dengan tenang.',
              'Sisihkan waktu singkat setiap awal pekan untuk melihat daftar tugas, jadwal kelas, dan tenggat terdekat.',
              'Pertahankan target harian yang wajar agar ritme belajar tetap stabil tanpa perlu memaksakan diri.',
            ],
          },
          'controlled-strategy-2': {
            title: 'Jaga Keseimbangan Akademik dan Waktu Pemulihan Energi',
            explanation:
              'Waktu istirahat bukan hadiah setelah selesai bekerja, melainkan kebutuhan rutin agar energi fisik dan pikiran tetap terjaga.',
            practicalSteps: [
              'Tentukan jam berhenti belajar pada malam hari agar Anda memiliki waktu beristirahat dan tidur yang cukup.',
              'Jadwalkan kegiatan non-akademik sederhana yang Anda nikmati, seperti berjalan santai, berbincang, atau menekuni hobi.',
              'Sisipkan jeda singkat di antara sesi belajar meskipun Anda merasa masih sanggup melanjutkan.',
            ],
          },
          'controlled-strategy-3': {
            title: 'Kenali Tanda Awal Saat Beban Mulai Meningkat',
            explanation:
              'Menyadari perubahan kecil sejak dini memudahkan Anda menyesuaikan ritme sebelum tuntutan terasa menumpuk.',
            practicalSteps: [
              'Luangkan lima menit di akhir pekan untuk mengecek kondisi energi, kualitas tidur, dan kenyamanan saat belajar.',
              'Perhatikan sinyal awal seperti mulai sering menunda tugas, cepat lelah, atau sulit berkonsentrasi.',
              'Jika jadwal mulai padat, Anda dapat mencoba menyesuaikan ulang prioritas lebih awal sebelum tenggat berdekatan.',
            ],
          },
        },
      },
      attention: {
        title: 'Menata Ulang Prioritas dan Memberi Ruang Jeda',
        introduction:
          'Hasil refleksi Anda berada pada rentang skor 10–18 (Perlu Perhatian & Jeda). Jawaban Anda menggambarkan adanya tekanan akademik, kelelahan, atau hambatan fokus yang cukup terasa dalam dua minggu terakhir.',
        description:
          'Rentang ini dapat menjadi pengingat untuk berhenti sejenak dan meninjau ulang beban yang sedang Anda pikul. Mengalami tekanan saat tuntutan perkuliahan menumpuk adalah hal yang wajar dan tidak menandakan kegagalan pribadi. Anda dapat mencoba langkah-langkah sederhana berikut secara bertahap sesuai kondisi Anda.',
        closingNote:
          'Mulailah dari langkah yang paling mungkin dilakukan hari ini. Tidak masalah apabila satu cara belum langsung cocok—Anda dapat menyesuaikannya dengan kebutuhan diri Anda.',
        strategies: {
          'attention-strategy-1': {
            title: 'Kenali Sumber Tekanan dan Atur Ulang Prioritas',
            explanation:
              'Melihat daftar tuntutan secara tertulis sering membantu mengurangi rasa penuh di kepala dan memperjelas hal yang perlu didahulukan.',
            practicalSteps: [
              'Tuliskan seluruh tugas, ujian, dan kegiatan pekan ini dalam satu daftar sederhana.',
              'Pilih maksimal dua hingga tiga hal dengan tenggat terdekat atau dampak terbesar sebagai fokus utama.',
              'Pertimbangkan untuk menunda atau menyederhanakan kegiatan tambahan yang belum mendesak minggu ini.',
            ],
          },
          'attention-strategy-2': {
            title: 'Bagi Pekerjaan Besar Menjadi Langkah Kecil',
            explanation:
              'Tugas yang tampak besar sering kali terasa lebih ringan ketika dipecah menjadi bagian yang dapat diselesaikan dalam waktu singkat.',
            practicalSteps: [
              'Pecah satu tugas utama menjadi 3–4 sub-tugas kecil, misalnya membaca instruksi, membuat kerangka, lalu menulis bagian pertama.',
              'Mulailah dari langkah yang paling mungkin dilakukan dalam 15–20 menit tanpa menuntut hasil sempurna sejak awal.',
              'Tandai setiap bagian kecil yang selesai agar Anda dapat melihat progres secara nyata.',
            ],
          },
          'attention-strategy-3': {
            title: 'Sediakan Ruang Pemulihan dan Minta Dukungan Secara Wajar',
            explanation:
              'Memaksakan diri terus belajar saat energi menurun dapat membuat proses belajar terasa semakin berat.',
            practicalSteps: [
              'Ambil jeda 10–15 menit setelah satu sesi belajar untuk menjauh sejenak dari layar, minum air, atau meregangkan tubuh.',
              'Jaga kebutuhan dasar harian seperti waktu tidur dan pola makan agar tubuh memiliki ruang memulihkan tenaga.',
              'Jika ada materi atau instruksi tugas yang membingungkan, Anda dapat bertanya kepada teman, asisten, atau dosen pembimbing.',
            ],
          },
        },
      },
      'high-load': {
        title: 'Meringankan Beban Bertahap dan Membuka Ruang Dukungan',
        introduction:
          'Hasil refleksi Anda berada pada rentang skor 19–27 (Beban Akademik Tinggi). Jawaban Anda menggambarkan bahwa tuntutan belajar, kelelahan energi atau emosi, maupun hambatan fokus terasa cukup berat dalam dua minggu terakhir.',
        description:
          'Skor pada zona ini bersifat edukatif dan bukan diagnosis psikologis, melainkan sinyal bahwa kondisi yang Anda jalani saat ini layak mendapat perhatian dan perawatan yang lebih lembut. Saat beban terasa penuh, fokus utama bukan menyelesaikan segalanya sekaligus, melainkan menyaring kebutuhan paling mendesak, menjaga ruang pemulihan, dan mempertimbangkan dukungan dari sekitar.',
        closingNote:
          'Anda tidak perlu menerapkan semua langkah sekaligus. Ambillah satu langkah kecil yang terasa paling aman dan terjangkau hari ini, dan jangan ragu mempertimbangkan dukungan profesional bila diperlukan.',
        strategies: {
          'high-load-strategy-1': {
            title: 'Saring Kebutuhan Paling Mendesak dan Kurangi Penumpukan',
            explanation:
              'Menetapkan prioritas yang realistis membantu Anda mengarahkan tenaga yang terbatas pada hal-hal yang paling penting terlebih dahulu.',
            practicalSteps: [
              'Identifikasi satu atau dua kewajiban akademik yang benar-benar mendesak dalam 48–72 jam ke depan.',
              'Izinkan diri Anda menurunkan standar kesempurnaan sementara dan berfokus pada target "selesai dengan memadai".',
              'Bila beban terasa melampaui kapasitas saat ini, Anda dapat mempertimbangkan berdiskusi dengan dosen wali atau pembimbing mengenai penyesuaian jadwal tugas.',
            ],
          },
          'high-load-strategy-2': {
            title: 'Beri Ruang Pemulihan Energi dan Emosi Tanpa Menyalahkan Diri',
            explanation:
              'Rasa lelah berkepanjangan menandakan tubuh dan pikiran membutuhkan istirahat, bukan tambahan kritik terhadap diri sendiri.',
            practicalSteps: [
              'Prioritaskan pemenuhan kebutuhan dasar seperti tidur, makan teratur, dan hidrasi sebelum memaksakan sesi belajar panjang.',
              'Sisihkan blok waktu istirahat singkat setiap hari tanpa membawa tugas kuliah atau memantau pesan akademik.',
              'Kurangi komitmen tambahan di luar kewajiban inti untuk sementara agar ruang pemulihan Anda tetap terjaga.',
            ],
          },
          'high-load-strategy-3': {
            title: 'Pertimbangkan Dukungan dari Orang Tepercaya atau Tenaga Profesional',
            explanation:
              'Anda tidak harus menanggung seluruh tekanan akademik sendirian; berbicara dengan pihak lain dapat membantu melihat pilihan langkah dengan lebih jernih.',
            practicalSteps: [
              'Ceritakan apa yang Anda rasakan kepada orang tepercaya, seperti teman dekat, keluarga, atau kerabat.',
              'Untuk kendala teknis perkuliahan, pertimbangkan belajar bersama atau meminta penjelasan kepada rekan sekelas maupun pembimbing akademik.',
              'Apabila beban terasa sulit dikelola sendiri atau berlangsung berlarut-larut, pertimbangkan berkonsultasi dengan layanan konseling kampus, puskesmas, atau tenaga profesional kesehatan mental.',
            ],
          },
        },
      },
    },
    dimensionPackages: {
      academic: {
        title: 'Strategi Praktis: Mengelola Beban Akademik',
        introduction:
          'Strategi ini dapat Anda coba ketika jumlah tugas, jadwal kuliah, dan tenggat waktu terasa padat atau sulit dibagi dengan kebutuhan pribadi.',
        strategies: {
          'academic-strategy-1': {
            title: 'Tentukan Prioritas Berdasarkan Tenggat dan Dampak',
            explanation:
              'Membedakan tugas yang mendesak dari yang dapat dikerjakan nanti membantu Anda mengalokasikan waktu secara lebih terarah.',
            practicalSteps: [
              'Kumpulkan seluruh tenggat tugas dan jadwal ujian pekan ini di satu tempat yang mudah dilihat.',
              'Kelompokkan tugas ke dalam tiga kategori: perlu dikerjakan hari ini, minggu ini, dan dapat menunggu.',
              'Kerjakan satu prioritas utama terlebih dahulu sebelum berpindah ke daftar berikutnya.',
            ],
          },
          'academic-strategy-2': {
            title: 'Pecah Tugas Besar Menjadi Bagian Kecil yang Terukur',
            explanation:
              'Memecah proyek atau makalah menjadi sub-tugas konkret memudahkan Anda memulai dan memantau tenggat tanpa kewalahan.',
            practicalSteps: [
              'Tulis tahapan sederhana untuk setiap tugas besar, seperti mencari bahan, menyusun poin utama, menulis draf, dan memeriksa ulang.',
              'Tetapkan tenggat pribadi yang lebih awal 1–2 hari untuk tahap awal agar ada ruang cadangan bila muncul kendala.',
              'Fokus menyelesaikan satu tahap kecil pada satu waktu, bukan seluruh tugas sekaligus.',
            ],
          },
          'academic-strategy-3': {
            title: 'Susun Jadwal Realistis Lengkap dengan Waktu Istirahat',
            explanation:
              'Jadwal yang terlalu padat sering sulit dijalankan; menyisakan ruang jeda membuat rencana belajar lebih mudah diikuti.',
            practicalSteps: [
              'Perkirakan durasi pengerjaan secara realistis dan tambahkan waktu cadangan sekitar 20–30 menit untuk hal tak terduga.',
              'Masukkan waktu makan, tidur, dan istirahat sebagai bagian resmi dalam jadwal, bukan hanya waktu sisa.',
              'Tinjau ulang jadwal di akhir hari dan pindahkan sisa tugas secara wajar tanpa menyalahkan diri sendiri.',
            ],
          },
        },
      },
      energy: {
        title: 'Strategi Praktis: Memulihkan Energi dan Emosi',
        introduction:
          'Strategi ini dapat menjadi pilihan ketika aktivitas perkuliahan membuat tenaga fisik atau emosi terasa cepat terkuras dan membutuhkan waktu lebih lama untuk pulih.',
        strategies: {
          'energy-strategy-1': {
            title: 'Beri Jeda Transisi Setelah Aktivitas Akademik',
            explanation:
              'Memberikan jarak singkat antara satu aktivitas akademik dan berikutnya membantu tubuh dan pikiran meredakan ketegangan.',
            practicalSteps: [
              'Setelah kelas atau sesi belajar selesai, luangkan 10–15 menit tanpa langsung membuka tugas baru.',
              'Lakukan peregangan ringan, minum air putih, atau keluar ruangan sejenak untuk mengganti suasana.',
              'Matikan atau senyapkan notifikasi grup akademik selama waktu istirahat agar jeda terasa lebih utuh.',
            ],
          },
          'energy-strategy-2': {
            title: 'Pilih Aktivitas Pemulihan Sederhana Sesuai Kebutuhan',
            explanation:
              'Setiap orang memiliki cara pemulihan berbeda; kegiatan singkat yang menenangkan dapat disesuaikan dengan kondisi energi Anda.',
            practicalSteps: [
              'Kenali jenis lelah yang paling dominan saat ini—apakah lebih butuh istirahat fisik, ketenangan dari keramaian, atau jeda dari layar.',
              'Lakukan aktivitas pemulihan sederhana selama 15–30 menit, seperti tidur siang singkat, mendengarkan musik tenang, atau berjalan santai.',
              'Utamakan pemulihan dasar seperti tidur cukup dan makan teratur sebagai fondasi energi harian.',
            ],
          },
          'energy-strategy-3': {
            title: 'Kenali Batas Kemampuan Tanpa Menyalahkan Diri Sendiri',
            explanation:
              'Menyadari bahwa kapasitas energi harian memiliki batas membantu Anda mengambil keputusan yang lebih bijak dan welas asih.',
            practicalSteps: [
              'Gunakan bahasa yang lebih netral kepada diri sendiri saat lelah, misalnya "Saya sedang butuh istirahat" alih-alih menilai diri kurang mampu.',
              'Sesuaikan target belajar pada hari ketika energi sedang rendah dengan memilih tugas yang lebih ringan.',
              'Pertimbangkan untuk mengatakan tidak atau menunda kegiatan non-wajib ketika jadwal dan emosi sedang padat.',
            ],
          },
        },
      },
      focus: {
        title: 'Strategi Praktis: Menjaga Fokus dan Motivasi Belajar',
        introduction:
          'Strategi ini dapat Anda coba ketika konsentrasi mudah terpecah, dorongan memulai tugas menurun, atau rasa kewalahan membuat tugas sering tertunda.',
        strategies: {
          'focus-strategy-1': {
            title: 'Mulai Tugas dari Langkah Paling Kecil dengan Target Realistis',
            explanation:
              'Memulai sering menjadi bagian tersulit saat merasa kewalahan; langkah awal yang sangat sederhana membantu menurunkan hambatan memulai.',
            practicalSteps: [
              'Pilih satu aksi awal berdurasi 5–10 menit, seperti membuka dokumen, menuliskan judul, atau membaca satu halaman materi.',
              'Tetapkan target belajar yang konkret dan terjangkau untuk satu sesi, bukan target yang terlalu luas.',
              'Jika setelah 10 menit Anda ingin berhenti sejenak, hargai bahwa Anda sudah berhasil memulai langkah pertama.',
            ],
          },
          'focus-strategy-2': {
            title: 'Kurangi Gangguan dan Gunakan Sesi Belajar Berjeda',
            explanation:
              'Lingkungan belajar yang lebih tenang dan durasi kerja yang jelas membantu mempertahankan perhatian tanpa cepat jenuh.',
            practicalSteps: [
              'Jauhkan ponsel dari jangkauan sementara atau aktifkan mode senyap selama satu blok belajar singkat.',
              'Tutup tab peramban atau aplikasi yang tidak berkaitan dengan materi yang sedang dikerjakan.',
              'Gunakan pola belajar singkat seperti 20–25 menit fokus lalu 5 menit jeda, dan sesuaikan durasinya dengan kenyamanan Anda.',
            ],
          },
          'focus-strategy-3': {
            title: 'Tinjau Kembali Tujuan Belajar Secara Wajar',
            explanation:
              'Saat motivasi menurun, mengaitkan kembali tugas dengan tujuan jangka pendek yang masuk akal dapat membantu menumbuhkan arah belajar.',
            practicalSteps: [
              'Ingat kembali manfaat terdekat dari menyelesaikan tugas ini, misalnya mengurangi beban akhir pekan atau memahami dasar mata kuliah.',
              'Ganti dorongan untuk langsung merasa termotivasi dengan langkah kecil yang bisa dilakukan lebih dulu.',
              'Bila kebuntuan berlangsung lama, coba ubah lokasi belajar atau diskusikan bagian yang sulit bersama teman.',
            ],
          },
        },
      },
    },
  },

  resources: {
    eyebrow: 'Literatur Ilmiah APA 7 & Informasi Bantuan',
    title: 'Rujukan Ilmiah & Layanan Bantuan',
    lead: 'Halaman ini menyajikan informasi layanan dan direktori bantuan di Indonesia serta direktori global, penjelasan Transparansi Metodologis antara materi edukasi dan refleksi mandiri, serta enam daftar pustaka ilmiah dalam format APA 7.',
    quickNavLabel: 'Lompat ke bagian halaman',
    quickNav: {
      support: 'Kotak Layanan Bantuan',
      transparency: 'Transparansi Metodologis',
      bibliography: 'Daftar Pustaka APA 7',
    },
    stateNotice: {
      completeBefore: 'Hasil refleksi Anda ({answered} dari {total} butir · zona ',
      completeAfter: ') tetap tersimpan di memori selama sesi ini.',
      partial:
        'Progres refleksi Anda ({answered} dari {total} butir terjawab) tetap tersimpan di memori selama sesi ini.',
      actionBefore: 'Tekan ',
      actionAfter: ' untuk melanjutkan tanpa kehilangan jawaban.',
    },
    verificationDateLabel: '10 Desember 2026',
    verificationStatus: {
      verified: 'Terverifikasi',
      partial: 'Tautan dapat diakses, rincian belum seluruhnya terverifikasi',
      unverified: 'Belum dapat diverifikasi',
      mismatch: 'Tidak sesuai',
    },
    support: {
      eyebrow: 'Dukungan Kesehatan Mental',
      heading: 'Kotak Layanan Bantuan',
      lead: 'Apabila tekanan akademik, kelelahan emosional, atau rasa kewalahan berlangsung lama, mengganggu aktivitas harian, atau terasa sulit ditangani sendiri, pertimbangkan untuk menghubungi layanan resmi atau tenaga profesional kesehatan mental. Tautan eksternal pada bagian ini akan dibuka pada tab baru.',
      categories: {
        indonesia: {
          label: 'Layanan dan Direktori Indonesia',
          subtitle:
            'Layanan resmi pemerintah, fasilitas kesehatan, serta panduan direktori pencarian layanan kesehatan jiwa di Indonesia.',
        },
        global: {
          label: 'Direktori Bantuan Global',
          subtitle: 'Direktori panduan dan pencarian layanan lintas wilayah.',
          cautionPrefix: 'Catatan Cakupan Direktori:',
          cautionText:
            'Direktori global bukan nomor darurat lokal dan tidak seluruh layanan di dalamnya tersedia di Indonesia. Periksa negara/wilayah layanan serta konfirmasi ketersediaan langsung kepada penyedia terkait.',
        },
      },
      cardLabels: {
        organization: 'Pengelola:',
        contact: 'Kontak:',
        officialLinks: 'Tautan resmi (membuka situs eksternal):',
        coverage: 'Cakupan & Batas Akses:',
        checkedOn: 'Diperiksa pada {date}:',
      },
      campusNote: {
        title: 'Catatan Umum: Unit Konseling Kampus',
        text: 'Mahasiswa juga dapat menghubungi unit layanan konseling atau pusat dukungan mahasiswa di perguruan tinggi masing-masing untuk mencari informasi bantuan yang sesuai.',
      },
      services: {
        healing119: {
          organization: 'Kementerian Kesehatan Republik Indonesia',
          description:
            'Gratis, tanpa registrasi, pertolongan pertama psikologis, dukungan krisis, dan rujukan; bukan terapi jangka panjang.',
          contactText: 'Telepon 119 ekstensi 8',
          linkLabels: ['Situs Resmi Healing119.id'],
          coverageNote:
            'Wilayah Indonesia. Ditujukan sebagai pertolongan pertama psikologis, dukungan krisis, dan rujukan; bukan pengganti terapi klinis jangka panjang.',
          verificationNote:
            'Situs resmi https://www.healing119.id dapat diakses (HTTP 200) dan menampilkan layanan 119 ext. 8 dari Kementerian Kesehatan; rincian gratis, tanpa registrasi, pertolongan pertama psikologis, rujukan, serta bukan terapi jangka panjang selaras dengan publikasi resmi Kementerian Kesehatan RI (kemkes.go.id).',
        },
        puskesmas: {
          description:
            'Pemeriksaan langsung oleh tenaga kesehatan terlatih/psikolog atau rujukan ke Rumah Sakit, termasuk psikolog klinis atau dokter spesialis jiwa sesuai ketersediaan layanan.',
          coverageNote:
            'Anjuran umum untuk mencari fasilitas kesehatan resmi di wilayah domisili pengguna. Ketersediaan layanan psikolog klinis atau poli kesehatan jiwa dapat berbeda antarwilayah.',
          verificationNote:
            'Mekanisme layanan kesehatan jiwa tingkat primer di Puskesmas serta rujukan berjenjang ke Rumah Sakit/psikolog klinis/psikiater sesuai publikasi resmi Kementerian Kesehatan RI (kemkes.go.id); tidak mencantumkan kontak puskesmas lokal tertentu.',
        },
        'into-the-light': {
          organization: 'Into The Light Indonesia',
          description:
            'Panduan edukasi dan direktori pencarian layanan konseling psikolog/psikiater.',
          linkLabels: [
            'Direktori Layanan Konseling Psikolog/Psikiater',
            'Portal Into The Light Indonesia',
          ],
          coverageNote:
            'Berfokus pada panduan dan direktori pencarian layanan di Indonesia (bukan penyedia konseling langsung atau nomor darurat). Pengguna perlu mengonfirmasi langsung ketersediaan dan status aktif kepada penyedia layanan terkait.',
          verificationNote:
            'Halaman direktori dan portal utama dapat diakses (HTTP 200) dengan judul "Panduan Mencari Layanan Profesional Kesehatan Jiwa | Into The Light Indonesia"; status masing-masing penyedia layanan di dalam direktori perlu dikonfirmasi secara terpisah.',
        },
        'find-a-helpline': {
          organization: 'Find A Helpline (kemitraan IASP)',
          description: 'Direktori internasional layanan dukungan dan bantuan krisis.',
          linkLabels: ['Portal Find A Helpline', 'Halaman Rujukan IASP'],
          coverageNote:
            'Direktori global lintas negara, bukan nomor darurat lokal. Tidak seluruh layanan di dalam direktori tersedia di Indonesia; pengguna perlu memilih negara atau wilayah layanan terlebih dahulu.',
          verificationNote:
            'Kedua halaman dapat diakses (HTTP 200) dan mengonfirmasi fungsi sebagai direktori internasional layanan bantuan krisis; ketersediaan layanan bergantung pada negara atau wilayah pengguna.',
        },
        'befrienders-worldwide': {
          organization: 'Befrienders Worldwide',
          description: 'Direktori global jaringan pusat dukungan emosional.',
          linkLabels: ['Portal Befrienders Worldwide'],
          coverageNote:
            'Direktori global lintas negara, bukan nomor darurat lokal. Tidak seluruh pusat dukungan tersedia di Indonesia; pengguna perlu memeriksa negara atau wilayah layanan melalui direktori.',
          verificationNote:
            'Situs resmi https://www.befrienders.org/ dapat diakses (HTTP 200 ke https://befrienders.org/) dan menampilkan direktori global jaringan pusat dukungan emosional; ketersediaan layanan bergantung pada negara atau wilayah pengguna.',
        },
      },
    },
    transparency: {
      badge: 'Pemisahan Etis & Ilmiah',
      heading: 'Transparansi Metodologis',
      educationBlock: {
        title: '1. Dasar Ilmiah Materi Edukasi (Fitur #3)',
        items: [
          'Konsep teori dan strategi coping pada kartu psikoedukasi didukung oleh enam referensi akademik terverifikasi.',
          'Sitasi inline APA 7 pada Fitur #3 menghubungkan penjelasan dan strategi secara langsung dengan sumber pada Daftar Pustaka di bawah.',
          'Daftar pustaka menyediakan rincian bibliografis lengkap beserta tautan DOI resmi bagi artikel jurnal yang memilikinya.',
          'Referensi ilmiah mendukung materi edukasi umum, bukan menjamin bahwa setiap strategi pasti berhasil atau cocok untuk semua mahasiswa.',
        ],
      },
      reflectionBlock: {
        title: '2. Sifat Refleksi Mandiri (Opsi 2 — Edukatif, Non-Diagnosis)',
        items: [
          'Sembilan butir refleksi pada Fitur #2 digunakan untuk membantu pengguna mengenali pengalaman stres dan kelelahan akademiknya secara terstruktur.',
          'Sistem skor total (0–27), sub-skor dimensi (0–9), dan tiga zona refleksi bersifat edukatif deskriptif.',
          'Instrumen ini bukan alat diagnosis psikologis dan bukan instrumen psikometri terstandar.',
          'Tidak ada klaim bahwa instrumen refleksi telah tervalidasi secara psikometrik atau memiliki norma populasi.',
          'Hasil refleksi tidak menggantikan pemeriksaan, asesmen klinis, maupun konsultasi dengan tenaga profesional.',
        ],
      },
      calloutPrefix: 'Penegasan Penting:',
      calloutText:
        'Keberadaan referensi ilmiah pada materi psikoedukasi tidak berarti sembilan butir refleksi telah tervalidasi secara psikometrik.',
    },
    bibliography: {
      eyebrow: '6 Referensi Akademik',
      heading: 'Daftar Pustaka (APA 7)',
      leadBeforeDoi:
        'Seluruh rujukan disusun menurut urutan alfabetis nama belakang penulis pertama berdasarkan gaya APA Edisi ke-7. Lima artikel jurnal telah diperiksa melalui resolusi DOI resmi (',
      leadAfterDoi:
        ') dan metadata Crossref pada {date}; satu buku cetak (Lazarus & Folkman, 1984) diverifikasi metadata bibliografisnya tanpa menambahkan DOI rekaan.',
      inlineCitationTag: 'Sitasi inline: {citation}',
      topicTag: 'Topik: {topic}',
      noDoiTag: 'DOI tidak tersedia pada data sumber',
      entries: {
        'albulescu-2022': {
          topicCategory:
            'Jeda singkat (micro-breaks), pemulihan kelelahan, kesejahteraan, dan performa',
          verificationNote:
            'DOI aktif (HTTP 302 ke dx.plos.org) dan metadata penulis, tahun, judul, jurnal, volume 17(8), serta nomor artikel e0272460 cocok dengan data Crossref & PLOS ONE.',
        },
        'bakker-2017': {
          topicCategory:
            'Teori Job Demands–Resources (tuntutan, sumber daya, penyangga tekanan)',
          verificationNote:
            'DOI aktif (HTTP 302 ke doi.apa.org) dan metadata penulis, tahun, judul, jurnal, volume 22(3), serta halaman 273–285 cocok dengan data Crossref & APA.',
        },
        'lazarus-1984': {
          topicCategory:
            'Penilaian kognitif (appraisal) stres serta coping berfokus masalah dan emosi',
          verificationNote:
            'Metadata bibliografis buku cetak (penulis, tahun 1984, judul, penerbit Springer Publishing Company) terkonfirmasi; DOI tidak tersedia dan tidak ditambahkan.',
        },
        'pascoe-2020': {
          topicCategory: 'Dampak stres akademik pada pelajar dan mahasiswa pendidikan tinggi',
          verificationNote:
            'DOI aktif (HTTP 302 ke tandfonline.com) dan metadata penulis, tahun edisi 2020 (daring awal 2019), judul, jurnal, volume 25(1), serta halaman 104–112 cocok dengan data Crossref & penerbit.',
        },
        'regehr-2013': {
          topicCategory:
            'Intervensi kognitif, perilaku, dan mindfulness untuk mengurangi stres mahasiswa',
          verificationNote:
            'DOI aktif (HTTP 302 ke linkinghub.elsevier.com) dan metadata penulis, tahun 2013, judul, jurnal, volume 148(1), serta halaman 1–11 cocok dengan data Crossref & PubMed/Elsevier.',
        },
        'schaufeli-2002': {
          topicCategory:
            'Burnout akademik dan keterlibatan belajar (engagement) pada mahasiswa',
          verificationNote:
            'DOI aktif (HTTP 302 ke journals.sagepub.com) dan metadata penulis, tahun 2002, judul & subjudul, jurnal, volume 33(5), serta halaman 464–481 cocok dengan data Crossref & SAGE.',
        },
      },
    },
  },
};
