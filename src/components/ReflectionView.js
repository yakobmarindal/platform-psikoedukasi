import {
  ANSWER_OPTIONS,
  MAX_TOTAL_SCORE,
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_METHODOLOGY_NOTE,
  REFLECTION_TIMEFRAME_INSTRUCTION,
} from '../data/reflectionItems.js';
import { getPsychoeducationRecommendation } from '../logic/recommendation.js';
import { PsychoeducationSection } from './PsychoeducationSection.js';

/**
 * Menghitung jumlah jawaban valid yang sudah tersimpan pada state memori.
 *
 * @param {Record<string, number>} answers
 * @returns {number}
 */
function countAnsweredItems(answers) {
  if (!answers || typeof answers !== 'object') {
    return 0;
  }

  return REFLECTION_ITEMS.reduce((count, item) => {
    const value = answers[item.id];
    const isValid =
      typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 3;
    return isValid ? count + 1 : count;
  }, 0);
}

/**
 * Merender kartu Ringkasan Skor Refleksi (hanya bila hasil lengkap dan valid).
 *
 * @param {object | null} result Keluaran dari calculateReflectionScore().
 * @returns {string}
 */
export function ScoreSummaryCard(result) {
  if (!result || !result.isComplete || !result.zone || !result.dimensionScores) {
    return '';
  }

  const dimensionCardsMarkup = REFLECTION_DIMENSIONS.map((dimension) => {
    const subScore = result.dimensionScores[dimension.id];
    const fillPercent = Math.round((subScore / dimension.maxScore) * 100);

    return `
      <li class="dimension-score-item">
        <div class="dimension-score-item__header">
          <span class="dimension-score-item__label">${dimension.label}</span>
          <span class="dimension-score-item__value">${subScore} dari ${dimension.maxScore}</span>
        </div>
        <div class="dimension-score-item__track" aria-hidden="true">
          <div class="dimension-score-item__fill" style="width: ${fillPercent}%"></div>
        </div>
      </li>
    `;
  }).join('');

  return `
    <section
      id="reflection-summary"
      class="summary-card summary-card--${result.zone.id}"
      aria-labelledby="summary-heading"
    >
      <div class="summary-card__top">
        <span class="summary-card__eyebrow">Ringkasan Edukatif &middot; Non-Diagnosis</span>
        <h2 id="summary-heading" class="summary-card__title" tabindex="-1">
          Ringkasan Skor Refleksi
        </h2>
      </div>

      <div class="summary-metrics">
        <div class="summary-metric">
          <span class="summary-metric__label">Skor Total</span>
          <p class="summary-metric__value" id="summary-total-score">
            <span class="summary-metric__number">${result.totalScore}</span>
            <span class="summary-metric__max">dari ${MAX_TOTAL_SCORE}</span>
          </p>
        </div>

        <div class="summary-metric summary-metric--zone">
          <span class="summary-metric__label">Zona Refleksi</span>
          <p class="summary-zone__label" id="summary-zone-label">${result.zone.label}</p>
          <p class="summary-zone__range" id="summary-zone-range">
            Rentang skor ${result.zone.rangeLabel}
          </p>
        </div>
      </div>

      <div class="summary-explanation">
        <p class="summary-explanation__text">${result.zone.description}</p>
        <p class="summary-explanation__note">${REFLECTION_METHODOLOGY_NOTE}</p>
      </div>

      <div class="summary-dimensions">
        <div class="summary-dimensions__head">
          <h3 class="summary-dimensions__title">Sub-skor Dimensi</h3>
          <p class="summary-dimensions__hint">
            Rentang tiap dimensi 0&ndash;9 (penjumlahan deskriptif non-klinis).
          </p>
        </div>
        <ul class="dimension-score-list" id="summary-dimension-scores">
          ${dimensionCardsMarkup}
        </ul>
      </div>

      <div class="summary-card__actions">
        <button type="button" id="reset-reflection-btn" class="btn-secondary">
          Ulangi Refleksi
        </button>
        <button type="button" id="summary-home-btn" class="btn-ghost" data-action="go-home">
          Kembali ke Beranda
        </button>
      </div>
    </section>
  `;
}

