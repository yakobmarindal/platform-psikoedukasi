/**
 * Sumber data terpusat untuk Fitur #4 — Rujukan Ilmiah APA 7 & Kotak Layanan Bantuan.
 *
 * Ketentuan data:
 * - Tepat 6 referensi akademik yang telah ditetapkan (diurutkan alfabetis APA 7).
 * - Tepat 5 entri layanan bantuan (3 Layanan dan Direktori Indonesia + 2 Direktori Bantuan Global).
 * - 1 catatan anjuran umum unit konseling kampus (terpisah, bukan entri keenam).
 * - Tidak ada DOI rekaan (buku Lazarus & Folkman 1984 memiliki doiUrl: null).
 * - Tidak ada kontak lokal fiktif untuk Puskesmas atau unit konseling kampus.
 */

export const VERIFICATION_DATE = '2026-12-10';
export const VERIFICATION_DATE_LABEL = '10 Desember 2026';

export const VERIFICATION_STATUS = Object.freeze({
  VERIFIED: 'Terverifikasi',
  ACCESSIBLE_PARTIAL: 'Tautan dapat diakses, rincian belum seluruhnya terverifikasi',
  UNVERIFIED: 'Belum dapat diverifikasi',
  MISMATCH: 'Tidak sesuai',
});

export const SUPPORT_CATEGORY = Object.freeze({
  INDONESIA: 'indonesia',
  GLOBAL: 'global',
});

export const SUPPORT_CATEGORY_LABELS = Object.freeze({
  [SUPPORT_CATEGORY.INDONESIA]: 'Layanan dan Direktori Indonesia',
  [SUPPORT_CATEGORY.GLOBAL]: 'Direktori Bantuan Global',
});

export const CAMPUS_COUNSELING_NOTE =
  'Mahasiswa juga dapat menghubungi unit layanan konseling atau pusat dukungan mahasiswa di perguruan tinggi masing-masing untuk mencari informasi bantuan yang sesuai.';

/**
 * Tepat 6 referensi akademik dalam urutan alfabetis APA 7 berdasarkan nama belakang penulis pertama:
 * 1. Albulescu et al. (2022)
 * 2. Bakker & Demerouti (2017)
 * 3. Lazarus & Folkman (1984)
 * 4. Pascoe et al. (2020)
 * 5. Regehr et al. (2013)
 * 6. Schaufeli et al. (2002)
 */
