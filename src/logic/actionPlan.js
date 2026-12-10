/**
 * Logika murni Penyusun Rencana Pemulihan 72 Jam (Action Plan Builder).
 *
 * Ketentuan:
 * - Seluruh strategi bersumber langsung dari kartu psikoedukasi Fitur #3 yang tampil
 *   pada rekomendasi aktif (ID kanonis tanpa duplikasi data).
 * - Batas pilihan: minimal 1 dan maksimal 3 strategi, tanpa duplikasi.
 * - Penyimpanan hanya di memori sesi (in-memory) tanpa browser storage.
 */

import { resolveReferencesByIds } from '../data/references.js';

export const ACTION_PLAN_MIN_STRATEGIES = 1;
export const ACTION_PLAN_MAX_STRATEGIES = 3;
export const ACTION_PLAN_HORIZON_HOURS = 72;

export const ACTION_PLAN_STATUS = Object.freeze({
  ADDED: 'ADDED',
  REMOVED: 'REMOVED',
  LIMIT_REACHED: 'LIMIT_REACHED',
  DUPLICATE: 'DUPLICATE',
  INVALID_STRATEGY: 'INVALID_STRATEGY',
  NOT_SELECTED: 'NOT_SELECTED',
});

/**
 * Mengumpulkan daftar strategi kanonis yang tersedia pada rekomendasi Fitur #3 aktif:
 * kartu zona utama diikuti paket strategi dimensi yang disorot.
 *
 * @param {object | null | undefined} recommendation
 * @returns {Array<{
 *   id: string,
 *   title: string,
 *   explanation: string,
 *   practicalSteps: string[],
 *   referenceIds: string[],
 *   sourceType: 'zone' | 'dimension',
 *   sourceId: string
 * }>}
 */
export function getAvailableStrategiesFromRecommendation(recommendation) {
  if (
    !recommendation ||
    recommendation.isAvailable !== true ||
    !recommendation.primaryZoneCard ||
    !Array.isArray(recommendation.primaryZoneCard.strategies)
  ) {
    return [];
  }

  const seenIds = new Set();
  const collected = [];

  for (const strategy of recommendation.primaryZoneCard.strategies) {
    if (!strategy || typeof strategy.id !== 'string' || seenIds.has(strategy.id)) {
      continue;
    }
    seenIds.add(strategy.id);
    collected.push({
      id: strategy.id,
      title: strategy.title,
      explanation: strategy.explanation,
      practicalSteps: Array.isArray(strategy.practicalSteps) ? [...strategy.practicalSteps] : [],
      referenceIds: Array.isArray(strategy.referenceIds) ? [...strategy.referenceIds] : [],
      sourceType: 'zone',
      sourceId: recommendation.primaryZoneCard.zoneId,
    });
  }

  const dimensionTips = Array.isArray(recommendation.dimensionTips)
    ? recommendation.dimensionTips
    : [];

  for (const pkg of dimensionTips) {
    if (!pkg || !Array.isArray(pkg.strategies)) {
      continue;
    }
    for (const strategy of pkg.strategies) {
      if (!strategy || typeof strategy.id !== 'string' || seenIds.has(strategy.id)) {
        continue;
      }
      seenIds.add(strategy.id);
      collected.push({
        id: strategy.id,
        title: strategy.title,
        explanation: strategy.explanation,
        practicalSteps: Array.isArray(strategy.practicalSteps) ? [...strategy.practicalSteps] : [],
        referenceIds: Array.isArray(strategy.referenceIds) ? [...strategy.referenceIds] : [],
        sourceType: 'dimension',
        sourceId: pkg.dimensionId,
      });
    }
  }

  return collected;
}

export function createInitialActionPlanState() {
  return {
    selectedIds: [],
    feedbackCode: null,
  };
}

export function resetActionPlanState() {
  return createInitialActionPlanState();
}

/**
 * Menambahkan ID strategi ke rencana 72 jam dengan validasi kanonis, anti-duplikasi,
 * dan batas maksimal 3 strategi.
 *
 * @param {readonly string[]} selectedIds
 * @param {string} strategyId
 * @param {readonly { id: string }[]} availableStrategies
 * @returns {{ selectedIds: string[], status: string, changed: boolean }}
 */
