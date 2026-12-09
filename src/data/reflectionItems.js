/**
 * Sumber data utama Modul Refleksi Mandiri Edukatif (Fitur Inti #2).
 *
 * Catatan metodologis:
 * Seluruh pernyataan, skala jawaban, dan rentang zona pada file ini merupakan
 * skema refleksi edukatif non-diagnosis yang ditetapkan khusus untuk aplikasi ini.
 * Skema ini bukan instrumen psikometri terstandar, bukan norma populasi mahasiswa,
 * bukan cut-off klinis, dan bukan dasar penetapan diagnosis psikologis.
 */

export const REFLECTION_TIMEFRAME_INSTRUCTION =
  'Dalam dua minggu terakhir, seberapa sering Anda mengalami hal-hal berikut?';

export const REFLECTION_METHODOLOGY_NOTE =
  'Rentang skor dan label zona merupakan kategori refleksi edukatif yang ditetapkan untuk aplikasi ini, bukan cut-off klinis, bukan norma populasi, bukan hasil uji validitas/reliabilitas, dan bukan dasar penetapan diagnosis psikologis.';

export const MIN_TOTAL_SCORE = 0;
export const MAX_TOTAL_SCORE = 27;
export const MAX_DIMENSION_SCORE = 9;

export const ANSWER_OPTIONS = Object.freeze([
  Object.freeze({ value: 0, label: 'Tidak Pernah' }),
  Object.freeze({ value: 1, label: 'Sesekali' }),
  Object.freeze({ value: 2, label: 'Cukup Sering' }),
  Object.freeze({ value: 3, label: 'Hampir Setiap Hari' }),
]);

export const VALID_ANSWER_VALUES = Object.freeze(
  ANSWER_OPTIONS.map((option) => option.value),
);

export const REFLECTION_DIMENSIONS = Object.freeze([
  Object.freeze({
    id: 'academic',
    label: 'Beban Akademik',
    maxScore: MAX_DIMENSION_SCORE,
  }),
  Object.freeze({
    id: 'energy',
    label: 'Kelelahan Energi/Emosi',
    maxScore: MAX_DIMENSION_SCORE,
  }),
  Object.freeze({
    id: 'focus',
    label: 'Fokus & Motivasi Belajar',
    maxScore: MAX_DIMENSION_SCORE,
  }),
]);

export const REFLECTION_ITEMS = Object.freeze([
  // Dimensi 1 — Beban Akademik
  Object.freeze({
    id: 'academic-1',
    code: 'BA1',
    dimensionId: 'academic',
    statement: 'Saya merasa jumlah tugas dan tuntutan perkuliahan sulit saya kelola.',
  }),
  Object.freeze({
    id: 'academic-2',
    code: 'BA2',
    dimensionId: 'academic',
    statement: 'Saya merasa tertekan oleh tenggat waktu atau jadwal akademik.',
  }),
  Object.freeze({
    id: 'academic-3',
    code: 'BA3',
    dimensionId: 'academic',
    statement: 'Saya kesulitan membagi waktu antara kegiatan akademik dan kebutuhan pribadi.',
  }),

  // Dimensi 2 — Kelelahan Energi/Emosi
  Object.freeze({
    id: 'energy-1',
    code: 'KE1',
    dimensionId: 'energy',
    statement: 'Saya merasa kehabisan energi setelah menjalani kegiatan akademik.',
  }),
  Object.freeze({
    id: 'energy-2',
    code: 'KE2',
    dimensionId: 'energy',
    statement: 'Urusan perkuliahan membuat saya merasa terkuras secara emosional.',
  }),
  Object.freeze({
    id: 'energy-3',
    code: 'KE3',
    dimensionId: 'energy',
    statement:
      'Setelah menyelesaikan kegiatan akademik, saya membutuhkan waktu lebih lama untuk memulihkan energi.',
  }),

  // Dimensi 3 — Fokus & Motivasi Belajar
  Object.freeze({
    id: 'focus-1',
    code: 'FM1',
    dimensionId: 'focus',
    statement: 'Saya sulit mempertahankan konsentrasi ketika belajar atau mengerjakan tugas.',
  }),
  Object.freeze({
    id: 'focus-2',
    code: 'FM2',
    dimensionId: 'focus',
    statement: 'Dorongan saya untuk memulai atau menyelesaikan tugas akademik berkurang.',
  }),
  Object.freeze({
    id: 'focus-3',
    code: 'FM3',
    dimensionId: 'focus',
    statement: 'Saya menunda tugas akademik karena merasa kewalahan.',
  }),
]);

export const REFLECTION_ZONES = Object.freeze([
  Object.freeze({
    id: 'controlled',
    label: 'Beban Terkendali',
    minScore: 0,
    maxScore: 9,
    rangeLabel: '0–9',
    description:
      'Jawaban Anda selama dua minggu terakhir menggambarkan frekuensi pengalaman tekanan akademik yang relatif rendah dalam skema refleksi ini. Label ini bersifat deskriptif edukatif dan bukan pernyataan bebas stres maupun diagnosis.',
  }),
  Object.freeze({
    id: 'attention',
    label: 'Perlu Perhatian & Jeda',
    minScore: 10,
    maxScore: 18,
    rangeLabel: '10–18',
    description:
      'Jawaban Anda selama dua minggu terakhir menggambarkan pengalaman tekanan akademik, kelelahan, atau hambatan fokus yang muncul cukup terasa. Label ini bersifat reflektif edukatif sebagai pengingat untuk meninjau ritme belajar dan jeda, bukan diagnosis klinis.',
  }),
  Object.freeze({
    id: 'high-load',
    label: 'Beban Akademik Tinggi',
    minScore: 19,
    maxScore: 27,
    rangeLabel: '19–27',
    description:
      'Jawaban Anda selama dua minggu terakhir menggambarkan tingginya frekuensi pengalaman beban akademik, kelelahan energi/emosi, atau penurunan fokus dalam skema refleksi ini. Label ini bersifat edukatif non-diagnosis; jika tekanan terasa berat atau berkepanjangan, pertimbangkan berkonsultasi dengan tenaga profesional.',
  }),
]);
