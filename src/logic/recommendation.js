import {
  MAX_TOTAL_SCORE,
  MIN_TOTAL_SCORE,
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
} from '../data/reflectionItems.js';
import {
  ALL_ZERO_DIMENSIONS_MESSAGE,
  PSYCHOEDUCATION_DIMENSION_PACKAGES,
  PSYCHOEDUCATION_ZONE_CARDS,
} from '../data/psychoeducationCards.js';
import { getReflectionZone } from './scoring.js';

const EXPECTED_TOTAL_ITEMS = REFLECTION_ITEMS.length;
const KNOWN_ZONE_IDS = new Set(REFLECTION_ZONES.map((zone) => zone.id));
const REQUIRED_DIMENSION_IDS = Object.freeze(REFLECTION_DIMENSIONS.map((dim) => dim.id));
const REQUIRED_DIMENSION_ID_SET = new Set(REQUIRED_DIMENSION_IDS);

export const RECOMMENDATION_STATUS = Object.freeze({
  READY_SINGLE_DOMINANT: 'READY_SINGLE_DOMINANT',
  READY_TIED_DIMENSIONS: 'READY_TIED_DIMENSIONS',
  READY_ALL_ZERO: 'READY_ALL_ZERO',
  INVALID_INPUT: 'INVALID_INPUT',
  INCOMPLETE_SCORING: 'INCOMPLETE_SCORING',
  INVALID_SCORING_STATE: 'INVALID_SCORING_STATE',
  INVALID_TOTAL_SCORE: 'INVALID_TOTAL_SCORE',
  INVALID_DIMENSION_SCORES: 'INVALID_DIMENSION_SCORES',
  INCOMPLETE_DIMENSIONS: 'INCOMPLETE_DIMENSIONS',
  INVALID_DIMENSION_SCORE_RANGE: 'INVALID_DIMENSION_SCORE_RANGE',
  SCORE_SUM_MISMATCH: 'SCORE_SUM_MISMATCH',
  INVALID_ZONE: 'INVALID_ZONE',
  UNKNOWN_ZONE: 'UNKNOWN_ZONE',
  ZONE_SCORE_MISMATCH: 'ZONE_SCORE_MISMATCH',
  MISSING_ZONE_CARD: 'MISSING_ZONE_CARD',
  MISSING_DIMENSION_PACKAGE: 'MISSING_DIMENSION_PACKAGE',
});

export const TIE_STATUS = Object.freeze({
  NONE: 'none',
  SINGLE: 'single',
  TWO_WAY_TIE: 'two-way-tie',
  THREE_WAY_TIE: 'three-way-tie',
  ALL_ZERO: 'all-zero',
});

/**
 * Memeriksa apakah nilai merupakan objek biasa (plain object).
 *
 * @param {unknown} value
 * @returns {boolean}
 */
function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.prototype.toString.call(value) === '[object Object]'
  );
}

function cloneStrategy(strategy) {
  return {
    ...strategy,
    practicalSteps: [...strategy.practicalSteps],
  };
}

function cloneZoneCard(card) {
  return {
    ...card,
    strategies: card.strategies.map(cloneStrategy),
  };
}

function cloneDimensionPackage(pkg) {
  return {
    ...pkg,
    strategies: pkg.strategies.map(cloneStrategy),
  };
}

function buildUnavailableResult(reasonCode, message) {
  return {
    isAvailable: false,
    status: reasonCode,
    reasonCode,
    primaryZone: null,
    primaryZoneCard: null,
    dominantDimensions: [],
    dominantScore: null,
    dimensionTips: [],
    tieStatus: TIE_STATUS.NONE,
    message,
  };
}

/**
 * Mengambil salinan kartu zona berdasarkan ID zona.
 *
 * @param {string} zoneId
 * @returns {object | null}
 */
export function getZoneCardById(zoneId) {
  if (typeof zoneId !== 'string' || !KNOWN_ZONE_IDS.has(zoneId)) {
    return null;
  }

  const matched = PSYCHOEDUCATION_ZONE_CARDS.find((card) => card.zoneId === zoneId);
  return matched ? cloneZoneCard(matched) : null;
}

