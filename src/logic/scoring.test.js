import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ANSWER_OPTIONS,
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
} from '../data/reflectionItems.js';
import {
  calculateReflectionScore,
  getReflectionZone,
  isValidAnswerValue,
} from './scoring.js';

const CANONICAL_IDS = [
  'academic-1',
  'academic-2',
  'academic-3',
  'energy-1',
  'energy-2',
  'energy-3',
  'focus-1',
  'focus-2',
  'focus-3',
];

function buildAnswersFromArray(values) {
  const answers = {};
  CANONICAL_IDS.forEach((id, index) => {
    answers[id] = values[index];
  });
  return answers;
}

describe('Struktur data reflectionItems.js', () => {
  it('memuat tepat 9 butir dalam 3 dimensi dengan 4 pilihan jawaban dan 3 zona', () => {
    assert.equal(REFLECTION_ITEMS.length, 9);
    assert.equal(REFLECTION_DIMENSIONS.length, 3);
    assert.equal(ANSWER_OPTIONS.length, 4);
    assert.equal(REFLECTION_ZONES.length, 3);

    assert.deepEqual(
      REFLECTION_ITEMS.map((item) => item.id),
      CANONICAL_IDS,
    );
    assert.deepEqual(
      ANSWER_OPTIONS.map((option) => option.value),
      [0, 1, 2, 3],
    );
  });
});

describe('Skenario utama calculateReflectionScore()', () => {
  it('Skenario 1 — Skor Rendah [1,1,1, 1,1,1, 1,1,1] => total 9, 3/3/3, Beban Terkendali', () => {
    const answers = buildAnswersFromArray([1, 1, 1, 1, 1, 1, 1, 1, 1]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, true);
    assert.equal(result.answeredCount, 9);
    assert.equal(result.totalItems, 9);
    assert.deepEqual(result.missingItemIds, []);
    assert.deepEqual(result.invalidItemIds, []);
    assert.deepEqual(result.unexpectedItemIds, []);
    assert.equal(result.totalScore, 9);
    assert.deepEqual(result.dimensionScores, { academic: 3, energy: 3, focus: 3 });
    assert.equal(result.zone.label, 'Beban Terkendali');
    assert.equal(result.zone.rangeLabel, '0–9');
  });

  it('Skenario 2 — Skor Sedang [2,2,2, 2,2,2, 2,2,2] => total 18, 6/6/6, Perlu Perhatian & Jeda', () => {
    const answers = buildAnswersFromArray([2, 2, 2, 2, 2, 2, 2, 2, 2]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, true);
    assert.equal(result.answeredCount, 9);
    assert.equal(result.totalScore, 18);
    assert.deepEqual(result.dimensionScores, { academic: 6, energy: 6, focus: 6 });
    assert.equal(result.zone.label, 'Perlu Perhatian & Jeda');
    assert.equal(result.zone.rangeLabel, '10–18');
  });

  it('Skenario 3 — Skor Tinggi [3,2,2, 3,2,2, 3,2,2] => total 21, 7/7/7, Beban Akademik Tinggi', () => {
    const answers = buildAnswersFromArray([3, 2, 2, 3, 2, 2, 3, 2, 2]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, true);
    assert.equal(result.answeredCount, 9);
    assert.equal(result.totalScore, 21);
    assert.deepEqual(result.dimensionScores, { academic: 7, energy: 7, focus: 7 });
    assert.equal(result.zone.label, 'Beban Akademik Tinggi');
    assert.equal(result.zone.rangeLabel, '19–27');
  });
});

describe('Pengujian batas zona refleksi (0, 9, 10, 18, 19, 27)', () => {
  const boundaryCases = [
    { values: [0, 0, 0, 0, 0, 0, 0, 0, 0], expectedTotal: 0, expectedZone: 'Beban Terkendali' },
    { values: [1, 1, 1, 1, 1, 1, 1, 1, 1], expectedTotal: 9, expectedZone: 'Beban Terkendali' },
    {
      values: [2, 1, 1, 1, 1, 1, 1, 1, 1],
      expectedTotal: 10,
      expectedZone: 'Perlu Perhatian & Jeda',
    },
    {
      values: [2, 2, 2, 2, 2, 2, 2, 2, 2],
      expectedTotal: 18,
      expectedZone: 'Perlu Perhatian & Jeda',
    },
    {
      values: [3, 2, 2, 2, 2, 2, 2, 2, 2],
      expectedTotal: 19,
      expectedZone: 'Beban Akademik Tinggi',
    },
    {
      values: [3, 3, 3, 3, 3, 3, 3, 3, 3],
      expectedTotal: 27,
      expectedZone: 'Beban Akademik Tinggi',
    },
  ];

  for (const testCase of boundaryCases) {
    it(`skor batas ${testCase.expectedTotal} masuk zona "${testCase.expectedZone}"`, () => {
      const result = calculateReflectionScore(buildAnswersFromArray(testCase.values));
      assert.equal(result.isComplete, true);
      assert.equal(result.totalScore, testCase.expectedTotal);
      assert.equal(result.zone.label, testCase.expectedZone);
    });
  }

  it('getReflectionZone menolak nilai di luar rentang atau bukan bilangan bulat', () => {
    assert.equal(getReflectionZone(-1), null);
    assert.equal(getReflectionZone(28), null);
    assert.equal(getReflectionZone(9.5), null);
    assert.equal(getReflectionZone('9'), null);
  });
});

