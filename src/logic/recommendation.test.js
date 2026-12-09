import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
} from '../data/reflectionItems.js';
import {
  ALL_ZERO_DIMENSIONS_MESSAGE,
  FEATURE_FOUR_UPCOMING_NOTE,
  PSYCHOEDUCATION_DIMENSION_PACKAGES,
  PSYCHOEDUCATION_ZONE_CARDS,
} from '../data/psychoeducationCards.js';
import { calculateReflectionScore } from './scoring.js';
import {
  getOtherZoneCards,
  getPsychoeducationRecommendation,
  getZoneCardById,
  RECOMMENDATION_STATUS,
  TIE_STATUS,
} from './recommendation.js';

const CANONICAL_ITEM_IDS = REFLECTION_ITEMS.map((item) => item.id);

function buildAnswersFromArray(values) {
  const answers = {};
  CANONICAL_ITEM_IDS.forEach((id, index) => {
    answers[id] = values[index];
  });
  return answers;
}

function buildScoringFromDimensionSubScores(academic, energy, focus) {
  const splitScore = (score) => {
    const values = [0, 0, 0];
    let remaining = score;
    for (let i = 0; i < 3; i += 1) {
      const part = Math.min(3, remaining);
      values[i] = part;
      remaining -= part;
    }
    return values;
  };

  const answers = buildAnswersFromArray([
    ...splitScore(academic),
    ...splitScore(energy),
    ...splitScore(focus),
  ]);

  return calculateReflectionScore(answers);
}

describe('Integritas sumber data psychoeducationCards.js', () => {
  it('memuat tepat 3 kartu zona dan 3 paket dimensi dengan masing-masing 3 strategi dan ID unik', () => {
    assert.equal(PSYCHOEDUCATION_ZONE_CARDS.length, 3);
    assert.equal(PSYCHOEDUCATION_DIMENSION_PACKAGES.length, 3);

    const allIds = new Set();

    PSYCHOEDUCATION_ZONE_CARDS.forEach((card, index) => {
      const expectedZone = REFLECTION_ZONES[index];
      assert.equal(card.zoneId, expectedZone.id);
      assert.equal(card.zoneLabel, expectedZone.label);
      assert.equal(card.scoreRange, expectedZone.rangeLabel);
      assert.ok(card.id && !allIds.has(card.id));
      allIds.add(card.id);
      assert.ok(card.title.length > 0);
      assert.ok(card.introduction.length > 0);
      assert.ok(card.description.length > 0);
      assert.ok(card.closingNote.length > 0);
      assert.equal(card.strategies.length, 3);

      card.strategies.forEach((strategy) => {
        assert.ok(strategy.id && !allIds.has(strategy.id));
        allIds.add(strategy.id);
        assert.ok(strategy.title.length > 0);
        assert.ok(strategy.explanation.length > 0);
        assert.ok(Array.isArray(strategy.practicalSteps) && strategy.practicalSteps.length >= 2);
      });
    });

    PSYCHOEDUCATION_DIMENSION_PACKAGES.forEach((pkg, index) => {
      const expectedDim = REFLECTION_DIMENSIONS[index];
      assert.equal(pkg.dimensionId, expectedDim.id);
      assert.equal(pkg.dimensionLabel, expectedDim.label);
      assert.ok(pkg.id && !allIds.has(pkg.id));
      allIds.add(pkg.id);
      assert.ok(pkg.title.length > 0);
      assert.ok(pkg.introduction.length > 0);
      assert.equal(pkg.strategies.length, 3);

      pkg.strategies.forEach((strategy) => {
        assert.ok(strategy.id && !allIds.has(strategy.id));
        allIds.add(strategy.id);
        assert.ok(strategy.title.length > 0);
        assert.ok(strategy.explanation.length > 0);
        assert.ok(Array.isArray(strategy.practicalSteps) && strategy.practicalSteps.length >= 2);
      });
    });

    assert.equal(
      FEATURE_FOUR_UPCOMING_NOTE,
      'Daftar rujukan APA 7 dan informasi layanan bantuan yang telah diverifikasi akan disiapkan pada tahap pengembangan berikutnya.',
    );
  });

  it('helper getOtherZoneCards() dan getZoneCardById() mengembalikan kartu yang tepat tanpa mutasi sumber', () => {
    const othersForControlled = getOtherZoneCards('controlled');
    assert.deepEqual(
      othersForControlled.map((card) => card.zoneId),
      ['attention', 'high-load'],
    );

    const othersForAttention = getOtherZoneCards('attention');
    assert.deepEqual(
      othersForAttention.map((card) => card.zoneId),
      ['controlled', 'high-load'],
    );

    const othersForHigh = getOtherZoneCards('high-load');
    assert.deepEqual(
      othersForHigh.map((card) => card.zoneId),
      ['controlled', 'attention'],
    );

    assert.deepEqual(getOtherZoneCards('unknown'), []);
    assert.equal(getZoneCardById('unknown'), null);

    const copy = getZoneCardById('controlled');
    assert.equal(copy.zoneId, 'controlled');
    copy.title = 'Judul Dimodifikasi';
    assert.notEqual(PSYCHOEDUCATION_ZONE_CARDS[0].title, 'Judul Dimodifikasi');
  });
});