export const ACADEMIC_REFERENCES = Object.freeze([
  Object.freeze({
    id: 'albulescu-2022',
    type: 'journal-article',
    inlineCitation: '(Albulescu et al., 2022)',
    narrativeCitation: 'Albulescu et al. (2022)',
    authors:
      'Albulescu, P., Macsinga, I., Rusu, A., Sulea, C., Bodnaru, A., & Tulbure, B. T.',
    year: 2022,
    title:
      '"Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance',
    publication: 'PLOS ONE',
    volume: '17',
    issue: '8',
    pageRange: null,
    articleNumber: 'e0272460',
    doiUrl: 'https://doi.org/10.1371/journal.pone.0272460',
    apa7:
      'Albulescu, P., Macsinga, I., Rusu, A., Sulea, C., Bodnaru, A., & Tulbure, B. T. (2022). "Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance. PLOS ONE, 17(8), e0272460. https://doi.org/10.1371/journal.pone.0272460',
    topicCategory: 'Jeda singkat (micro-breaks), pemulihan kelelahan, kesejahteraan, dan performa',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'DOI aktif (HTTP 302 ke dx.plos.org) dan metadata penulis, tahun, judul, jurnal, volume 17(8), serta nomor artikel e0272460 cocok dengan data Crossref & PLOS ONE.',
  }),
  Object.freeze({
    id: 'bakker-2017',
    type: 'journal-article',
    inlineCitation: '(Bakker & Demerouti, 2017)',
    narrativeCitation: 'Bakker dan Demerouti (2017)',
    authors: 'Bakker, A. B., & Demerouti, E.',
    year: 2017,
    title: 'Job demands–resources theory: Taking stock and looking forward',
    publication: 'Journal of Occupational Health Psychology',
    volume: '22',
    issue: '3',
    pageRange: '273–285',
    articleNumber: null,
    doiUrl: 'https://doi.org/10.1037/ocp0000056',
    apa7:
      'Bakker, A. B., & Demerouti, E. (2017). Job demands–resources theory: Taking stock and looking forward. Journal of Occupational Health Psychology, 22(3), 273–285. https://doi.org/10.1037/ocp0000056',
    topicCategory: 'Teori Job Demands–Resources (tuntutan, sumber daya, penyangga tekanan)',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'DOI aktif (HTTP 302 ke doi.apa.org) dan metadata penulis, tahun, judul, jurnal, volume 22(3), serta halaman 273–285 cocok dengan data Crossref & APA.',
  }),
  Object.freeze({
    id: 'lazarus-1984',
    type: 'book',
    inlineCitation: '(Lazarus & Folkman, 1984)',
    narrativeCitation: 'Lazarus dan Folkman (1984)',
    authors: 'Lazarus, R. S., & Folkman, S.',
    year: 1984,
    title: 'Stress, appraisal, and coping',
    publication: 'Springer Publishing Company',
    volume: null,
    issue: null,
    pageRange: null,
    articleNumber: null,
    doiUrl: null,
    apa7:
      'Lazarus, R. S., & Folkman, S. (1984). Stress, appraisal, and coping. Springer Publishing Company.',
    topicCategory: 'Penilaian kognitif (appraisal) stres serta coping berfokus masalah dan emosi',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Metadata bibliografis buku cetak (penulis, tahun 1984, judul, penerbit Springer Publishing Company) terkonfirmasi; DOI tidak tersedia dan tidak ditambahkan.',
  }),
  Object.freeze({
    id: 'pascoe-2020',
    type: 'journal-article',
    inlineCitation: '(Pascoe et al., 2020)',
    narrativeCitation: 'Pascoe et al. (2020)',
    authors: 'Pascoe, M. C., Hetrick, S. E., & Parker, A. G.',
    year: 2020,
    title: 'The impact of stress on students in secondary school and higher education',
    publication: 'International Journal of Adolescence and Youth',
    volume: '25',
    issue: '1',
    pageRange: '104–112',
    articleNumber: null,
    doiUrl: 'https://doi.org/10.1080/02673843.2019.1596823',
    apa7:
      'Pascoe, M. C., Hetrick, S. E., & Parker, A. G. (2020). The impact of stress on students in secondary school and higher education. International Journal of Adolescence and Youth, 25(1), 104–112. https://doi.org/10.1080/02673843.2019.1596823',
    topicCategory: 'Dampak stres akademik pada pelajar dan mahasiswa pendidikan tinggi',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'DOI aktif (HTTP 302 ke tandfonline.com) dan metadata penulis, tahun edisi 2020 (daring awal 2019), judul, jurnal, volume 25(1), serta halaman 104–112 cocok dengan data Crossref & penerbit.',
  }),
  Object.freeze({
    id: 'regehr-2013',
    type: 'journal-article',
    inlineCitation: '(Regehr et al., 2013)',
    narrativeCitation: 'Regehr et al. (2013)',
    authors: 'Regehr, C., Glancy, D., & Pitts, A.',
    year: 2013,
    title: 'Interventions to reduce stress in university students: A review and meta-analysis',
    publication: 'Journal of Affective Disorders',
    volume: '148',
    issue: '1',
    pageRange: '1–11',
    articleNumber: null,
    doiUrl: 'https://doi.org/10.1016/j.jad.2012.11.026',
    apa7:
      'Regehr, C., Glancy, D., & Pitts, A. (2013). Interventions to reduce stress in university students: A review and meta-analysis. Journal of Affective Disorders, 148(1), 1–11. https://doi.org/10.1016/j.jad.2012.11.026',
    topicCategory: 'Intervensi kognitif, perilaku, dan mindfulness untuk mengurangi stres mahasiswa',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'DOI aktif (HTTP 302 ke linkinghub.elsevier.com) dan metadata penulis, tahun 2013, judul, jurnal, volume 148(1), serta halaman 1–11 cocok dengan data Crossref & PubMed/Elsevier.',
  }),
  Object.freeze({
    id: 'schaufeli-2002',
    type: 'journal-article',
    inlineCitation: '(Schaufeli et al., 2002)',
    narrativeCitation: 'Schaufeli et al. (2002)',
    authors:
      'Schaufeli, W. B., Martínez, I. M., Marques-Pinto, A., Salanova, M., & Bakker, A. B.',
    year: 2002,
    title: 'Burnout and engagement in university students: A cross-national study',
    publication: 'Journal of Cross-Cultural Psychology',
    volume: '33',
    issue: '5',
    pageRange: '464–481',
    articleNumber: null,
    doiUrl: 'https://doi.org/10.1177/0022022102033005003',
    apa7:
      'Schaufeli, W. B., Martínez, I. M., Marques-Pinto, A., Salanova, M., & Bakker, A. B. (2002). Burnout and engagement in university students: A cross-national study. Journal of Cross-Cultural Psychology, 33(5), 464–481. https://doi.org/10.1177/0022022102033005003',
    topicCategory: 'Burnout akademik dan keterlibatan belajar (engagement) pada mahasiswa',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'DOI aktif (HTTP 302 ke journals.sagepub.com) dan metadata penulis, tahun 2002, judul & subjudul, jurnal, volume 33(5), serta halaman 464–481 cocok dengan data Crossref & SAGE.',
  }),
]);