export function addStrategyToActionPlan(selectedIds, strategyId, availableStrategies) {
  const current = Array.isArray(selectedIds) ? [...selectedIds] : [];
  const availableList = Array.isArray(availableStrategies) ? availableStrategies : [];
  const availableIdSet = new Set(availableList.map((entry) => entry.id));

  if (typeof strategyId !== 'string' || !availableIdSet.has(strategyId)) {
    return {
      selectedIds: current,
      status: ACTION_PLAN_STATUS.INVALID_STRATEGY,
      changed: false,
    };
  }

  if (current.includes(strategyId)) {
    return {
      selectedIds: current,
      status: ACTION_PLAN_STATUS.DUPLICATE,
      changed: false,
    };
  }

  if (current.length >= ACTION_PLAN_MAX_STRATEGIES) {
    return {
      selectedIds: current,
      status: ACTION_PLAN_STATUS.LIMIT_REACHED,
      changed: false,
    };
  }

  return {
    selectedIds: [...current, strategyId],
    status: ACTION_PLAN_STATUS.ADDED,
    changed: true,
  };
}

/**
 * Menghapus ID strategi dari rencana 72 jam sambil menjaga urutan pilihan tersisa.
 *
 * @param {readonly string[]} selectedIds
 * @param {string} strategyId
 * @returns {{ selectedIds: string[], status: string, changed: boolean }}
 */
export function removeStrategyFromActionPlan(selectedIds, strategyId) {
  const current = Array.isArray(selectedIds) ? [...selectedIds] : [];
  if (typeof strategyId !== 'string' || !current.includes(strategyId)) {
    return {
      selectedIds: current,
      status: ACTION_PLAN_STATUS.NOT_SELECTED,
      changed: false,
    };
  }

  return {
    selectedIds: current.filter((id) => id !== strategyId),
    status: ACTION_PLAN_STATUS.REMOVED,
    changed: true,
  };
}

/**
 * Mengaktifkan atau membatalkan pilihan strategi.
 *
 * @param {readonly string[]} selectedIds
 * @param {string} strategyId
 * @param {readonly { id: string }[]} availableStrategies
 * @returns {{ selectedIds: string[], status: string, changed: boolean }}
 */
export function toggleStrategyInActionPlan(selectedIds, strategyId, availableStrategies) {
  const current = Array.isArray(selectedIds) ? selectedIds : [];
  if (current.includes(strategyId)) {
    return removeStrategyFromActionPlan(current, strategyId);
  }
  return addStrategyToActionPlan(current, strategyId, availableStrategies);
}

/**
 * Menyusun ringkasan data rencana 72 jam berdasarkan pilihan aktif dan data kanonis.
 *
 * @param {{ selectedIds?: readonly string[], recommendation?: object | null }} [options]
 */
export function buildActionPlanSummary({ selectedIds = [], recommendation = null } = {}) {
  const availableStrategies = getAvailableStrategiesFromRecommendation(recommendation);
  const strategyById = new Map(availableStrategies.map((entry) => [entry.id, entry]));

  const sanitizedSelectedIds = [];
  const seen = new Set();
  for (const id of Array.isArray(selectedIds) ? selectedIds : []) {
    if (
      typeof id === 'string' &&
      !seen.has(id) &&
      strategyById.has(id) &&
      sanitizedSelectedIds.length < ACTION_PLAN_MAX_STRATEGIES
    ) {
      seen.add(id);
      sanitizedSelectedIds.push(id);
    }
  }

  const selectedStrategies = sanitizedSelectedIds.map((id) => strategyById.get(id));
  const count = selectedStrategies.length;

  return {
    availableStrategies,
    selectedIds: sanitizedSelectedIds,
    selectedStrategies,
    count,
    min: ACTION_PLAN_MIN_STRATEGIES,
    max: ACTION_PLAN_MAX_STRATEGIES,
    isReady: count >= ACTION_PLAN_MIN_STRATEGIES && count <= ACTION_PLAN_MAX_STRATEGIES,
    isFull: count >= ACTION_PLAN_MAX_STRATEGIES,
    horizonHours: ACTION_PLAN_HORIZON_HOURS,
  };
}

/**
 * Mengumpulkan referensi APA 7 kanonis yang benar-benar relevan dengan materi yang dicetak
 * (kartu zona utama + strategi yang dipilih pada rencana 72 jam), diurutkan alfabetis APA 7.
 *
 * @param {{ recommendation?: object | null, selectedStrategies?: Array<{ referenceIds?: string[] }> }} [options]
 * @returns {object[]}
 */
export function collectRelevantPrintReferences({
  recommendation = null,
  selectedStrategies = [],
} = {}) {
  const collectedIds = [];

  if (
    recommendation &&
    recommendation.isAvailable &&
    recommendation.primaryZoneCard &&
    Array.isArray(recommendation.primaryZoneCard.referenceIds)
  ) {
    collectedIds.push(...recommendation.primaryZoneCard.referenceIds);
  }

  if (Array.isArray(selectedStrategies)) {
    for (const strategy of selectedStrategies) {
      if (strategy && Array.isArray(strategy.referenceIds)) {
        collectedIds.push(...strategy.referenceIds);
      }
    }
  }

  return resolveReferencesByIds(collectedIds);
}
