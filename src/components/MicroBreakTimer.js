/**
 * Komponen Modul Interaktif Jeda Mikro 90 Detik (Fitur #6 — Kelompok 2).
 *
 * Ketentuan:
 * - Durasi 90 detik (01:30 -> 00:00) dengan 3 fase masing-masing 30 detik.
 * - Menggunakan pengukuran waktu berbasis jam sistem (Date.now / DI now) agar
 *   akurat meski terjadi throttling browser dan tidak pernah negatif.
 * - Tidak pernah memulai interval ganda; seluruh interval dibersihkan saat jeda,
 *   selesai, reset, atau ketika pengguna meninggalkan tampilan refleksi.
 * - Landasan literatur umum hanya merujuk ke albulescu-2022 & regehr-2013 tanpa
 *   mengklaim keduanya menguji langsung protokol 90 detik ini atau menyembuhkan stres.
 */

import { resolveReferencesByIds } from '../data/references.js';
import { t, getTranslations } from '../i18n/i18n.js';

export const MICRO_BREAK_DURATION_SECONDS = 90;
export const MICRO_BREAK_DURATION_MS = MICRO_BREAK_DURATION_SECONDS * 1000;
export const MICRO_BREAK_REFERENCE_IDS = Object.freeze(['albulescu-2022', 'regehr-2013']);

const RING_RADIUS = 58;
export const MICRO_BREAK_RING_CIRCUMFERENCE = Number((2 * Math.PI * RING_RADIUS).toFixed(2));

/**
 * Memformat detik tersisa menjadi MM:SS (01:30 .. 00:00).
 *
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatTimerMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.min(MICRO_BREAK_DURATION_SECONDS, Math.ceil(totalSeconds)));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Menentukan indeks fase aktif (0, 1, atau 2) dan status selesai berdasarkan sisa detik.
 * - Detik 90..61 -> fase 0 (detik berjalan 00–30)
 * - Detik 60..31 -> fase 1 (detik berjalan 30–60)
 * - Detik 30..1  -> fase 2 (detik berjalan 60–90)
 * - Detik 0      -> fase 2 (selesai)
 *
 * @param {number} remainingSeconds
 * @returns {{ phaseIndex: 0 | 1 | 2, phaseNumber: 1 | 2 | 3, elapsedSeconds: number }}
 */
export function getMicroBreakPhase(remainingSeconds) {
  const clamped = Math.max(0, Math.min(MICRO_BREAK_DURATION_SECONDS, Math.ceil(remainingSeconds)));
  const elapsedSeconds = MICRO_BREAK_DURATION_SECONDS - clamped;

  if (elapsedSeconds < 30) {
    return { phaseIndex: 0, phaseNumber: 1, elapsedSeconds };
  }
  if (elapsedSeconds < 60) {
    return { phaseIndex: 1, phaseNumber: 2, elapsedSeconds };
  }
  return { phaseIndex: 2, phaseNumber: 3, elapsedSeconds };
}

/**
 * Menghitung offset dash SVG lingkaran progres berdasarkan rasio waktu berjalan.
 *
 * @param {number} remainingMs
 * @param {number} [durationMs]
 * @returns {number}
 */
export function calculateRingDashOffset(remainingMs, durationMs = MICRO_BREAK_DURATION_MS) {
  const safeDuration = durationMs > 0 ? durationMs : MICRO_BREAK_DURATION_MS;
  const clampedMs = Math.max(0, Math.min(safeDuration, remainingMs));
  const elapsedRatio = 1 - clampedMs / safeDuration;
  return Number((MICRO_BREAK_RING_CIRCUMFERENCE * (1 - elapsedRatio)).toFixed(2));
}

