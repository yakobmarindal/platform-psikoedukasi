import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { calculateReflectionScore } from './scoring.js';
import { getPsychoeducationRecommendation } from './recommendation.js';
import { ACADEMIC_REFERENCES, SUPPORT_SERVICES } from '../data/references.js';
import { DEFAULT_LANGUAGE, setLanguage } from '../i18n/i18n.js';
import { id as idDict } from '../i18n/id.js';
import { en as enDict } from '../i18n/en.js';

import {
  ACTION_PLAN_MAX_STRATEGIES,
  ACTION_PLAN_MIN_STRATEGIES,
  ACTION_PLAN_STATUS,
  addStrategyToActionPlan,
  buildActionPlanSummary,
  collectRelevantPrintReferences,
  createInitialActionPlanState,
  getAvailableStrategiesFromRecommendation,
  removeStrategyFromActionPlan,
  resetActionPlanState,
  toggleStrategyInActionPlan,
} from './actionPlan.js';
import { ActionPlanBuilder, PrintReportAppendix } from '../components/ActionPlanBuilder.js';
import { buildDimensionChartData, DimensionChart } from '../components/DimensionChart.js';
import {
  createMicroBreakTimerController,
  formatTimerMMSS,
  getMicroBreakPhase,
  MICRO_BREAK_DURATION_MS,
  MICRO_BREAK_DURATION_SECONDS,
  MICRO_BREAK_REFERENCE_IDS,
  MicroBreakTimer,
} from '../components/MicroBreakTimer.js';
import { ReflectionView } from '../components/ReflectionView.js';
import { SiteFooter } from '../components/SiteChrome.js';
import {
  createSoundManager,
  isSoundEnabled,
  playResultChord,
  playSelectTone,
  playTimerCompleteTone,
  resetSoundManagerForTest,
  setSoundEnabled,
  toggleSound,
} from './sound.js';
import {
  buildSharePayload,
  CANONICAL_APP_URL,
  createShareAdapter,
} from './sharePlatform.js';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(CURRENT_DIR, '../..');
const SRC_ROOT = path.resolve(CURRENT_DIR, '..');

function collectSourceFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (entry.endsWith('.js') && !entry.endsWith('.test.js')) {
      results.push(fullPath);
    }
  }
  return results;
}

function createSampleCompleteResult() {
  const answers = {
    'academic-1': 3,
    'academic-2': 2,
    'academic-3': 2, // academic = 7
    'energy-1': 2,
    'energy-2': 1,
    'energy-3': 1, // energy = 4
    'focus-1': 1,
    'focus-2': 1,
    'focus-3': 0, // focus = 2 -> total = 13 (attention, dominant = academic)
  };
  const result = calculateReflectionScore(answers);
  const recommendation = getPsychoeducationRecommendation(result);
  return { answers, result, recommendation };
}

afterEach(() => {
  setLanguage(DEFAULT_LANGUAGE);
  resetSoundManagerForTest();
});