/**
 * Tepat 5 entri layanan bantuan (3 Layanan dan Direktori Indonesia + 2 Direktori Bantuan Global).
 * Catatan umum unit konseling kampus dipisahkan dalam CAMPUS_COUNSELING_NOTE.
 */
export const SUPPORT_SERVICES = Object.freeze([
  Object.freeze({
    id: 'healing119',
    name: 'Healing119.id',
    category: SUPPORT_CATEGORY.INDONESIA,
    categoryLabel: SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.INDONESIA],
    organization: 'Kementerian Kesehatan Republik Indonesia',
    description:
      'Gratis, tanpa registrasi, pertolongan pertama psikologis, dukungan krisis, dan rujukan; bukan terapi jangka panjang.',
    contactText: 'Telepon 119 ekstensi 8',
    urls: Object.freeze([
      Object.freeze({
        label: 'Situs Resmi Healing119.id',
        url: 'https://www.healing119.id',
      }),
    ]),
    coverageNote:
      'Wilayah Indonesia. Ditujukan sebagai pertolongan pertama psikologis, dukungan krisis, dan rujukan; bukan pengganti terapi klinis jangka panjang.',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Situs resmi https://www.healing119.id dapat diakses (HTTP 200) dan menampilkan layanan 119 ext. 8 dari Kementerian Kesehatan; rincian gratis, tanpa registrasi, pertolongan pertama psikologis, rujukan, serta bukan terapi jangka panjang selaras dengan publikasi resmi Kementerian Kesehatan RI (kemkes.go.id).',
  }),
  Object.freeze({
    id: 'puskesmas',
    name: 'Puskesmas & Fasilitas Kesehatan Terdekat',
    category: SUPPORT_CATEGORY.INDONESIA,
    categoryLabel: SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.INDONESIA],
    organization: null,
    description:
      'Pemeriksaan langsung oleh tenaga kesehatan terlatih/psikolog atau rujukan ke Rumah Sakit, termasuk psikolog klinis atau dokter spesialis jiwa sesuai ketersediaan layanan.',
    contactText: null,
    urls: Object.freeze([]),
    coverageNote:
      'Anjuran umum untuk mencari fasilitas kesehatan resmi di wilayah domisili pengguna. Ketersediaan layanan psikolog klinis atau poli kesehatan jiwa dapat berbeda antarwilayah.',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Mekanisme layanan kesehatan jiwa tingkat primer di Puskesmas serta rujukan berjenjang ke Rumah Sakit/psikolog klinis/psikiater sesuai publikasi resmi Kementerian Kesehatan RI (kemkes.go.id); tidak mencantumkan kontak puskesmas lokal tertentu.',
  }),
  Object.freeze({
    id: 'into-the-light',
    name: 'Into The Light Indonesia',
    category: SUPPORT_CATEGORY.INDONESIA,
    categoryLabel: SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.INDONESIA],
    organization: 'Into The Light Indonesia',
    description:
      'Panduan edukasi dan direktori pencarian layanan konseling psikolog/psikiater.',
    contactText: null,
    urls: Object.freeze([
      Object.freeze({
        label: 'Direktori Layanan Konseling Psikolog/Psikiater',
        url: 'https://www.intothelightid.org/tentang-bunuh-diri/layanan-konseling-psikolog-psikiater/',
      }),
      Object.freeze({
        label: 'Portal Into The Light Indonesia',
        url: 'https://www.intothelightid.org/',
      }),
    ]),
    coverageNote:
      'Berfokus pada panduan dan direktori pencarian layanan di Indonesia (bukan penyedia konseling langsung atau nomor darurat). Pengguna perlu mengonfirmasi langsung ketersediaan dan status aktif kepada penyedia layanan terkait.',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Halaman direktori dan portal utama dapat diakses (HTTP 200) dengan judul "Panduan Mencari Layanan Profesional Kesehatan Jiwa | Into The Light Indonesia"; status masing-masing penyedia layanan di dalam direktori perlu dikonfirmasi secara terpisah.',
  }),
  Object.freeze({
    id: 'find-a-helpline',
    name: 'Find A Helpline',
    category: SUPPORT_CATEGORY.GLOBAL,
    categoryLabel: 'Direktori Bantuan Global',
    organization: 'Find A Helpline (kemitraan IASP)',
    description: 'Direktori internasional layanan dukungan dan bantuan krisis.',
    contactText: null,
    urls: Object.freeze([
      Object.freeze({
        label: 'Portal Find A Helpline',
        url: 'https://findahelpline.com/',
      }),
      Object.freeze({
        label: 'Halaman Rujukan IASP',
        url: 'https://findahelpline.com/i/iasp',
      }),
    ]),
    coverageNote:
      'Direktori global lintas negara, bukan nomor darurat lokal. Tidak seluruh layanan di dalam direktori tersedia di Indonesia; pengguna perlu memilih negara atau wilayah layanan terlebih dahulu.',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Kedua halaman dapat diakses (HTTP 200) dan mengonfirmasi fungsi sebagai direktori internasional layanan bantuan krisis; ketersediaan layanan bergantung pada negara atau wilayah pengguna.',
  }),
  Object.freeze({
    id: 'befrienders-worldwide',
    name: 'Befrienders Worldwide',
    category: SUPPORT_CATEGORY.GLOBAL,
    categoryLabel: 'Direktori Bantuan Global',
    organization: 'Befrienders Worldwide',
    description: 'Direktori global jaringan pusat dukungan emosional.',
    contactText: null,
    urls: Object.freeze([
      Object.freeze({
        label: 'Portal Befrienders Worldwide',
        url: 'https://www.befrienders.org/',
      }),
    ]),
    coverageNote:
      'Direktori global lintas negara, bukan nomor darurat lokal. Tidak seluruh pusat dukungan tersedia di Indonesia; pengguna perlu memeriksa negara atau wilayah layanan melalui direktori.',
    verificationStatus: VERIFICATION_STATUS.VERIFIED,
    verificationDate: VERIFICATION_DATE,
    verificationNote:
      'Situs resmi https://www.befrienders.org/ dapat diakses (HTTP 200 ke https://befrienders.org/) dan menampilkan direktori global jaringan pusat dukungan emosional; ketersediaan layanan bergantung pada negara atau wilayah pengguna.',
  }),
]);

