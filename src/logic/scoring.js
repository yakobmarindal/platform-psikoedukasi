import {
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
  VALID_ANSWER_VALUES,
} from '../data/reflectionItems.js';

const TOTAL_ITEMS = REFLECTION_ITEMS.length;
const REQUIRED_ITEM_IDS = Object.freeze(REFLECTION_ITEMS.map((item) => item.id));
const REQUIRED_ITEM_ID_SET = new Set(REQUIRED_ITEM_IDS);

/**
 * Memeriksa apakah nilai masukan adalah objek biasa (plain object).
 * Menolak null, array, primitif, Date, Map, Set, dll.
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

/**
 * Memeriksa apakah nilai jawaban merupakan bilangan bulat valid (0, 1, 2, atau 3).
 * String, pecahan, bilangan negatif, atau nilai di atas 3 ditolak.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
export function isValidAnswerValue(value) {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    VALID_ANSWER_VALUES.includes(value)
  );
}

/**
 * Menentukan zona refleksi edukatif berdasarkan skor total (0–27).
 * Zona hanya menjadi penanda deskriptif edukatif non-klinis.
 *
 * @param {number} totalScore
 * @returns {object | null}
 */
export function getReflectionZone(totalScore) {
  if (typeof totalScore !== 'number' || !Number.isInteger(totalScore)) {
    return null;
  }

  const matchedZone = REFLECTION_ZONES.find(
    (zone) => totalScore >= zone.minScore && totalScore <= zone.maxScore,
  );

  return matchedZone ? { ...matchedZone } : null;
}

/**
 * Menghitung skor refleksi mandiri secara murni (pure function) dan deterministik.
 * Tidak mengubah objek masukan, tidak bergantung pada DOM, dan tidak menyimpan data.
 *
 * @param {Record<string, number>} answers Objek pasangan ID butir -> nilai 0..3.
 * @returns {{
 *   isComplete: boolean,
 *   answeredCount: number,
 *   totalItems: number,
 *   missingItemIds: string[],
 *   invalidItemIds: string[],
 *   unexpectedItemIds: string[],
 *   totalScore: number | null,
 *   dimensionScores: Record<string, number> | null,
 *   zone: object | null
 * }}
 */
export function calculateReflectionScore(answers) {
  if (!isPlainObject(answers)) {
    return {
      isComplete: false,
      answeredCount: 0,
      totalItems: TOTAL_ITEMS,
      missingItemIds: [...REQUIRED_ITEM_IDS],
      invalidItemIds: [],
      unexpectedItemIds: [],
      totalScore: null,
      dimensionScores: null,
      zone: null,
    };
  }

  const unexpectedItemIds = Object.keys(answers).filter(
    (key) => !REQUIRED_ITEM_ID_SET.has(key),
  );

  const missingItemIds = [];
  const invalidItemIds = [];
  let answeredCount = 0;

  for (const item of REFLECTION_ITEMS) {
    const hasAnswerKey = Object.prototype.hasOwnProperty.call(answers, item.id);
    const rawValue = hasAnswerKey ? answers[item.id] : undefined;

    if (!hasAnswerKey || rawValue === undefined || rawValue === null) {
      missingItemIds.push(item.id);
      continue;
    }

    if (!isValidAnswerValue(rawValue)) {
      invalidItemIds.push(item.id);
      continue;
    }

    answeredCount += 1;
  }

  const isComplete =
    missingItemIds.length === 0 &&
    invalidItemIds.length === 0 &&
    unexpectedItemIds.length === 0 &&
    answeredCount === TOTAL_ITEMS;

  if (!isComplete) {
    return {
      isComplete: false,
      answeredCount,
      totalItems: TOTAL_ITEMS,
      missingItemIds,
      invalidItemIds,
      unexpectedItemIds,
      totalScore: null,
      dimensionScores: null,
      zone: null,
    };
  }

  const dimensionScores = {};
  for (const dimension of REFLECTION_DIMENSIONS) {
    dimensionScores[dimension.id] = 0;
  }

  let totalScore = 0;
  for (const item of REFLECTION_ITEMS) {
    const score = answers[item.id];
    totalScore += score;
    dimensionScores[item.dimensionId] += score;
  }

  const zone = getReflectionZone(totalScore);

  return {
    isComplete: true,
    answeredCount,
    totalItems: TOTAL_ITEMS,
    missingItemIds: [],
    invalidItemIds: [],
    unexpectedItemIds: [],
    totalScore,
    dimensionScores,
    zone,
  };
}