/**
 * Membuat pengendali timer deterministik yang aman untuk DOM maupun pengujian Node.js.
 *
 * @param {{
 *   durationMs?: number,
 *   tickMs?: number,
 *   now?: () => number,
 *   setIntervalFn?: (fn: () => void, ms: number) => any,
 *   clearIntervalFn?: (id: any) => void,
 *   onUpdate?: (snapshot: object) => void,
 *   onPhaseChange?: (snapshot: object) => void,
 *   onComplete?: (snapshot: object) => void
 * }} [options]
 */
export function createMicroBreakTimerController(options = {}) {
  const durationMs =
    typeof options.durationMs === 'number' && options.durationMs > 0
      ? options.durationMs
      : MICRO_BREAK_DURATION_MS;
  const tickMs = typeof options.tickMs === 'number' && options.tickMs > 0 ? options.tickMs : 250;
  const now = typeof options.now === 'function' ? options.now : () => Date.now();
  const setIntervalFn =
    typeof options.setIntervalFn === 'function'
      ? options.setIntervalFn
      : (fn, ms) => globalThis.setInterval(fn, ms);
  const clearIntervalFn =
    typeof options.clearIntervalFn === 'function'
      ? options.clearIntervalFn
      : (id) => globalThis.clearInterval(id);

  let handlers = {
    onUpdate: typeof options.onUpdate === 'function' ? options.onUpdate : null,
    onPhaseChange: typeof options.onPhaseChange === 'function' ? options.onPhaseChange : null,
    onComplete: typeof options.onComplete === 'function' ? options.onComplete : null,
  };

  let status = 'idle'; // 'idle' | 'running' | 'paused' | 'completed'
  let remainingMs = durationMs;
  let endTimestamp = null;
  let intervalId = null;
  let lastPhaseIndex = 0;

  function clearActiveInterval() {
    if (intervalId !== null) {
      clearIntervalFn(intervalId);
      intervalId = null;
    }
  }

  function getSnapshot() {
    const clampedRemainingMs = Math.max(0, Math.min(durationMs, remainingMs));
    const remainingSeconds = Math.ceil(clampedRemainingMs / 1000);
    const phase = getMicroBreakPhase(remainingSeconds);
    const elapsedSeconds = MICRO_BREAK_DURATION_SECONDS - remainingSeconds;

    return {
      status,
      durationMs,
      remainingMs: clampedRemainingMs,
      remainingSeconds,
      elapsedSeconds,
      formattedTime: formatTimerMMSS(remainingSeconds),
      phaseIndex: phase.phaseIndex,
      phaseNumber: phase.phaseNumber,
      dashOffset: calculateRingDashOffset(clampedRemainingMs, durationMs),
      hasActiveInterval: intervalId !== null,
    };
  }

  function emitUpdate() {
    if (handlers.onUpdate) {
      handlers.onUpdate(getSnapshot());
    }
  }

  function syncFromClock() {
    if (status !== 'running' || endTimestamp === null) {
      return getSnapshot();
    }

    const nextRemaining = Math.max(0, endTimestamp - now());
    remainingMs = nextRemaining;

    const currentSnapshot = getSnapshot();
    if (currentSnapshot.phaseIndex !== lastPhaseIndex && nextRemaining > 0) {
      lastPhaseIndex = currentSnapshot.phaseIndex;
      if (handlers.onPhaseChange) {
        handlers.onPhaseChange(currentSnapshot);
      }
    }

    if (nextRemaining <= 0) {
      remainingMs = 0;
      endTimestamp = null;
      status = 'completed';
      clearActiveInterval();
      const completedSnapshot = getSnapshot();
      emitUpdate();
      if (handlers.onComplete) {
        handlers.onComplete(completedSnapshot);
      }
      return completedSnapshot;
    }

    emitUpdate();
    return currentSnapshot;
  }

  function start() {
    if (status === 'running') {
      return getSnapshot();
    }

    if (status === 'completed' || remainingMs <= 0) {
      remainingMs = durationMs;
      lastPhaseIndex = 0;
    }

    clearActiveInterval();
    status = 'running';
    endTimestamp = now() + remainingMs;
    lastPhaseIndex = getMicroBreakPhase(Math.ceil(remainingMs / 1000)).phaseIndex;

    intervalId = setIntervalFn(() => {
      syncFromClock();
    }, tickMs);

    const snapshot = getSnapshot();
    emitUpdate();
    return snapshot;
  }

  function pause() {
    if (status !== 'running') {
      return getSnapshot();
    }

    if (endTimestamp !== null) {
      remainingMs = Math.max(0, endTimestamp - now());
    }
    endTimestamp = null;
    clearActiveInterval();

    if (remainingMs <= 0) {
      remainingMs = 0;
      status = 'completed';
    } else {
      status = 'paused';
    }

    const snapshot = getSnapshot();
    emitUpdate();
    return snapshot;
  }

  /**
   * Membersihkan interval aktif saat komponen/halaman ditinggalkan sambil menjaga
   * sisa waktu tetap tersimpan dalam kondisi dijeda.
   */
  function pauseForUnmount() {
    if (status === 'running') {
      return pause();
    }
    clearActiveInterval();
    return getSnapshot();
  }

  function reset() {
    clearActiveInterval();
    endTimestamp = null;
    remainingMs = durationMs;
    status = 'idle';
    lastPhaseIndex = 0;
    const snapshot = getSnapshot();
    emitUpdate();
    return snapshot;
  }

  function setHandlers(nextHandlers = {}) {
    handlers = {
      onUpdate: typeof nextHandlers.onUpdate === 'function' ? nextHandlers.onUpdate : null,
      onPhaseChange:
        typeof nextHandlers.onPhaseChange === 'function' ? nextHandlers.onPhaseChange : null,
      onComplete: typeof nextHandlers.onComplete === 'function' ? nextHandlers.onComplete : null,
    };
  }

  return {
    start,
    pause,
    pauseForUnmount,
    reset,
    tick: syncFromClock,
    getSnapshot,
    setHandlers,
    isRunning: () => status === 'running',
    hasActiveInterval: () => intervalId !== null,
  };
}