describe('Pemetaan zona utama pada getPsychoeducationRecommendation()', () => {
  const boundaryCases = [
    { values: [0, 0, 0, 0, 0, 0, 0, 0, 0], score: 0, zoneId: 'controlled', label: 'Beban Terkendali' },
    { values: [1, 1, 1, 1, 1, 1, 1, 1, 1], score: 9, zoneId: 'controlled', label: 'Beban Terkendali' },
    { values: [2, 1, 1, 1, 1, 1, 1, 1, 1], score: 10, zoneId: 'attention', label: 'Perlu Perhatian & Jeda' },
    { values: [2, 2, 2, 2, 2, 2, 2, 2, 2], score: 18, zoneId: 'attention', label: 'Perlu Perhatian & Jeda' },
    { values: [3, 2, 2, 2, 2, 2, 2, 2, 2], score: 19, zoneId: 'high-load', label: 'Beban Akademik Tinggi' },
    { values: [3, 2, 2, 3, 2, 2, 3, 2, 2], score: 21, zoneId: 'high-load', label: 'Beban Akademik Tinggi' },
    { values: [3, 3, 3, 3, 3, 3, 3, 3, 3], score: 27, zoneId: 'high-load', label: 'Beban Akademik Tinggi' },
  ];

  for (const testCase of boundaryCases) {
    it(`skor ${testCase.score} dipetakan ke kartu zona "${testCase.label}"`, () => {
      const scoringResult = calculateReflectionScore(buildAnswersFromArray(testCase.values));
      const recommendation = getPsychoeducationRecommendation(scoringResult);

      assert.equal(recommendation.isAvailable, true);
      assert.equal(recommendation.primaryZone.id, testCase.zoneId);
      assert.equal(recommendation.primaryZone.label, testCase.label);
      assert.equal(recommendation.primaryZoneCard.zoneId, testCase.zoneId);
      assert.equal(recommendation.primaryZoneCard.zoneLabel, testCase.label);
      assert.equal(recommendation.primaryZoneCard.strategies.length, 3);
    });
  }
});