describe('A. Action Plan Builder (Rencana Pemulihan 72 Jam)', () => {
  it('mengizinkan pemilihan 1, 2, hingga 3 strategi kanonis dan menolak pilihan keempat serta ID asing', () => {
    const { recommendation } = createSampleCompleteResult();
    const available = getAvailableStrategiesFromRecommendation(recommendation);

    assert.equal(ACTION_PLAN_MIN_STRATEGIES, 1);
    assert.equal(ACTION_PLAN_MAX_STRATEGIES, 3);
    assert.equal(available.length, 6); // 3 dari zona + 3 dari dimensi dominan

    const step1 = addStrategyToActionPlan([], available[0].id, available);
    assert.equal(step1.changed, true);
    assert.equal(step1.status, ACTION_PLAN_STATUS.ADDED);
    assert.deepEqual(step1.selectedIds, [available[0].id]);

    const step2 = addStrategyToActionPlan(step1.selectedIds, available[1].id, available);
    assert.equal(step2.changed, true);
    assert.equal(step2.status, ACTION_PLAN_STATUS.ADDED);
    assert.equal(step2.selectedIds.length, 2);

    const step3 = addStrategyToActionPlan(step2.selectedIds, available[2].id, available);
    assert.equal(step3.changed, true);
    assert.equal(step3.status, ACTION_PLAN_STATUS.ADDED);
    assert.equal(step3.selectedIds.length, 3);

    // Pilihan keempat wajib ditolak
    const step4 = addStrategyToActionPlan(step3.selectedIds, available[3].id, available);
    assert.equal(step4.changed, false);
    assert.equal(step4.status, ACTION_PLAN_STATUS.LIMIT_REACHED);
    assert.equal(step4.selectedIds.length, 3);

    // ID strategi duplikat ditolak
    const duplicateAttempt = addStrategyToActionPlan(step1.selectedIds, available[0].id, available);
    assert.equal(duplicateAttempt.changed, false);
    assert.equal(duplicateAttempt.status, ACTION_PLAN_STATUS.DUPLICATE);

    // ID strategi tidak tersedia atau berasal dari zona lain ditolak
    const invalidAttempt = addStrategyToActionPlan(
      step1.selectedIds,
      'controlled-strategy-1',
      available,
    );
    assert.equal(invalidAttempt.changed, false);
    assert.equal(invalidAttempt.status, ACTION_PLAN_STATUS.INVALID_STRATEGY);

    const unknownAttempt = addStrategyToActionPlan(step1.selectedIds, 'unknown-id', available);
    assert.equal(unknownAttempt.changed, false);
    assert.equal(unknownAttempt.status, ACTION_PLAN_STATUS.INVALID_STRATEGY);
  });

  it('mendukung penghapusan pilihan, toggle, dan reset penuh ke keadaan awal', () => {
    const { recommendation } = createSampleCompleteResult();
    const available = getAvailableStrategiesFromRecommendation(recommendation);

    const added1 = toggleStrategyInActionPlan([], available[0].id, available);
    const added2 = toggleStrategyInActionPlan(added1.selectedIds, available[2].id, available);
    assert.deepEqual(added2.selectedIds, [available[0].id, available[2].id]);

    const removed1 = removeStrategyFromActionPlan(added2.selectedIds, available[0].id);
    assert.equal(removed1.changed, true);
    assert.equal(removed1.status, ACTION_PLAN_STATUS.REMOVED);
    assert.deepEqual(removed1.selectedIds, [available[2].id]);

    const toggleOff = toggleStrategyInActionPlan(removed1.selectedIds, available[2].id, available);
    assert.equal(toggleOff.changed, true);
    assert.equal(toggleOff.status, ACTION_PLAN_STATUS.REMOVED);
    assert.deepEqual(toggleOff.selectedIds, []);

    const resetState = resetActionPlanState();
    assert.deepEqual(resetState, createInitialActionPlanState());
    assert.deepEqual(resetState.selectedIds, []);
  });

  it('mempertahankan pilihan, urutan, dan ID kanonis saat bahasa berubah ID <-> EN serta menyaring referensi cetak relevan', () => {
    const { recommendation } = createSampleCompleteResult();
    const selectedIds = ['attention-strategy-2', 'academic-strategy-1'];

    setLanguage('id');
    const summaryId = buildActionPlanSummary({ selectedIds, recommendation });
    const htmlId = ActionPlanBuilder({
      recommendation,
      selectedIds,
      feedbackCode: ACTION_PLAN_STATUS.ADDED,
    });

    setLanguage('en');
    const summaryEn = buildActionPlanSummary({ selectedIds, recommendation });
    const htmlEn = ActionPlanBuilder({
      recommendation,
      selectedIds,
      feedbackCode: ACTION_PLAN_STATUS.ADDED,
    });

    assert.deepEqual(summaryId.selectedIds, selectedIds);
    assert.deepEqual(summaryEn.selectedIds, selectedIds);
    assert.equal(summaryId.count, 2);
    assert.equal(summaryEn.count, 2);
    assert.equal(summaryId.horizonHours, 72);

    assert.ok(htmlId.includes('2/3 strategi dipilih'));
    assert.ok(htmlEn.includes('2/3 strategies selected'));
    assert.ok(htmlId.includes('Bagi Pekerjaan Besar Menjadi Langkah Kecil'));
    assert.ok(htmlEn.includes('Break Large Assignments into Small Steps'));

    const printRefs = collectRelevantPrintReferences({
      recommendation,
      selectedStrategies: summaryId.selectedStrategies,
    });
    assert.ok(printRefs.length >= 2);
    assert.ok(printRefs.every((ref) => ACADEMIC_REFERENCES.some((c) => c.id === ref.id)));

    const appendixHtml = PrintReportAppendix({ recommendation, selectedIds });
    assert.ok(appendixHtml.includes('Non-Diagnostic Disclaimer'));
    assert.ok(appendixHtml.includes('Relevant References (APA 7)'));
  });

  it('memisahkan panduan interaktif layar dan catatan cetak kondisi kosong (0/3) serta menyembunyikan empty state saat 1/3, 2/3, dan 3/3 strategi dipilih di ID & EN', () => {
    const { recommendation } = createSampleCompleteResult();
    const available = getAvailableStrategiesFromRecommendation(recommendation);

    // 1. Kondisi 0/3 di ID & EN
    setLanguage('id');
    const html0Id = ActionPlanBuilder({ recommendation, selectedIds: [] });
    assert.ok(html0Id.includes('0/3 strategi dipilih'));
    assert.ok(html0Id.includes('id="action-plan-empty-state"'));
    assert.ok(html0Id.includes('class="action-plan-empty__screen"'));
    assert.ok(html0Id.includes(idDict.reflection.actionPlan.card.emptyText));
    assert.ok(html0Id.includes('id="action-plan-empty-print-note"'));
    assert.ok(html0Id.includes('Belum ada strategi yang dipilih saat dokumen ini dicetak.'));
    assert.equal(html0Id.includes('id="action-plan-selected-list"'), false);

    setLanguage('en');
    const html0En = ActionPlanBuilder({ recommendation, selectedIds: [] });
    assert.ok(html0En.includes('0/3 strategies selected'));
    assert.ok(html0En.includes('id="action-plan-empty-state"'));
    assert.ok(html0En.includes('class="action-plan-empty__screen"'));
    assert.ok(html0En.includes(enDict.reflection.actionPlan.card.emptyText));
    assert.ok(html0En.includes('id="action-plan-empty-print-note"'));
    assert.ok(html0En.includes('No strategies had been selected when this document was printed.'));
    assert.equal(html0En.includes('id="action-plan-selected-list"'), false);

    // 2. Kondisi 1/3, 2/3, dan 3/3 di ID & EN: catatan kosong tidak dirender dan ID strategi identik
    for (const count of [1, 2, 3]) {
      const picked = available.slice(0, count).map((s) => s.id);

      setLanguage('id');
      const idSummary = buildActionPlanSummary({ selectedIds: picked, recommendation });
      const idHtml = ActionPlanBuilder({ recommendation, selectedIds: picked });

      setLanguage('en');
      const enSummary = buildActionPlanSummary({ selectedIds: picked, recommendation });
      const enHtml = ActionPlanBuilder({ recommendation, selectedIds: picked });

      assert.deepEqual(idSummary.selectedIds, picked);
      assert.deepEqual(enSummary.selectedIds, picked);

      for (const html of [idHtml, enHtml]) {
        assert.ok(html.includes('id="action-plan-selected-list"'));
        assert.equal(html.includes('id="action-plan-empty-state"'), false);
        assert.equal(html.includes('id="action-plan-empty-print-note"'), false);
        assert.equal(html.includes('class="action-plan-empty__screen"'), false);
        const selectedMatches = html.match(/data-selected-strategy-id="/g) || [];
        assert.equal(selectedMatches.length, count);
      }
    }

    // 3. Verifikasi aturan isolasi CSS cetak di src/styles/main.css
    const mainCss = readFileSync(path.join(SRC_ROOT, 'styles/main.css'), 'utf8');
    const printBlockStart = mainCss.indexOf('@media print');
    assert.ok(printBlockStart > 0);
    const screenCss = mainCss.slice(0, printBlockStart);
    const printCss = mainCss.slice(printBlockStart);

    assert.ok(mainCss.includes('size: A4 portrait;'));
    assert.ok(mainCss.includes('margin: 12mm 14mm;'));
    assert.ok(screenCss.includes('.action-plan-empty__print'));
    assert.ok(printCss.includes('.action-plan-empty__screen'));
    assert.ok(printCss.includes('.action-plan-empty__print'));
    assert.ok(printCss.includes('break-before: page;'));
    assert.ok(printCss.includes('break-inside: auto !important;'));
  });
});

describe('B. Modul Jeda Mikro 90 Detik (MicroBreakTimer)', () => {
  it('memulai pada 01:30 (90 detik), memformat MM:SS dengan benar, dan memetakan 3 fase 30 detik', () => {
    assert.equal(MICRO_BREAK_DURATION_SECONDS, 90);
    assert.equal(MICRO_BREAK_DURATION_MS, 90000);
    assert.equal(formatTimerMMSS(90), '01:30');
    assert.equal(formatTimerMMSS(61), '01:01');
    assert.equal(formatTimerMMSS(60), '01:00');
    assert.equal(formatTimerMMSS(1), '00:01');
    assert.equal(formatTimerMMSS(0), '00:00');
    assert.equal(formatTimerMMSS(-12), '00:00');

    assert.equal(getMicroBreakPhase(90).phaseIndex, 0);
    assert.equal(getMicroBreakPhase(61).phaseIndex, 0);
    assert.equal(getMicroBreakPhase(60).phaseIndex, 1);
    assert.equal(getMicroBreakPhase(31).phaseIndex, 1);
    assert.equal(getMicroBreakPhase(30).phaseIndex, 2);
    assert.equal(getMicroBreakPhase(1).phaseIndex, 2);
  });

  it('menjalankan Start, Pause, Reset, anti-interval-ganda, anti-negatif, dan lifecycle leave/reset secara deterministik', () => {
    let fakeTime = 10000;
    let nextIntervalId = 1;
    const activeIntervals = new Map();
    const phaseEvents = [];
    let completedCount = 0;

    const timer = createMicroBreakTimerController({
      durationMs: 90000,
      tickMs: 250,
      now: () => fakeTime,
      setIntervalFn: (fn) => {
        const id = nextIntervalId;
        nextIntervalId += 1;
        activeIntervals.set(id, fn);
        return id;
      },
      clearIntervalFn: (id) => {
        activeIntervals.delete(id);
      },
      onPhaseChange: (snap) => {
        phaseEvents.push(snap.phaseIndex);
      },
      onComplete: () => {
        completedCount += 1;
      },
    });

    assert.equal(timer.getSnapshot().formattedTime, '01:30');
    assert.equal(timer.getSnapshot().status, 'idle');
    assert.equal(activeIntervals.size, 0);

    // Start + klik ganda cepat tidak membuat interval bertumpuk
    timer.start();
    timer.start();
    timer.start();
    assert.equal(activeIntervals.size, 1);
    assert.equal(timer.getSnapshot().status, 'running');

    // Maju 35 detik -> fase berpindah ke fase ke-2 (index 1) dan sisa 00:55
    fakeTime += 35000;
    timer.tick();
    assert.equal(timer.getSnapshot().remainingSeconds, 55);
    assert.equal(timer.getSnapshot().formattedTime, '00:55');
    assert.equal(timer.getSnapshot().phaseIndex, 1);
    assert.deepEqual(phaseEvents, [1]);

    // Pause menghentikan interval dan membekukan waktu meski jam maju
    timer.pause();
    assert.equal(activeIntervals.size, 0);
    assert.equal(timer.getSnapshot().status, 'paused');
    fakeTime += 20000;
    timer.tick();
    assert.equal(timer.getSnapshot().remainingSeconds, 55);

    // Lanjut lalu tinggalkan tampilan refleksi -> interval dibersihkan & waktu terjeda
    timer.start();
    assert.equal(activeIntervals.size, 1);
    fakeTime += 30000;
    timer.tick();
    assert.equal(timer.getSnapshot().remainingSeconds, 25);
    assert.equal(timer.getSnapshot().phaseIndex, 2);

    timer.pauseForUnmount();
    assert.equal(activeIntervals.size, 0);
    assert.equal(timer.getSnapshot().status, 'paused');
    assert.equal(timer.getSnapshot().remainingSeconds, 25);

    // Lanjut hingga melewati batas 0 (uji ketahanan throttling +60s -> tidak negatif & selesai tepat di 00:00)
    timer.start();
    fakeTime += 60000;
    timer.tick();
    assert.equal(timer.getSnapshot().remainingSeconds, 0);
    assert.equal(timer.getSnapshot().formattedTime, '00:00');
    assert.equal(timer.getSnapshot().status, 'completed');
    assert.equal(activeIntervals.size, 0);
    assert.equal(completedCount, 1);

    // Reset mengembalikan ke 90 detik dan membersihkan interval
    timer.reset();
    assert.equal(timer.getSnapshot().remainingSeconds, 90);
    assert.equal(timer.getSnapshot().formattedTime, '01:30');
    assert.equal(timer.getSnapshot().status, 'idle');
    assert.equal(activeIntervals.size, 0);
  });

  it('mempertahankan sisa waktu saat ganti bahasa dan hanya merujuk albulescu-2022 & regehr-2013', () => {
    assert.deepEqual([...MICRO_BREAK_REFERENCE_IDS], ['albulescu-2022', 'regehr-2013']);

    let fakeTime = 1000;
    const timer = createMicroBreakTimerController({
      now: () => fakeTime,
      setIntervalFn: () => 99,
      clearIntervalFn: () => {},
    });

    timer.start();
    fakeTime += 40000; // sisa 50s -> 00:50
    timer.tick();
    const snapshot = timer.getSnapshot();

    setLanguage('id');
    const htmlId = MicroBreakTimer(snapshot);
    setLanguage('en');
    const htmlEn = MicroBreakTimer(snapshot);

    assert.ok(htmlId.includes('00:50'));
    assert.ok(htmlEn.includes('00:50'));
    assert.ok(htmlId.includes('Sedang berlangsung'));
    assert.ok(htmlEn.includes('In progress'));
    assert.ok(htmlId.includes('href="#ref-albulescu-2022"'));
    assert.ok(htmlId.includes('href="#ref-regehr-2013"'));
    assert.equal(timer.getSnapshot().remainingSeconds, 50);
  });
});

describe('C. Sistem Efek Suara Lembut Opsional (sound.js)', () => {
  it('berawal dengan enabled = false dan tidak menghasilkan suara sebelum diaktifkan', () => {
    let contextCreatedCount = 0;
    class MockAudioContext {
      constructor() {
        contextCreatedCount += 1;
      }
    }

    const manager = createSoundManager({ getAudioContextClass: () => MockAudioContext });
    assert.equal(manager.isEnabled(), false);
    assert.equal(manager.playSelectTone(), false);
    assert.equal(manager.playResultChord(), false);
    assert.equal(manager.playTimerCompleteTone(), false);
    assert.equal(contextCreatedCount, 0);

    // Singleton default juga wajib false
    assert.equal(isSoundEnabled(), false);
    assert.equal(playSelectTone(), false);
    assert.equal(playResultChord(), false);
    assert.equal(playTimerCompleteTone(), false);
  });

  it('aman di Node.js tanpa AudioContext dan saat konstruktor/oscillator melempar error', () => {
    const noSupportManager = createSoundManager({ getAudioContextClass: () => null });
    assert.equal(noSupportManager.isSupported(), false);
    const enableAttempt = noSupportManager.setEnabled(true);
    assert.equal(enableAttempt.enabled, false);
    assert.equal(enableAttempt.supported, false);
    assert.equal(noSupportManager.playSelectTone(), false);

    class ThrowingAudioContext {
      constructor() {
        throw new Error('AudioContext blocked');
      }
    }
    const errorManager = createSoundManager({ getAudioContextClass: () => ThrowingAudioContext });
    const errAttempt = errorManager.setEnabled(true);
    assert.equal(errAttempt.enabled, false);
    assert.equal(errAttempt.error, true);
    assert.equal(errorManager.playResultChord(), false);

    // Singleton safe di Node.js
    const singletonToggle = toggleSound();
    assert.equal(singletonToggle.enabled, false);
    assert.equal(setSoundEnabled(true).enabled, false);
  });

  it('mengelola AudioContext suspended, membunyikan nada saat aktif, dan menghentikan node aktif saat dimatikan', () => {
    let resumeCalls = 0;
    let suspendCalls = 0;
    const createdOscillators = [];

    class FakeAudioContext {
      constructor() {
        this.state = 'suspended';
        this.currentTime = 1.5;
        this.destination = { kind: 'destination' };
      }
      resume() {
        resumeCalls += 1;
        this.state = 'running';
        return Promise.resolve();
      }
      suspend() {
        suspendCalls += 1;
        this.state = 'suspended';
        return Promise.resolve();
      }
      createOscillator() {
        const osc = {
          type: 'sine',
          frequency: { setValueAtTime() {} },
          started: false,
          stopped: false,
          disconnected: false,
          onended: null,
          connect() {},
          start() {
            this.started = true;
          },
          stop() {
            this.stopped = true;
          },
          disconnect() {
            this.disconnected = true;
          },
        };
        createdOscillators.push(osc);
        return osc;
      }
      createGain() {
        return {
          gain: {
            setValueAtTime() {},
            linearRampToValueAtTime() {},
            exponentialRampToValueAtTime() {},
          },
          disconnected: false,
          connect() {},
          disconnect() {
            this.disconnected = true;
          },
        };
      }
    }

    const manager = createSoundManager({ getAudioContextClass: () => FakeAudioContext });
    const enabledRes = manager.setEnabled(true);
    assert.equal(enabledRes.enabled, true);
    assert.equal(enabledRes.supported, true);
    assert.equal(resumeCalls, 1);

    assert.equal(manager.playSelectTone(), true);
    assert.equal(manager.playResultChord(), true);
    assert.equal(manager.playTimerCompleteTone(), true);
    assert.equal(createdOscillators.length, 6); // 1 + 3 + 2
    assert.equal(manager.getActiveNodeCount(), 6);

    // Matikan sakelar -> seluruh suara aktif langsung dihentikan & dibersihkan
    const disabledRes = manager.setEnabled(false);
    assert.equal(disabledRes.enabled, false);
    assert.equal(manager.getActiveNodeCount(), 0);
    assert.equal(suspendCalls, 1);
    assert.ok(createdOscillators.every((osc) => osc.stopped && osc.disconnected));
  });
});

describe('D. Bagikan Undangan Kanonis & Audit Privasi Kode Sumber', () => {
  it('membentuk payload undangan kanonis ID/EN tanpa query/fragment dan tanpa skor, jawaban, atau zona pengguna', () => {
    const idPayload = buildSharePayload('id');
    const enPayload = buildSharePayload('en');

    assert.equal(idPayload.url, CANONICAL_APP_URL);
    assert.equal(enPayload.url, CANONICAL_APP_URL);
    assert.equal(idPayload.url.includes('?'), false);
    assert.equal(idPayload.url.includes('#'), false);
    assert.equal(idPayload.text.includes(CANONICAL_APP_URL), false);
    assert.equal(idPayload.clipboardText, `${idPayload.text}\n${CANONICAL_APP_URL}`);
    assert.equal(enPayload.clipboardText, `${enPayload.text}\n${CANONICAL_APP_URL}`);
    assert.equal(idPayload.clipboardText.includes('academic=9'), false);
    assert.equal(idPayload.clipboardText.includes('high-load'), false);
  });

  it('menangani Clipboard API, fallback textarea, dan ketidaktersediaan tanpa klaim sukses palsu', async () => {
    let writtenText = '';
    const clipboardAdapter = createShareAdapter({
      clipboard: {
        writeText: async (text) => {
          writtenText = text;
        },
      },
      documentObj: null,
    });
    const clipboardRes = await clipboardAdapter.copyInvite('id');
    assert.deepEqual(clipboardRes, {
      status: 'copied',
      method: 'clipboard',
    });
    assert.equal(writtenText, buildSharePayload('id').clipboardText);

    // Fallback ke execCommand saat clipboard gagal
    let appended = false;
    let removed = false;
    const fakeTextarea = {
      value: '',
      readOnly: false,
      style: {},
      setAttribute() {},
      focus() {},
      select() {},
      setSelectionRange() {},
      remove() {
        removed = true;
      },
    };
    const fallbackAdapter = createShareAdapter({
      clipboard: {
        writeText: async () => {
          throw new Error('Permission denied');
        },
      },
      documentObj: {
        createElement: () => fakeTextarea,
        body: {
          appendChild() {
            appended = true;
          },
        },
        execCommand: (cmd) => cmd === 'copy',
      },
    });
    const fallbackRes = await fallbackAdapter.copyInvite('en');
    assert.equal(appended, true);
    assert.equal(removed, true);
    assert.deepEqual(fallbackRes, {
      status: 'copied',
      method: 'fallback',
    });

    // Tidak didukung sama sekali -> status wajib unsupported (bukan sukses palsu)
    const unsupportedAdapter = createShareAdapter({
      clipboard: null,
      documentObj: null,
    });
    const unsupportedRes = await unsupportedAdapter.copyInvite('id');
    assert.deepEqual(unsupportedRes, {
      status: 'unsupported',
    });
  });

  it('audit privasi kode: tidak ada localStorage, sessionStorage, cookie, analytics, atau pengiriman jaringan pada src/ dan index.html', () => {
    const sourceFiles = collectSourceFiles(SRC_ROOT);
    const indexHtml = readFileSync(path.join(PROJECT_ROOT, 'index.html'), 'utf8');

    const OFFICIAL_PUBLIC_URL = 'https://platform-psikoedukasi.netlify.app/';
    const canonicalLinks = indexHtml.match(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi) || [];
    assert.equal(canonicalLinks.length, 1);
    assert.equal(
      canonicalLinks[0],
      `<link rel="canonical" href="${OFFICIAL_PUBLIC_URL}" />`,
    );

    const ogUrlMetas = indexHtml.match(/<meta\b[^>]*\bproperty\s*=\s*["']og:url["'][^>]*>/gi) || [];
    assert.equal(ogUrlMetas.length, 1);
    assert.equal(
      ogUrlMetas[0],
      `<meta property="og:url" content="${OFFICIAL_PUBLIC_URL}" />`,
    );

    assert.equal(/<script\b[^>]*src\s*=\s*["']https?:\/\//i.test(indexHtml), false);
    const indexHtmlWithoutAllowedMeta = indexHtml
      .replace(canonicalLinks[0], '')
      .replace(ogUrlMetas[0], '');
    assert.equal(
      /<link\b[^>]*href\s*=\s*["']https?:\/\//i.test(indexHtmlWithoutAllowedMeta),
      false,
    );
    assert.equal(
      /https?:\/\/(?!www\.w3\.org\/2000\/svg)/i.test(indexHtmlWithoutAllowedMeta),
      false,
    );
    assert.equal(/localStorage|sessionStorage|document\.cookie/i.test(indexHtml), false);

    for (const filePath of sourceFiles) {
      const rawCode = readFileSync(filePath, 'utf8');
      // Hilangkan komentar JSDoc/penjelasan sebelum memeriksa pemakaian API terlarang
      const code = rawCode
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');
      const relPath = path.relative(PROJECT_ROOT, filePath);

      assert.equal(/localStorage/i.test(code), false, `${relPath} memuat localStorage`);
      assert.equal(/sessionStorage/i.test(code), false, `${relPath} memuat sessionStorage`);
      assert.equal(/document\.cookie/i.test(code), false, `${relPath} memuat document.cookie`);
      assert.equal(
        /\bfetch\s*\(|\bXMLHttpRequest\b|\bsendBeacon\b/i.test(code),
        false,
        `${relPath} memuat pengiriman jaringan`,
      );
      assert.equal(
        /\bgtag\b|\bplausible\b|\bmixpanel\b|\bamplitude\b/i.test(code),
        false,
        `${relPath} memuat skrip analitik`,
      );
    }
  });

  it('regresi zero-tracking: tidak ada prefetch/preload/preconnect, tidak ada pemuatan resource eksternal otomatis, dan tautan GitHub hanya <a> pasif pada footer', () => {
    const indexHtml = readFileSync(path.join(PROJECT_ROOT, 'index.html'), 'utf8');
    assert.equal(
      /<link\b[^>]*\brel\s*=\s*["'][^"']*(?:prefetch|preload|preconnect|dns-prefetch)[^"']*["'][^>]*>/i.test(
        indexHtml,
      ),
      false,
      'index.html tidak boleh memuat prefetch/preload/preconnect/dns-prefetch',
    );
    assert.equal(
      /<meta\b[^>]*name\s*=\s*["']author["'][^>]*content\s*=\s*["']Yakob Yenbiser Marindal["'][^>]*>/i.test(
        indexHtml,
      ),
      true,
    );

    const sourceFiles = collectSourceFiles(SRC_ROOT);
    const mainCss = readFileSync(path.join(SRC_ROOT, 'styles/main.css'), 'utf8');
    for (const filePath of [...sourceFiles, path.join(SRC_ROOT, 'styles/main.css')]) {
      const content = readFileSync(filePath, 'utf8');
      const relPath = path.relative(PROJECT_ROOT, filePath);
      assert.equal(
        /<script\b[^>]*src\s*=\s*["']https?:/i.test(content),
        false,
        `${relPath} memuat script eksternal`,
      );
      assert.equal(
        /<img\b[^>]*src\s*=\s*["']https?:/i.test(content),
        false,
        `${relPath} memuat gambar eksternal`,
      );
      assert.equal(/<iframe\b/i.test(content), false, `${relPath} memuat iframe`);
      assert.equal(
        /\brel\s*=\s*["'](?:prefetch|preload|preconnect|dns-prefetch)["']/i.test(content),
        false,
        `${relPath} memuat hint koneksi otomatis`,
      );
      assert.equal(
        /url\(\s*['"]?https?:/i.test(content),
        false,
        `${relPath} memuat URL eksternal di CSS/template`,
      );
    }
    assert.ok(mainCss.includes('.creator-signature'));

    for (const lang of ['id', 'en']) {
      setLanguage(lang);
      const footerHtml = SiteFooter();
      const externalUrls = footerHtml.match(/https?:\/\/[^\s"'<>]+/g) || [];
      assert.deepEqual(externalUrls, ['https://github.com/yakobmarindal']);

      const externalAnchors = [
        ...footerHtml.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
      ].map((m) => m[0]);
      assert.equal(externalAnchors.length, 1);
      assert.ok(externalAnchors[0].includes('href="https://github.com/yakobmarindal"'));
      assert.ok(externalAnchors[0].includes('target="_blank"'));
      assert.ok(externalAnchors[0].includes('rel="noopener noreferrer"'));
    }
  });
});

describe('E. Grafik Profil Tiga Dimensi SVG, Lokalisasi ID/EN, & Integritas Data', () => {
  it('DimensionChart merender inline SVG dengan role="img", sub-skor persis scoring.js, dan label berubah sesuai bahasa', () => {
    const { answers, result, recommendation } = createSampleCompleteResult();

    setLanguage('id');
    const dataId = buildDimensionChartData(result);
    const svgId = DimensionChart(result);
    assert.deepEqual(
      dataId.map((d) => ({ id: d.id, score: d.score })),
      [
        { id: 'academic', score: 7 },
        { id: 'energy', score: 4 },
        { id: 'focus', score: 2 },
      ],
    );
    assert.ok(svgId.includes('<svg'));
    assert.ok(svgId.includes('role="img"'));
    assert.ok(svgId.includes('Beban Akademik'));
    assert.ok(svgId.includes('7 / 9'));

    setLanguage('en');
    const svgEn = DimensionChart(result);
    assert.ok(svgEn.includes('Academic Workload'));
    assert.ok(svgEn.includes('7 / 9'));

    // ReflectionView mengintegrasikan seluruh modul Fitur #6 secara aman di ID dan EN
    const fullViewEn = ReflectionView({
      answers,
      result,
      recommendation,
      soundEnabled: false,
      actionPlanState: { selectedIds: ['attention-strategy-1'], feedbackCode: null },
    });
    assert.ok(fullViewEn.includes('id="dimension-profile-svg"'));
    assert.ok(fullViewEn.includes('id="micro-break-section"'));
    assert.ok(fullViewEn.includes('id="action-plan-section"'));
    assert.ok(fullViewEn.includes('id="sound-toggle-btn"'));
    assert.equal((fullViewEn.match(/\bchecked\b/g) || []).length, 9);
  });

  it('mempertahankan keutuhan 6 referensi APA 7, 5 layanan bantuan, dan kesetaraan ID/EN Fitur #6', () => {
    assert.equal(ACADEMIC_REFERENCES.length, 6);
    assert.equal(SUPPORT_SERVICES.length, 5);
    assert.ok(idDict.common.privacy.badgeTitle);
    assert.ok(enDict.common.privacy.badgeTitle);
    assert.equal(idDict.reflection.microBreak.phases.length, 3);
    assert.equal(enDict.reflection.microBreak.phases.length, 3);
    assert.equal(idDict.reflection.actionPlan.card.guideItems.length, 3);
    assert.equal(enDict.reflection.actionPlan.card.guideItems.length, 3);
  });
});