/**
 * Merender halaman Modul Refleksi Mandiri Interaktif (Fitur Inti #2)
 * beserta bagian Psikoedukasi & Strategi Coping Sesuai Skor (Fitur Inti #3).
 *
 * @param {{
 *   answers?: Record<string, number>,
 *   result?: object | null,
 *   recommendation?: object | null,
 *   previewZoneId?: string | null
 * }} [options]
 * @returns {string} Markup HTML5 semantik untuk halaman refleksi mandiri.
 */
export function ReflectionView({
  answers = {},
  result = null,
  recommendation = null,
  previewZoneId = null,
} = {}) {
  const totalItems = REFLECTION_ITEMS.length;
  const answeredCount = countAnsweredItems(answers);
  const progressWidth = Math.round((answeredCount / totalItems) * 100);
  const effectiveRecommendation =
    result && result.isComplete
      ? recommendation || getPsychoeducationRecommendation(result)
      : null;

  let questionCounter = 0;

  const dimensionGroupsMarkup = REFLECTION_DIMENSIONS.map((dimension, groupIndex) => {
    const dimensionItems = REFLECTION_ITEMS.filter((item) => item.dimensionId === dimension.id);

    const itemsMarkup = dimensionItems
      .map((item) => {
        questionCounter += 1;
        const selectedValue = answers[item.id];

        const optionsMarkup = ANSWER_OPTIONS.map((option) => {
          const isChecked = selectedValue === option.value;
          return `
            <label class="option-choice ${isChecked ? 'is-selected' : ''}">
              <input
                type="radio"
                class="option-choice__input"
                name="${item.id}"
                value="${option.value}"
                ${isChecked ? 'checked' : ''}
              />
              <span class="option-choice__label">${option.label}</span>
            </label>
          `;
        }).join('');

        return `
          <fieldset
            class="question-card"
            id="question-${item.id}"
            data-item-id="${item.id}"
          >
            <legend class="question-card__legend">
              <span class="question-card__number">${questionCounter}.</span>
              <span class="question-card__statement">${item.statement}</span>
            </legend>
            <div class="options-grid">
              ${optionsMarkup}
            </div>
            <p class="question-card__error" id="error-${item.id}" aria-hidden="true">
              Pilih salah satu jawaban untuk pernyataan ini.
            </p>
          </fieldset>
        `;
      })
      .join('');

    return `
      <section class="dimension-group" aria-labelledby="dimension-heading-${dimension.id}">
        <div class="dimension-group__header">
          <span class="dimension-group__tag">Dimensi ${groupIndex + 1}</span>
          <div class="dimension-group__title-row">
            <h2 id="dimension-heading-${dimension.id}" class="dimension-group__title">
              ${dimension.label}
            </h2>
            <span class="dimension-group__count">${dimensionItems.length} pernyataan</span>
          </div>
        </div>
        <div class="dimension-group__items">
          ${itemsMarkup}
        </div>
      </section>
    `;
  }).join('');

  return `
    <div class="page-shell">
      <a class="skip-link" href="#main-content">Langsung ke konten utama</a>

      <header class="site-header">
        <div class="container site-header__inner">
          <div class="brand-mark">
            <span class="brand-mark__icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" focusable="false">
                <path
                  d="M4.5 6.75C4.5 5.78 5.28 5 6.25 5H10.5C11.33 5 12 5.67 12 6.5V19C11.3 18.45 10.42 18.15 9.5 18.15H6.25C5.28 18.15 4.5 17.37 4.5 16.4V6.75Z"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.5 6.75C19.5 5.78 18.72 5 17.75 5H13.5C12.67 5 12 5.67 12 6.5V19C12.7 18.45 13.58 18.15 14.5 18.15H17.75C18.72 18.15 19.5 17.37 19.5 16.4V6.75Z"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <div class="brand-mark__text">
              <span class="brand-mark__name">Platform Psikoedukasi Mahasiswa</span>
              <span class="brand-mark__sub">Stres &amp; Burnout Akademik</span>
            </div>
          </div>

          <nav class="site-nav" aria-label="Navigasi utama">
            <button type="button" class="site-nav__btn" data-nav-view="home">
              Beranda
            </button>
            <button
              type="button"
              class="site-nav__btn is-active"
              data-nav-view="reflection"
              aria-current="page"
            >
              Refleksi Mandiri
            </button>
            <button type="button" class="site-nav__btn" data-nav-view="resources">
              Rujukan &amp; Bantuan
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" class="home-main reflection-main">
        <div class="container reflection-stack">
          <nav class="reflection-nav" aria-label="Navigasi halaman">
            <button type="button" id="back-home-btn" class="btn-ghost" data-action="go-home">
              <svg
                class="btn-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>Kembali ke Beranda</span>
            </button>

            <button
              type="button"
              id="reflection-resources-btn"
              class="btn-ghost"
              data-action="go-resources"
            >
              <span>Rujukan &amp; Bantuan</span>
            </button>
          </nav>

          <section class="reflection-intro" aria-labelledby="reflection-title">
            <p class="hero-card__eyebrow">Refleksi Edukatif &middot; Non-Diagnosis</p>
            <h1 id="reflection-title" class="reflection-intro__title" tabindex="-1">
              Refleksi Mandiri
            </h1>
            <p class="reflection-intro__lead">
              Luangkan waktu sejenak untuk mengenali pengalaman Anda terkait tuntutan akademik
              selama dua minggu terakhir.
            </p>
            <div class="reflection-notice">
              <p class="reflection-notice__text">
                <strong>Catatan Non-Diagnosis:</strong> Modul ini adalah sarana refleksi mandiri
                edukatif, bukan alat diagnosis psikologis, bukan instrumen psikometri terstandar,
                dan bukan pengganti pemeriksaan tenaga profesional.
              </p>
            </div>
          </section>

          <section class="progress-card" aria-label="Progres pengisian refleksi">
            <div class="progress-card__meta">
              <span class="progress-card__label">Progres Pengisian</span>
              <span id="progress-text" class="progress-card__count">
                ${answeredCount} dari ${totalItems} butir terjawab
              </span>
            </div>
            <div
              id="progress-bar"
              class="progress-bar"
              role="progressbar"
              aria-label="Progres pengisian refleksi mandiri"
              aria-valuemin="0"
              aria-valuemax="${totalItems}"
              aria-valuenow="${answeredCount}"
              aria-valuetext="${answeredCount} dari ${totalItems} butir terjawab"
            >
              <div
                id="progress-bar-fill"
                class="progress-bar__fill"
                style="width: ${progressWidth}%"
              ></div>
            </div>
          </section>

          <form id="reflection-form" class="reflection-form" novalidate>
            <div class="instruction-banner">
              <p class="instruction-banner__text">${REFLECTION_TIMEFRAME_INSTRUCTION}</p>
            </div>

            <div class="dimensions-stack">
              ${dimensionGroupsMarkup}
            </div>

            <div class="form-footer-card">
              <div
                id="validation-feedback"
                class="validation-notice"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              ></div>

              <div class="form-footer-card__actions">
                <button type="submit" id="submit-reflection-btn" class="btn-primary">
                  Lihat Ringkasan Skor
                </button>
              </div>
            </div>
          </form>

          <div id="reflection-summary-slot" aria-live="polite">
            ${ScoreSummaryCard(result)}
          </div>

          <div id="psychoeducation-slot">
            ${PsychoeducationSection({
              recommendation: effectiveRecommendation,
              previewZoneId,
            })}
          </div>
        </div>
      </main>

      <footer class="site-footer">
        <div class="container">
          <p class="site-footer__text">
            Platform Asesmen Mandiri &amp; Psikoedukasi Interaktif &middot; Fokus Awal: Stres dan
            Burnout Akademik Mahasiswa
          </p>
        </div>
      </footer>
    </div>
  `;
}