describe('Penentuan dimensi dominan tunggal', () => {
  it('sub-skor 7/3/2 hanya menyorot Beban Akademik', () => {
    const scoringResult = buildScoringFromDimensionSubScores(7, 3, 2);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(scoringResult.totalScore, 12);
    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.status, RECOMMENDATION_STATUS.READY_SINGLE_DOMINANT);
    assert.equal(recommendation.tieStatus, TIE_STATUS.SINGLE);
    assert.equal(recommendation.dominantScore, 7);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['academic'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['academic'],
    );
    assert.equal(recommendation.dimensionTips[0].strategies.length, 3);
  });

  it('sub-skor 2/8/4 hanya menyorot Kelelahan Energi/Emosi', () => {
    const scoringResult = buildScoringFromDimensionSubScores(2, 8, 4);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.tieStatus, TIE_STATUS.SINGLE);
    assert.equal(recommendation.dominantScore, 8);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['energy'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['energy'],
    );
  });

  it('sub-skor 1/2/6 hanya menyorot Fokus & Motivasi Belajar', () => {
    const scoringResult = buildScoringFromDimensionSubScores(1, 2, 6);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.primaryZone.id, 'controlled');
    assert.equal(recommendation.tieStatus, TIE_STATUS.SINGLE);
    assert.equal(recommendation.dominantScore, 6);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['focus'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['focus'],
    );
  });
});

describe('Penanganan skor seri antar-dimensi', () => {
  it('dua dimensi seri tertinggi (academic=6, energy=6, focus=2) menampilkan keduanya secara urut tanpa dimensi lebih rendah', () => {
    const scoringResult = buildScoringFromDimensionSubScores(6, 6, 2);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.status, RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS);
    assert.equal(recommendation.tieStatus, TIE_STATUS.TWO_WAY_TIE);
    assert.equal(recommendation.dominantScore, 6);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['academic', 'energy'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['academic', 'energy'],
    );
    assert.match(recommendation.message, /dua dimensi/i);
  });

  it('dua dimensi seri tertinggi (academic=5, energy=1, focus=5) tetap menjaga urutan kanonis academic -> focus', () => {
    const scoringResult = buildScoringFromDimensionSubScores(5, 1, 5);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.tieStatus, TIE_STATUS.TWO_WAY_TIE);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['academic', 'focus'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['academic', 'focus'],
    );
  });

  it('dua dimensi seri tertinggi (academic=3, energy=8, focus=8) menampilkan energy -> focus tanpa academic', () => {
    const scoringResult = buildScoringFromDimensionSubScores(3, 8, 8);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.primaryZone.id, 'high-load');
    assert.equal(recommendation.tieStatus, TIE_STATUS.TWO_WAY_TIE);
    assert.deepEqual(
      recommendation.dominantDimensions.map((dim) => dim.id),
      ['energy', 'focus'],
    );
    assert.deepEqual(
      recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
      ['energy', 'focus'],
    );
  });

  it('tiga dimensi seri di atas nol (3/3/3, 6/6/6, 7/7/7) menampilkan seluruh paket secara setara dan terurut', () => {
    for (const subScore of [3, 6, 7]) {
      const scoringResult = buildScoringFromDimensionSubScores(subScore, subScore, subScore);
      const recommendation = getPsychoeducationRecommendation(scoringResult);

      assert.equal(recommendation.isAvailable, true);
      assert.equal(recommendation.status, RECOMMENDATION_STATUS.READY_TIED_DIMENSIONS);
      assert.equal(recommendation.tieStatus, TIE_STATUS.THREE_WAY_TIE);
      assert.equal(recommendation.dominantScore, subScore);
      assert.deepEqual(
        recommendation.dominantDimensions.map((dim) => dim.id),
        ['academic', 'energy', 'focus'],
      );
      assert.deepEqual(
        recommendation.dimensionTips.map((pkg) => pkg.dimensionId),
        ['academic', 'energy', 'focus'],
      );
      assert.match(recommendation.message, /Ketiga dimensi/i);
    }
  });
});

describe('Penanganan kondisi seluruh sub-skor bernilai nol (0/0/0)', () => {
  it('tetap menampilkan kartu Beban Terkendali tanpa dimensi dominan dan dengan pesan netral', () => {
    const scoringResult = buildScoringFromDimensionSubScores(0, 0, 0);
    const recommendation = getPsychoeducationRecommendation(scoringResult);

    assert.equal(scoringResult.totalScore, 0);
    assert.equal(recommendation.isAvailable, true);
    assert.equal(recommendation.status, RECOMMENDATION_STATUS.READY_ALL_ZERO);
    assert.equal(recommendation.tieStatus, TIE_STATUS.ALL_ZERO);
    assert.equal(recommendation.primaryZone.id, 'controlled');
    assert.equal(recommendation.primaryZoneCard.zoneId, 'controlled');
    assert.deepEqual(recommendation.dominantDimensions, []);
    assert.equal(recommendation.dominantScore, 0);
    assert.deepEqual(recommendation.dimensionTips, []);
    assert.equal(recommendation.message, ALL_ZERO_DIMENSIONS_MESSAGE);
  });
});

