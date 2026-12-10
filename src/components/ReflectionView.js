import {
  ANSWER_OPTIONS,
  MAX_TOTAL_SCORE,
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
} from '../data/reflectionItems.js';
import { t } from '../i18n/i18n.js';
import { getPsychoeducationRecommendation } from '../logic/recommendation.js';
import { ActionPlanBuilder, PrintReportAppendix } from './ActionPlanBuilder.js';
import { DimensionChart } from './DimensionChart.js';
import { MicroBreakTimer } from './MicroBreakTimer.js';
import { PsychoeducationSection } from './PsychoeducationSection.js';
import { SiteFooter, SiteHeader } from './SiteChrome.js';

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
 * Membentuk pesan validasi pengisian sesuai jumlah butir tersisa dan bahasa aktif.
 *
 * @param {number} remainingCount
 * @returns {string}
 */
export function formatValidationMissingMessage(remainingCount) {
  const key =
    remainingCount === 1
      ? 'reflection.validation.missingSingle'
      : 'reflection.validation.missingPlural';
  return t(key, { count: remainingCount });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeHtmlTags(value) {
  return String(value ?? '')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

  const canonicalZone = REFLECTION_ZONES.find((zone) => zone.id === result.zone.id) || null;
  const safeZoneClass = canonicalZone ? ` summary-card--${canonicalZone.id}` : '';
  const zoneLabel = canonicalZone
    ? escapeHtmlTags(t(`reflection.zones.${canonicalZone.id}.label`))
    : escapeHtml(result.zone.label ?? '');
  const zoneDescription = canonicalZone
    ? escapeHtmlTags(t(`reflection.zones.${canonicalZone.id}.description`))
    : escapeHtml(result.zone.description ?? '');
  const safeTotalScore = escapeHtml(result.totalScore);
  const safeRangeLabel = escapeHtml(result.zone.rangeLabel ?? '');

  return `
    <header class="print-only-header">
      <p class="print-only-header__sub">${t('common.print.reportSubtitle')}</p>
      <h1 class="print-only-header__title">${t('common.print.reportTitle')}</h1>
    </header>

    <section
      id="reflection-summary"
      class="summary-card${safeZoneClass}"
      aria-labelledby="summary-heading"
    >
      <div class="summary-card__top">
        <span class="summary-card__eyebrow">${t('reflection.summary.eyebrow')}</span>
        <h2 id="summary-heading" class="summary-card__title" tabindex="-1">
          ${t('reflection.summary.heading')}
        </h2>
      </div>

      <div class="summary-metrics">
        <div class="summary-metric">
          <span class="summary-metric__label">${t('reflection.summary.totalScoreLabel')}</span>
          <p class="summary-metric__value" id="summary-total-score">
            <span class="summary-metric__number">${safeTotalScore}</span>
            <span class="summary-metric__max">
              ${t('reflection.summary.ofMax', { max: MAX_TOTAL_SCORE })}
            </span>
          </p>
        </div>

        <div class="summary-metric summary-metric--zone">
          <span class="summary-metric__label">${t('reflection.summary.zoneLabel')}</span>
          <p class="summary-zone__label" id="summary-zone-label">${zoneLabel}</p>
          <p class="summary-zone__range" id="summary-zone-range">
            ${escapeHtmlTags(t('reflection.summary.zoneRange', { range: safeRangeLabel }))}
          </p>
        </div>
      </div>

      <div class="summary-explanation">
        <p class="summary-explanation__text">${zoneDescription}</p>
        <p class="summary-explanation__note">${t('reflection.methodologyNote')}</p>
      </div>

      <div class="summary-dimensions">
        ${DimensionChart(result)}
      </div>

      <div class="summary-card__actions">
        <button
          type="button"
          id="summary-print-btn"
          class="btn-primary"
          data-action="print-report"
          aria-label="${escapeHtml(t('common.print.buttonAria'))}"
        >
          ${t('common.print.buttonLabel')}
        </button>
        <button
          type="button"
          id="summary-share-btn"
          class="btn-secondary"
          data-action="share-platform"
          data-share-scope="summary"
          aria-label="${escapeHtml(t('common.share.buttonAria'))}"
        >
          ${t('common.share.buttonLabel')}
        </button>
        <button type="button" id="reset-reflection-btn" class="btn-secondary">
          ${t('reflection.summary.resetButton')}
        </button>
        <button type="button" id="summary-home-btn" class="btn-ghost" data-action="go-home">
          ${t('common.actions.backToHome')}
        </button>
      </div>

      <div
        id="summary-share-feedback"
        class="share-feedback"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      ></div>
      <div id="summary-share-manual" class="share-manual-box" hidden>
        <label class="share-manual-box__label" for="summary-share-input">
          ${t('common.share.manualLabel')}
        </label>
        <input
          type="text"
          id="summary-share-input"
          class="share-manual-input"
          readonly
          value=""
        />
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
 *   previewZoneId?: string | null,
 *   unansweredErrorIds?: string[],
 *   soundEnabled?: boolean,
 *   timerSnapshot?: object | null,
 *   actionPlanState?: { selectedIds?: readonly string[], feedbackCode?: string | null } | null
 * }} [options]
 * @returns {string} Markup HTML5 semantik untuk halaman refleksi mandiri.
 */
export function ReflectionView({
  answers = {},
  result = null,
  recommendation = null,
  previewZoneId = null,
  unansweredErrorIds = [],
  soundEnabled = false,
  timerSnapshot = null,
  actionPlanState = null,
} = {}) {
  const totalItems = REFLECTION_ITEMS.length;
  const answeredCount = countAnsweredItems(answers);
  const progressWidth = Math.round((answeredCount / totalItems) * 100);
  const progressCountText = t('reflection.progress.countText', {
    answered: answeredCount,
    total: totalItems,
  });
  const effectiveRecommendation =
    result && result.isComplete
      ? recommendation || getPsychoeducationRecommendation(result)
      : null;

  const errorIdSet = new Set(Array.isArray(unansweredErrorIds) ? unansweredErrorIds : []);
  const hasValidationNotice = errorIdSet.size > 0;
  const validationMessage = hasValidationNotice
    ? formatValidationMissingMessage(errorIdSet.size)
    : '';

  let questionCounter = 0;

  const dimensionGroupsMarkup = REFLECTION_DIMENSIONS.map((dimension, groupIndex) => {
    const dimensionItems = REFLECTION_ITEMS.filter((item) => item.dimensionId === dimension.id);
    const dimensionLabel = t(`reflection.dimensions.${dimension.id}.label`);

    const itemsMarkup = dimensionItems
      .map((item) => {
        questionCounter += 1;
        const selectedValue = answers[item.id];
        const isUnansweredError = errorIdSet.has(item.id);
        const itemStatement = t(`reflection.items.${item.id}`);

        const optionsMarkup = ANSWER_OPTIONS.map((option) => {
          const isChecked = selectedValue === option.value;
          const optionLabel = t(`reflection.answerOptions.${option.value}`);
          return `
            <label class="option-choice ${isChecked ? 'is-selected' : ''}">
              <input
                type="radio"
                class="option-choice__input"
                name="${item.id}"
                value="${option.value}"
                ${isChecked ? 'checked' : ''}
              />
              <span class="option-choice__label">${optionLabel}</span>
            </label>
          `;
        }).join('');

        return `
          <fieldset
            class="question-card ${isUnansweredError ? 'is-unanswered' : ''}"
            id="question-${item.id}"
            data-item-id="${item.id}"
          >
            <legend class="question-card__legend">
              <span class="question-card__number">${questionCounter}.</span>
              <span class="question-card__statement">${itemStatement}</span>
            </legend>
            <div class="options-grid">
              ${optionsMarkup}
            </div>
            <p
              class="question-card__error"
              id="error-${item.id}"
              aria-hidden="${isUnansweredError ? 'false' : 'true'}"
            >
              ${t('reflection.itemError')}
            </p>
          </fieldset>
        `;
      })
      .join('');

    return `
      <section class="dimension-group" aria-labelledby="dimension-heading-${dimension.id}">
        <div class="dimension-group__header">
          <span class="dimension-group__tag">
            ${t('reflection.dimensionTag', { index: groupIndex + 1 })}
          </span>
          <div class="dimension-group__title-row">
            <h2 id="dimension-heading-${dimension.id}" class="dimension-group__title">
              ${dimensionLabel}
            </h2>
            <span class="dimension-group__count">
              ${t('reflection.dimensionItemCount', { count: dimensionItems.length })}
            </span>
          </div>
        </div>
        <div class="dimension-group__items">
          ${itemsMarkup}
        </div>
      </section>
    `;
  }).join('');

  const safeActionPlan = actionPlanState || { selectedIds: [], feedbackCode: null };
  const hasCompleteResult = Boolean(result && result.isComplete);
  const hasAvailableRecommendation = Boolean(
    effectiveRecommendation && effectiveRecommendation.isAvailable,
  );

  return `
    <div class="page-shell">
      ${SiteHeader({ activeView: 'reflection', soundEnabled })}

      <main id="main-content" class="home-main reflection-main">
        <div class="container reflection-stack">
          <nav class="reflection-nav" aria-label="${t('common.pageNavLabel')}">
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
              <span>${t('common.actions.backToHome')}</span>
            </button>

            <button
              type="button"
              id="reflection-resources-btn"
              class="btn-ghost"
              data-action="go-resources"
            >
              <span>${t('common.actions.resourcesShort')}</span>
            </button>
          </nav>

          <section class="reflection-intro" aria-labelledby="reflection-title">
            <p class="hero-card__eyebrow">${t('reflection.eyebrow')}</p>
            <h1 id="reflection-title" class="reflection-intro__title" tabindex="-1">
              ${t('reflection.title')}
            </h1>
            <p class="reflection-intro__lead">
              ${t('reflection.lead')}
            </p>
            <div class="reflection-notice">
              <p class="reflection-notice__text">
                <strong>${t('reflection.noticePrefix')}</strong> ${t('reflection.noticeText')}
              </p>
            </div>
          </section>

          <section class="progress-card" aria-label="${t('reflection.progress.sectionLabel')}">
            <div class="progress-card__meta">
              <span class="progress-card__label">${t('reflection.progress.title')}</span>
              <span id="progress-text" class="progress-card__count">
                ${progressCountText}
              </span>
            </div>
            <div
              id="progress-bar"
              class="progress-bar"
              role="progressbar"
              aria-label="${t('reflection.progress.barLabel')}"
              aria-valuemin="0"
              aria-valuemax="${totalItems}"
              aria-valuenow="${answeredCount}"
              aria-valuetext="${progressCountText}"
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
              <p class="instruction-banner__text">${t('reflection.timeframeInstruction')}</p>
            </div>

            <div class="dimensions-stack">
              ${dimensionGroupsMarkup}
            </div>

            <div class="form-footer-card">
              <div
                id="validation-feedback"
                class="validation-notice ${hasValidationNotice ? 'is-visible' : ''}"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >${validationMessage}</div>

              <div class="form-footer-card__actions">
                <button type="submit" id="submit-reflection-btn" class="btn-primary">
                  ${t('reflection.submitButton')}
                </button>
              </div>
            </div>
          </form>

          <div id="reflection-summary-slot" aria-live="polite">
            ${ScoreSummaryCard(result)}
          </div>

          <div id="micro-break-slot">
            ${hasCompleteResult ? MicroBreakTimer(timerSnapshot) : ''}
          </div>

          <div id="psychoeducation-slot">
            ${PsychoeducationSection({
              recommendation: effectiveRecommendation,
              previewZoneId,
            })}
          </div>

          <div id="action-plan-slot">
            ${
              hasAvailableRecommendation
                ? `${ActionPlanBuilder({
                    recommendation: effectiveRecommendation,
                    selectedIds: safeActionPlan.selectedIds,
                    feedbackCode: safeActionPlan.feedbackCode,
                  })}${PrintReportAppendix({
                    recommendation: effectiveRecommendation,
                    selectedIds: safeActionPlan.selectedIds,
                  })}`
                : ''
            }
          </div>
        </div>
      </main>

      ${SiteFooter()}
    </div>
  `;
}