const VALID_TIMER_STATUSES = new Set(['idle', 'running', 'paused', 'completed']);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderReferenceAnchor(ref) {
  const ariaLabel = t('psychoeducation.inlineCitationAria', { citation: ref.inlineCitation });
  const safeId = escapeHtml(ref.id);
  return `<a class="inline-citation__link" href="#ref-${safeId}" data-action="open-reference" data-ref-id="${safeId}" aria-label="${escapeHtml(ariaLabel)}">${escapeHtml(ref.narrativeCitation)}</a>`;
}

/**
 * Merender kartu Modul Interaktif Jeda Mikro 90 Detik.
 *
 * @param {ReturnType<ReturnType<typeof createMicroBreakTimerController>['getSnapshot']> | null} [snapshot]
 * @returns {string}
 */
export function MicroBreakTimer(snapshot = null) {
  const rawSnapshot = snapshot && typeof snapshot === 'object' ? snapshot : null;
  const safeStatus =
    rawSnapshot && VALID_TIMER_STATUSES.has(rawSnapshot.status) ? rawSnapshot.status : 'idle';
  const safeRemainingSeconds =
    rawSnapshot && typeof rawSnapshot.remainingSeconds === 'number' && Number.isFinite(rawSnapshot.remainingSeconds)
      ? Math.max(0, Math.min(MICRO_BREAK_DURATION_SECONDS, Math.ceil(rawSnapshot.remainingSeconds)))
      : MICRO_BREAK_DURATION_SECONDS;
  const safeElapsedSeconds =
    rawSnapshot && typeof rawSnapshot.elapsedSeconds === 'number' && Number.isFinite(rawSnapshot.elapsedSeconds)
      ? Math.max(0, Math.min(MICRO_BREAK_DURATION_SECONDS, Math.round(rawSnapshot.elapsedSeconds)))
      : MICRO_BREAK_DURATION_SECONDS - safeRemainingSeconds;
  const safePhaseIndex =
    rawSnapshot && Number.isInteger(rawSnapshot.phaseIndex) && rawSnapshot.phaseIndex >= 0 && rawSnapshot.phaseIndex <= 2
      ? rawSnapshot.phaseIndex
      : 0;
  const safePhaseNumber =
    rawSnapshot && Number.isInteger(rawSnapshot.phaseNumber) && rawSnapshot.phaseNumber >= 1 && rawSnapshot.phaseNumber <= 3
      ? rawSnapshot.phaseNumber
      : safePhaseIndex + 1;
  const safeDashOffset =
    rawSnapshot && typeof rawSnapshot.dashOffset === 'number' && Number.isFinite(rawSnapshot.dashOffset)
      ? rawSnapshot.dashOffset
      : MICRO_BREAK_RING_CIRCUMFERENCE;
  const safeFormattedTime =
    rawSnapshot && typeof rawSnapshot.formattedTime === 'string' && rawSnapshot.formattedTime.trim() !== ''
      ? escapeHtml(rawSnapshot.formattedTime)
      : formatTimerMMSS(safeRemainingSeconds);

  const safeSnapshot = {
    status: safeStatus,
    remainingSeconds: safeRemainingSeconds,
    elapsedSeconds: safeElapsedSeconds,
    formattedTime: safeFormattedTime,
    phaseIndex: safePhaseIndex,
    phaseNumber: safePhaseNumber,
    dashOffset: safeDashOffset,
  };

  const dict = getTranslations();
  const phases = dict.reflection.microBreak.phases;
  const activePhase = phases[safeSnapshot.phaseIndex] || phases[0];
  const isRunning = safeSnapshot.status === 'running';
  const isPaused = safeSnapshot.status === 'paused';
  const isCompleted = safeSnapshot.status === 'completed';

  const startLabel = isPaused
    ? t('reflection.microBreak.resumeButton')
    : isCompleted
      ? t('reflection.microBreak.restartButton')
      : t('reflection.microBreak.startButton');

  const statusLabel = t(`reflection.microBreak.status.${safeSnapshot.status}`);
  const refs = resolveReferencesByIds(MICRO_BREAK_REFERENCE_IDS);
  const refsText =
    refs.length === 2
      ? `${renderReferenceAnchor(refs[0])} &amp; ${renderReferenceAnchor(refs[1])}`
      : refs.map(renderReferenceAnchor).join('; ');

  const phaseListMarkup = phases
    .map((phase, index) => {
      const isCurrent = index === safeSnapshot.phaseIndex && !isCompleted;
      const isDone = isCompleted || index < safeSnapshot.phaseIndex;
      return `
        <li
          class="micro-break__phase-item ${isCurrent ? 'is-active' : ''} ${isDone ? 'is-done' : ''}"
          data-phase-index="${index}"
        >
          <div class="micro-break__phase-meta">
            <span class="micro-break__phase-range">${phase.range}s</span>
            <span class="micro-break__phase-title">${phase.title}</span>
            ${
              isCurrent
                ? `<span class="micro-break__phase-tag">${t('reflection.microBreak.activeMarker')}</span>`
                : ''
            }
          </div>
          <p class="micro-break__phase-text">${phase.guidance}</p>
        </li>
      `;
    })
    .join('');

  return `
    <section
      id="micro-break-section"
      class="micro-break-card ${isRunning ? 'is-running' : ''} ${isCompleted ? 'is-completed' : ''}"
      aria-labelledby="micro-break-heading"
    >
      <div class="micro-break__header">
        <span class="summary-card__eyebrow">${t('reflection.microBreak.eyebrow')}</span>
        <h2 id="micro-break-heading" class="micro-break__title">
          ${t('reflection.microBreak.heading')}
        </h2>
        <p class="micro-break__lead">${t('reflection.microBreak.lead')}</p>
      </div>

      <div class="micro-break__layout">
        <div class="micro-break__visual">
          <div class="micro-break__ring-wrap">
            <div class="micro-break__halo" aria-hidden="true"></div>
            <svg
              class="micro-break__ring"
              viewBox="0 0 140 140"
              width="140"
              height="140"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                class="micro-break__ring-track"
                cx="70"
                cy="70"
                r="${RING_RADIUS}"
                fill="none"
                stroke="#d9e1dd"
                stroke-width="8"
              />
              <circle
                id="micro-break-ring-progress"
                class="micro-break__ring-progress"
                cx="70"
                cy="70"
                r="${RING_RADIUS}"
                fill="none"
                stroke="#2c5e56"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="${MICRO_BREAK_RING_CIRCUMFERENCE}"
                stroke-dashoffset="${safeSnapshot.dashOffset}"
                transform="rotate(-90 70 70)"
              />
            </svg>
            <div class="micro-break__clock">
              <span
                id="micro-break-time"
                class="micro-break__time"
                aria-label="${t('reflection.microBreak.timeAria')}"
              >${safeSnapshot.formattedTime}</span>
              <span
                id="micro-break-status"
                class="micro-break__status-badge micro-break__status-badge--${safeSnapshot.status}"
              >${statusLabel}</span>
            </div>
          </div>

          <div
            id="micro-break-progressbar"
            class="progress-bar micro-break__bar"
            role="progressbar"
            aria-label="${t('reflection.microBreak.progressLabel')}"
            aria-valuemin="0"
            aria-valuemax="${MICRO_BREAK_DURATION_SECONDS}"
            aria-valuenow="${safeSnapshot.elapsedSeconds}"
          >
            <div
              id="micro-break-bar-fill"
              class="progress-bar__fill"
              style="width: ${Math.round((safeSnapshot.elapsedSeconds / MICRO_BREAK_DURATION_SECONDS) * 100)}%"
            ></div>
          </div>
        </div>

        <div class="micro-break__body">
          <div class="micro-break__active-guide" id="micro-break-active-guide">
            <span id="micro-break-phase-badge" class="micro-break__phase-badge">
              ${t('reflection.microBreak.phaseBadge', {
                number: safeSnapshot.phaseNumber,
                range: activePhase.range,
              })}
            </span>
            <p id="micro-break-phase-guidance" class="micro-break__guidance-text">
              ${activePhase.guidance}
            </p>
          </div>

          <div
            id="micro-break-complete-msg"
            class="micro-break__complete-banner ${isCompleted ? 'is-visible' : ''}"
            ${isCompleted ? '' : 'hidden'}
          >
            ${t('reflection.microBreak.completionMessage')}
          </div>

          <div
            class="micro-break__controls"
            role="group"
            aria-label="${t('reflection.microBreak.controlsLabel')}"
          >
            <button
              type="button"
              id="micro-break-start-btn"
              class="btn-primary micro-break__btn"
              ${isRunning ? 'disabled' : ''}
            >
              ${startLabel}
            </button>
            <button
              type="button"
              id="micro-break-pause-btn"
              class="btn-secondary micro-break__btn"
              ${isRunning ? '' : 'disabled'}
            >
              ${t('reflection.microBreak.pauseButton')}
            </button>
            <button
              type="button"
              id="micro-break-reset-btn"
              class="btn-ghost micro-break__btn"
            >
              ${t('reflection.microBreak.resetButton')}
            </button>
          </div>

          <div
            id="micro-break-live"
            class="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          ></div>
        </div>
      </div>

      <ol class="micro-break__phases" id="micro-break-phases-list">
        ${phaseListMarkup}
      </ol>

      <p class="micro-break__reference-note">
        ${t('reflection.microBreak.referenceNoteBefore')}${refsText}${t('reflection.microBreak.referenceNoteAfter')}
      </p>
    </section>
  `;
}