describe('Validasi input tidak lengkap, tidak konsisten, atau tidak valid', () => {
  function assertUnavailable(result, expectedCode) {
    assert.equal(result.isAvailable, false);
    assert.equal(result.status, expectedCode);
    assert.equal(result.reasonCode, expectedCode);
    assert.equal(result.primaryZone, null);
    assert.equal(result.primaryZoneCard, null);
    assert.deepEqual(result.dominantDimensions, []);
    assert.equal(result.dominantScore, null);
    assert.deepEqual(result.dimensionTips, []);
    assert.equal(result.tieStatus, TIE_STATUS.NONE);
    assert.ok(typeof result.message === 'string' && result.message.length > 0);
  }

  it('1. Menolak hasil scoring yang belum lengkap dari calculateReflectionScore()', () => {
    const incompleteScoring = calculateReflectionScore({ 'academic-1': 2, 'energy-1': 1 });
    const recommendation = getPsychoeducationRecommendation(incompleteScoring);
    assertUnavailable(recommendation, RECOMMENDATION_STATUS.INCOMPLETE_SCORING);
  });

  it('2. Menolak objek scoring yang ditandai complete tetapi memuat missing/invalid/unexpected item IDs', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);

    assertUnavailable(
      getPsychoeducationRecommendation({ ...base, missingItemIds: ['focus-3'] }),
      RECOMMENDATION_STATUS.INCOMPLETE_SCORING,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({ ...base, invalidItemIds: ['academic-1'] }),
      RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({ ...base, unexpectedItemIds: ['extra-1'] }),
      RECOMMENDATION_STATUS.INVALID_SCORING_STATE,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({ ...base, answeredCount: 8 }),
      RECOMMENDATION_STATUS.INCOMPLETE_SCORING,
    );
  });

  it('3. Menolak skor total di luar rentang 0–27 atau bukan bilangan bulat', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);
    for (const badTotal of [-1, 28, 9.5, '9', NaN, Infinity, null]) {
      assertUnavailable(
        getPsychoeducationRecommendation({ ...base, totalScore: badTotal }),
        RECOMMENDATION_STATUS.INVALID_TOTAL_SCORE,
      );
    }
  });

  it('4. Menolak sub-skor di luar rentang 0–9 atau bukan bilangan bulat', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        totalScore: 10,
        dimensionScores: { academic: 10, energy: 0, focus: 0 },
        zone: { id: 'attention', label: 'Perlu Perhatian & Jeda' },
      }),
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORE_RANGE,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        totalScore: 5,
        dimensionScores: { academic: -1, energy: 3, focus: 3 },
      }),
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORE_RANGE,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        dimensionScores: { academic: 3.5, energy: 3, focus: 2.5 },
      }),
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORE_RANGE,
    );
  });

  it('5. Menolak ketidaksesuaian antara skor total dan jumlah ketiga sub-skor', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        totalScore: 12,
        zone: { id: 'attention', label: 'Perlu Perhatian & Jeda' },
      }),
      RECOMMENDATION_STATUS.SCORE_SUM_MISMATCH,
    );
  });

  it('6. Menolak zona yang tidak sesuai dengan rentang skor total', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3); // total 9 -> harusnya controlled
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        zone: { id: 'high-load', label: 'Beban Akademik Tinggi' },
      }),
      RECOMMENDATION_STATUS.ZONE_SCORE_MISMATCH,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        zone: { id: 'controlled', label: 'Label Salah' },
      }),
      RECOMMENDATION_STATUS.ZONE_SCORE_MISMATCH,
    );
  });

  it('7. Menolak data dimensi yang tidak lengkap atau memuat dimensi asing', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        dimensionScores: { academic: 5, energy: 4 },
      }),
      RECOMMENDATION_STATUS.INCOMPLETE_DIMENSIONS,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        dimensionScores: { academic: 3, energy: 3, focus: 3, extra: 0 },
      }),
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORES,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        dimensionScores: null,
      }),
      RECOMMENDATION_STATUS.INVALID_DIMENSION_SCORES,
    );
  });

  it('8. Menolak zona yang tidak dikenal atau struktur zona tidak valid', () => {
    const base = buildScoringFromDimensionSubScores(3, 3, 3);
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        zone: { id: 'burnout-berat', label: 'Zona Asing' },
      }),
      RECOMMENDATION_STATUS.UNKNOWN_ZONE,
    );
    assertUnavailable(
      getPsychoeducationRecommendation({
        ...base,
        zone: null,
      }),
      RECOMMENDATION_STATUS.INVALID_ZONE,
    );
  });

  it('9. Menolak input null, undefined, array, primitif, atau Date', () => {
    for (const badInput of [null, undefined, [], [9], 'controlled', 9, true, new Date()]) {
      assertUnavailable(
        getPsychoeducationRecommendation(badInput),
        RECOMMENDATION_STATUS.INVALID_INPUT,
      );
    }
  });

  it('10. Menangani ketiadaan data kartu zona atau paket dimensi secara aman', () => {
    const base = buildScoringFromDimensionSubScores(7, 3, 2);
    assertUnavailable(
      getPsychoeducationRecommendation(base, { zoneCards: [] }),
      RECOMMENDATION_STATUS.MISSING_ZONE_CARD,
    );
    assertUnavailable(
      getPsychoeducationRecommendation(base, { dimensionPackages: [] }),
      RECOMMENDATION_STATUS.MISSING_DIMENSION_PACKAGE,
    );
  });
});