const REFERENCE_MAP = new Map(ACADEMIC_REFERENCES.map((ref) => [ref.id, ref]));
const REFERENCE_ORDER_MAP = new Map(ACADEMIC_REFERENCES.map((ref, index) => [ref.id, index]));

/**
 * Mengambil satu entri referensi akademik berdasarkan ID.
 *
 * @param {string} referenceId
 * @returns {object | null}
 */
export function getReferenceById(referenceId) {
  if (typeof referenceId !== 'string') {
    return null;
  }
  return REFERENCE_MAP.get(referenceId) || null;
}

/**
 * Menyelesaikan daftar referenceIds menjadi entri referensi unik dalam urutan alfabetis APA 7.
 *
 * @param {readonly string[]} referenceIds
 * @returns {object[]}
 */
export function resolveReferencesByIds(referenceIds) {
  if (!Array.isArray(referenceIds) || referenceIds.length === 0) {
    return [];
  }

  const seen = new Set();
  const resolved = [];

  for (const id of referenceIds) {
    if (seen.has(id)) {
      continue;
    }
    const ref = getReferenceById(id);
    if (ref) {
      seen.add(id);
      resolved.push(ref);
    }
  }

  return resolved.sort(
    (a, b) => (REFERENCE_ORDER_MAP.get(a.id) ?? 99) - (REFERENCE_ORDER_MAP.get(b.id) ?? 99),
  );
}

/**
 * Membentuk string sitasi inline APA 7 dari daftar referenceIds.
 * Teks selalu diturunkan dari properti inlineCitation pada references.js.
 *
 * @param {readonly string[]} referenceIds
 * @returns {string}
 */
export function formatInlineCitations(referenceIds) {
  const refs = resolveReferencesByIds(referenceIds);
  if (refs.length === 0) {
    return '';
  }
  if (refs.length === 1) {
    return refs[0].inlineCitation;
  }
  const innerParts = refs.map((ref) => ref.inlineCitation.replace(/^\(|\)$/g, ''));
  return `(${innerParts.join('; ')})`;
}

/**
 * Mengambil entri layanan bantuan berdasarkan kelompok ('indonesia' atau 'global').
 *
 * @param {'indonesia' | 'global'} category
 * @returns {object[]}
 */
export function getSupportServicesByCategory(category) {
  return SUPPORT_SERVICES.filter((service) => service.category === category);
}