describe('Validasi jawaban tidak lengkap dan tidak valid', () => {
  it('1. Satu butir belum dijawab tidak menghasilkan skor final', () => {
    const answers = buildAnswersFromArray([1, 1, 1, 1, 1, 1, 1, 1, 1]);
    delete answers['focus-3'];

    const result = calculateReflectionScore(answers);
    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 8);
    assert.deepEqual(result.missingItemIds, ['focus-3']);
    assert.deepEqual(result.invalidItemIds, []);
    assert.deepEqual(result.unexpectedItemIds, []);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });

  it('2. Beberapa butir belum dijawab tidak menghasilkan skor final', () => {
    const answers = {
      'academic-1': 0,
      'academic-2': 1,
      'energy-1': 2,
      'focus-1': 3,
      'focus-2': undefined,
      'focus-3': null,
    };

    const result = calculateReflectionScore(answers);
    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 4);
    assert.deepEqual(result.missingItemIds, [
      'academic-3',
      'energy-2',
      'energy-3',
      'focus-2',
      'focus-3',
    ]);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });

  it('3. Nilai kurang dari 0 ditolak', () => {
    const answers = buildAnswersFromArray([1, -1, 1, 1, 1, 1, 1, 1, 1]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 8);
    assert.deepEqual(result.invalidItemIds, ['academic-2']);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });

  it('4. Nilai lebih dari 3 ditolak', () => {
    const answers = buildAnswersFromArray([1, 1, 1, 4, 1, 1, 1, 1, 1]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 8);
    assert.deepEqual(result.invalidItemIds, ['energy-1']);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });

  it('5. Nilai pecahan ditolak', () => {
    const answers = buildAnswersFromArray([1, 1, 1, 1, 1, 1, 1, 1.5, 1]);
    const result = calculateReflectionScore(answers);

    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 8);
    assert.deepEqual(result.invalidItemIds, ['focus-2']);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });

  it('6. Nilai bukan angka valid (string, NaN, Infinity, boolean, objek) ditolak', () => {
    const answers = {
      'academic-1': '1',
      'academic-2': NaN,
      'academic-3': Infinity,
      'energy-1': true,
      'energy-2': '',
      'energy-3': {},
      'focus-1': 0,
      'focus-2': 1,
      'focus-3': 2,
    };

    const result = calculateReflectionScore(answers);
    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 3);
    assert.deepEqual(result.invalidItemIds, [
      'academic-1',
      'academic-2',
      'academic-3',
      'energy-1',
      'energy-2',
      'energy-3',
    ]);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
    assert.equal(isValidAnswerValue('2'), false);
    assert.equal(isValidAnswerValue(2), true);
  });

  it('7. Objek jawaban bukan objek yang sesuai (null, undefined, array, primitif, Date) ditolak', () => {
    for (const badInput of [null, undefined, [], [1, 1, 1], 'jawaban', 42, true, new Date()]) {
      const result = calculateReflectionScore(badInput);
      assert.equal(result.isComplete, false);
      assert.equal(result.answeredCount, 0);
      assert.equal(result.totalItems, 9);
      assert.deepEqual(result.missingItemIds, CANONICAL_IDS);
      assert.deepEqual(result.invalidItemIds, []);
      assert.deepEqual(result.unexpectedItemIds, []);
      assert.equal(result.totalScore, null);
      assert.equal(result.dimensionScores, null);
      assert.equal(result.zone, null);
    }
  });

  it('8. ID jawaban tidak dikenal menolak hasil skor final meskipun 9 butir utama terisi', () => {
    const answers = {
      ...buildAnswersFromArray([1, 1, 1, 1, 1, 1, 1, 1, 1]),
      'extra-item-1': 2,
    };

    const result = calculateReflectionScore(answers);
    assert.equal(result.isComplete, false);
    assert.equal(result.answeredCount, 9);
    assert.deepEqual(result.missingItemIds, []);
    assert.deepEqual(result.invalidItemIds, []);
    assert.deepEqual(result.unexpectedItemIds, ['extra-item-1']);
    assert.equal(result.totalScore, null);
    assert.equal(result.dimensionScores, null);
    assert.equal(result.zone, null);
  });
});

describe('Sifat pure function dan immutability', () => {
  it('tidak mengubah objek input dan menghasilkan keluaran deterministik', () => {
    const original = Object.freeze(buildAnswersFromArray([0, 1, 2, 3, 2, 1, 0, 1, 2]));
    const firstRun = calculateReflectionScore(original);
    const secondRun = calculateReflectionScore(original);

    assert.deepEqual(firstRun, secondRun);
    assert.equal(firstRun.totalScore, 12);
    assert.deepEqual(firstRun.dimensionScores, { academic: 3, energy: 6, focus: 3 });
    assert.equal(firstRun.zone.label, 'Perlu Perhatian & Jeda');
  });
});