describe('Sifat deterministik, pure function, dan independensi urutan properti', () => {
  it('input sama menghasilkan output identik dan tidak memutasi objek scoring', () => {
    const scoringResult = buildScoringFromDimensionSubScores(7, 3, 2);
    const frozenInput = Object.freeze({
      ...scoringResult,
      missingItemIds: Object.freeze([...scoringResult.missingItemIds]),
      invalidItemIds: Object.freeze([...scoringResult.invalidItemIds]),
      unexpectedItemIds: Object.freeze([...scoringResult.unexpectedItemIds]),
      dimensionScores: Object.freeze({ ...scoringResult.dimensionScores }),
      zone: Object.freeze({ ...scoringResult.zone }),
    });

    const run1 = getPsychoeducationRecommendation(frozenInput);
    const run2 = getPsychoeducationRecommendation(frozenInput);

    assert.deepEqual(run1, run2);
    assert.equal(frozenInput.totalScore, 12);
    assert.deepEqual(frozenInput.dimensionScores, { academic: 7, energy: 3, focus: 2 });
    assert.equal(frozenInput.zone.id, 'attention');
  });

  it('tidak bergantung pada urutan properti objek dimensionScores saat terjadi skor seri', () => {
    const base = buildScoringFromDimensionSubScores(6, 2, 6);
    const reorderedScoring = {
      ...base,
      dimensionScores: {
        focus: 6,
        energy: 2,
        academic: 6,
      },
    };

    const canonicalRun = getPsychoeducationRecommendation(base);
    const reorderedRun = getPsychoeducationRecommendation(reorderedScoring);

    assert.deepEqual(reorderedRun, canonicalRun);
    assert.deepEqual(
      reorderedRun.dominantDimensions.map((dim) => dim.id),
      ['academic', 'focus'],
    );
    assert.deepEqual(
      reorderedRun.dimensionTips.map((pkg) => pkg.dimensionId),
      ['academic', 'focus'],
    );
  });
});