/**
 * Mengambil daftar kartu zona lain selain zona utama pengguna (untuk bahan bacaan).
 * Urutan mengikuti urutan zona kanonis (controlled -> attention -> high-load).
 *
 * @param {string} primaryZoneId
 * @returns {object[]}
 */
export function getOtherZoneCards(primaryZoneId) {
  if (typeof primaryZoneId !== 'string' || !KNOWN_ZONE_IDS.has(primaryZoneId)) {
    return [];
  }

  return PSYCHOEDUCATION_ZONE_CARDS.filter((card) => card.zoneId !== primaryZoneId).map(
    cloneZoneCard,
  );
}

/**
 * Menghasilkan rekomendasi kartu psikoedukasi dan paket strategi dimensi secara murni
 * (pure function) dan deterministik berdasarkan hasil calculateReflectionScore().
 *
 * Fungsi ini tidak menghitung ulang jawaban mentah, tidak mengubah objek masukan,
 * tidak mengakses DOM, dan tidak menyimpan data ke storage.
 *
 * @param {object} scoringResult Keluaran dari calculateReflectionScore().
 * @param {{ zoneCards?: readonly object[], dimensionPackages?: readonly object[] }} [catalog]
 * @returns {{
 *   isAvailable: boolean,
 *   status: string,
 *   reasonCode: string,
 *   primaryZone: object | null,
 *   primaryZoneCard: object | null,
 *   dominantDimensions: Array<{ id: string, label: string, score: number, maxScore: number }>,
 *   dominantScore: number | null,
 *   dimensionTips: object[],
 *   tieStatus: string,
 *   message: string
 * }}
 */
export function getPsychoeducationRecommendation(scoringResult, catalog = {}) {
  const zoneCardsSource = Array.isArray(catalog.zoneCards)
    ? catalog.zoneCards
    : PSYCHOEDUCATION_ZONE_CARDS;
  const dimensionPackagesSource = Array.isArray(catalog.dimensionPackages)
    ? catalog.dimensionPackages
    : PSYCHOEDUCATION_DIMENSION_PACKAGES;

  if (!isPlainObject(scoringResult)) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INVALID_INPUT,
      'Hasil refleksi tidak sesuai format sehingga rekomendasi psikoedukasi belum dapat ditampilkan.',
    );
  }

  if (scoringResult.isComplete !== true) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INCOMPLETE_SCORING,
      'Rekomendasi psikoedukasi hanya dapat ditampilkan setelah seluruh pernyataan refleksi terjawab dengan lengkap dan valid.',
    );
  }

  // Validasi konsistensi properti tambahan dari kontrak scoring.js jika tersedia
  if (Object.prototype.hasOwnProperty.call(scoringResult, 'missingItemIds')) {
    if (!Array.isArray(scoringResult.missingItemIds)) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
        'Status kelengkapan jawaban tidak valid sehingga rekomendasi tidak dapat ditampilkan.',
      );
    }
    if (scoringResult.missingItemIds.length > 0) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INCOMPLETE_SCORING,
        'Masih terdapat pernyataan yang belum terjawab sehingga rekomendasi belum tersedia.',
      );
    }
  }

  if (Object.prototype.hasOwnProperty.call(scoringResult, 'invalidItemIds')) {
    if (
      !Array.isArray(scoringResult.invalidItemIds) ||
      scoringResult.invalidItemIds.length > 0
    ) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
        'Terdapat jawaban yang tidak valid sehingga rekomendasi belum dapat ditampilkan.',
      );
    }
  }

  if (Object.prototype.hasOwnProperty.call(scoringResult, 'unexpectedItemIds')) {
    if (
      !Array.isArray(scoringResult.unexpectedItemIds) ||
      scoringResult.unexpectedItemIds.length > 0
    ) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
        'Terdapat identitas pernyataan yang tidak dikenal sehingga rekomendasi tidak dapat ditampilkan.',
      );
    }
  }

  if (
    Object.prototype.hasOwnProperty.call(scoringResult, 'totalItems') &&
    scoringResult.totalItems !== EXPECTED_TOTAL_ITEMS
  ) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
      'Jumlah total pernyataan refleksi tidak sesuai ketentuan sehingga rekomendasi tidak dapat ditampilkan.',
    );
  }

  if (
    Object.prototype.hasOwnProperty.call(scoringResult, 'answeredCount') &&
    scoringResult.answeredCount !== EXPECTED_TOTAL_ITEMS
  ) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INCOMPLETE_SCORING,
      'Jumlah pernyataan terjawab belum lengkap sehingga rekomendasi belum dapat ditampilkan.',
    );
  }

  const { totalScore, dimensionScores, zone } = scoringResult;

  if (
    typeof totalScore !== 'number' ||
    !Number.isInteger(totalScore) ||
    totalScore < MIN_TOTAL_SCORE ||
    totalScore > MAX_TOTAL_SCORE
  ) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INVALID_TOTAL_SCORE,
      'Skor total berada di luar rentang 0–27 atau bukan bilangan bulat valid sehingga rekomendasi tidak tersedia.',
    );
  }

  if (!isPlainObject(dimensionScores)) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORES,
      'Data sub-skor dimensi tidak tersedia dalam format yang benar sehingga rekomendasi tidak dapat ditampilkan.',
    );
  }

  const providedDimensionKeys = Object.keys(dimensionScores);
  for (const key of providedDimensionKeys) {
    if (!REQUIRED_DIMENSION_ID_SET.has(key)) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORES,
        'Terdapat dimensi yang tidak dikenal pada hasil skor sehingga rekomendasi tidak dapat ditampilkan.',
      );
    }
  }

  // Evaluasi dimensi selalu mengikuti urutan kanonis REFLECTION_DIMENSIONS (independen dari urutan properti objek)
  const canonicalDimensionEntries = [];
  let subScoreSum = 0;

  for (const dimension of REFLECTION_DIMENSIONS) {
    if (!Object.prototype.hasOwnProperty.call(dimensionScores, dimension.id)) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INCOMPLETE_DIMENSIONS,
        'Data sub-skor ketiga dimensi refleksi belum lengkap sehingga rekomendasi tidak dapat ditampilkan.',
      );
    }

    const subScore = dimensionScores[dimension.id];
    if (
      typeof subScore !== 'number' ||
      !Number.isInteger(subScore) ||
      subScore < 0 ||
      subScore > dimension.maxScore
    ) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORE_RANGE,
        'Terdapat sub-skor dimensi di luar rentang 0–9 atau tidak valid sehingga rekomendasi tidak tersedia.',
      );
    }

    subScoreSum += subScore;
    canonicalDimensionEntries.push({
      id: dimension.id,
      label: dimension.label,
      score: subScore,
      maxScore: dimension.maxScore,
    });
  }

  if (subScoreSum !== totalScore) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.SCORE_SUM_MISMATCH,
      'Skor total tidak sesuai dengan jumlah ketiga sub-skor dimensi sehingga rekomendasi tidak dapat ditampilkan.',
    );
  }

  if (!isPlainObject(zone) || typeof zone.id !== 'string' || zone.id.trim() === '') {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.INVALID_ZONE,
      'Informasi zona refleksi tidak valid sehingga rekomendasi tidak dapat ditampilkan.',
    );
  }

  if (!KNOWN_ZONE_IDS.has(zone.id)) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.UNKNOWN_ZONE,
      'Zona refleksi tidak dikenal sehingga kartu psikoedukasi tidak dapat ditentukan.',
    );
  }

  const expectedZone = getReflectionZone(totalScore);
  if (
    !expectedZone ||
    zone.id !== expectedZone.id ||
    (zone.label !== undefined && zone.label !== expectedZone.label) ||
    (zone.minScore !== undefined && zone.minScore !== expectedZone.minScore) ||
    (zone.maxScore !== undefined && zone.maxScore !== expectedZone.maxScore)
  ) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.ZONE_SCORE_MISMATCH,
      'Zona refleksi tidak selaras dengan skor total sehingga rekomendasi tidak dapat ditampilkan.',
    );
  }

  const matchedZoneCard = zoneCardsSource.find((card) => card.zoneId === expectedZone.id);
  if (!matchedZoneCard) {
    return buildUnavailableResult(
      RECOMMENDATION_STATUS.MISSING_ZONE_CARD,
      'Materi kartu psikoedukasi untuk zona refleksi ini belum tersedia.',
    );
  }

  const primaryZone = {
    id: expectedZone.id,
    label: expectedZone.label,
    minScore: expectedZone.minScore,
    maxScore: expectedZone.maxScore,
    rangeLabel: expectedZone.rangeLabel,
  };
  const primaryZoneCard = cloneZoneCard(matchedZoneCard);

  const highestScore = Math.max(...canonicalDimensionEntries.map((entry) => entry.score));

  // Kondisi 3: Seluruh sub-skor bernilai 0 -> kartu zona utama tetap tampil tanpa dimensi dominan
  if (highestScore === 0) {
    return {
      isAvailable: true,
      status: RECOMMENDATION_STATUS.READY_ALL_ZERO,
      reasonCode: RECOMMENDATION_STATUS.READY_ALL_ZERO,
      primaryZone,
      primaryZoneCard,
      dominantDimensions: [],
      dominantScore: 0,
      dimensionTips: [],
      tieStatus: TIE_STATUS.ALL_ZERO,
      message: ALL_ZERO_DIMENSIONS_MESSAGE,
    };
  }

  const dominantDimensions = canonicalDimensionEntries.filter(
    (entry) => entry.score === highestScore,
  );

  const dimensionTips = [];
  for (const dimension of dominantDimensions) {
    const matchedPackage = dimensionPackagesSource.find(
      (pkg) => pkg.dimensionId === dimension.id,
    );
    if (!matchedPackage) {
      return buildUnavailableResult(
        RECOMMENDATION_STATUS.MISSING_DIMENSION_PACKAGE,
        'Paket strategi untuk salah satu dimensi refleksi tidak ditemukan pada sumber data.',
      );
    }
    dimensionTips.push(cloneDimensionPackage(matchedPackage));
  }

  // Kondisi 1: Satu dimensi tertinggi
  if (dominantDimensions.length === 1) {
    const topDim = dominantDimensions[0];
    return {
      isAvailable: true,
      status: RECOMMENDATION_STATUS.READY_SINGLE_DOMINANT,
      reasonCode: RECOMMENDATION_STATUS.READY_SINGLE_DOMINANT,
      primaryZone,
      primaryZoneCard,
      dominantDimensions,
      dominantScore: highestScore,
      dimensionTips,
      tieStatus: TIE_STATUS.SINGLE,
      message: `Dimensi ${topDim.label} memperoleh sub-skor tertinggi (${highestScore} dari ${topDim.maxScore}) pada refleksi ini. Anda dapat meninjau paket strategi di bawah sebagai ide pengelolaan diri awal.`,
    };
  }

  // Kondisi 2: Dua dimensi atau lebih memiliki skor tertinggi yang sama
  if (dominantDimensions.length === 2) {
    const [firstDim, secondDim] = dominantDimensions;
    return {
      isAvailable: true,
      status: RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS,
      reasonCode: RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS,
      primaryZone,
      primaryZoneCard,
      dominantDimensions,
      dominantScore: highestScore,
      dimensionTips,
      tieStatus: TIE_STATUS.TWO_WAY_TIE,
      message: `Terdapat dua dimensi dengan sub-skor tertinggi yang sama (${highestScore} dari 9), yaitu ${firstDim.label} dan ${secondDim.label}. Kedua paket strategi ditampilkan setara sesuai urutan refleksi.`,
    };
  }

  return {
    isAvailable: true,
    status: RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS,
    reasonCode: RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS,
    primaryZone,
    primaryZoneCard,
    dominantDimensions,
    dominantScore: highestScore,
    dimensionTips,
    tieStatus: TIE_STATUS.THREE_WAY_TIE,
    message: `Ketiga dimensi memperoleh sub-skor tertinggi yang sama (${highestScore} dari 9). Tidak ada satu dimensi yang dipilih secara sepihak; seluruh paket strategi ditampilkan setara sesuai urutan refleksi.`,
  };
}
