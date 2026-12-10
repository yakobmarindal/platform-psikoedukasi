/**
 * Komponen Penyusun Rencana Pemulihan 72 Jam & Lampiran Cetak APA 7 (Fitur #6 — Kelompok 4).
 *
 * Ketentuan:
 * - Memakai strategi coping langsung dari kartu psikoedukasi Fitur #3 berdasarkan ID kanonis.
 * - Mengizinkan 1–3 strategi tanpa duplikasi; pilihan ke-4 ditolak dengan pesan jelas.
 * - Menggunakan tombol toggle dengan aria-pressed (bukan radio/checkbox) agar konsisten
 *   dengan pola komponen lain dan aman untuk seluruh pengujian semantik.
 * - Lampiran cetak menampilkan disclaimer non-diagnosis dan daftar pustaka APA 7 relevan.
 */

import { getTranslations, t } from '../i18n/i18n.js';
import {
  ACTION_PLAN_MAX_STRATEGIES,
  ACTION_PLAN_MIN_STRATEGIES,
  ACTION_PLAN_STATUS,
  buildActionPlanSummary,
  collectRelevantPrintReferences,
} from '../logic/actionPlan.js';
import { renderApa7ReferenceHtml } from './ResourcesView.js';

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

function resolveLocalizedStrategy(strategy) {
  const dict = getTranslations();
  if (strategy.sourceType === 'zone') {
    const localizedCard = dict.psychoeducation.zoneCards[strategy.sourceId];
    const localized = localizedCard && localizedCard.strategies[strategy.id];
    if (localized) {
      return {
        ...strategy,
        title: localized.title,
        explanation: localized.explanation,
        practicalSteps: localized.practicalSteps,
        sourceTag: t('reflection.actionPlan.sourceZoneTag'),
      };
    }
  } else if (strategy.sourceType === 'dimension') {
    const localizedPkg = dict.psychoeducation.dimensionPackages[strategy.sourceId];
    const localized = localizedPkg && localizedPkg.strategies[strategy.id];
    if (localized) {
      return {
        ...strategy,
        title: localized.title,
        explanation: localized.explanation,
        practicalSteps: localized.practicalSteps,
        sourceTag: t('reflection.actionPlan.sourceDimensionTag', {
          dimension: t(`reflection.dimensions.${strategy.sourceId}.label`),
        }),
      };
    }
  }

  return {
    ...strategy,
    sourceTag: t('reflection.actionPlan.sourceZoneTag'),
  };
}

function formatActionPlanFeedback(feedbackCode, count) {
  if (!feedbackCode) {
    return '';
  }

  if (feedbackCode === ACTION_PLAN_STATUS.ADDED) {
    return t('reflection.actionPlan.feedback.added', {
      count,
      max: ACTION_PLAN_MAX_STRATEGIES,
    });
  }
  if (feedbackCode === ACTION_PLAN_STATUS.REMOVED) {
    return t('reflection.actionPlan.feedback.removed', {
      count,
      max: ACTION_PLAN_MAX_STRATEGIES,
    });
  }
  if (feedbackCode === ACTION_PLAN_STATUS.LIMIT_REACHED) {
    return t('reflection.actionPlan.feedback.limitReached');
  }
  if (feedbackCode === ACTION_PLAN_STATUS.INVALID_STRATEGY) {
    return t('reflection.actionPlan.feedback.invalidStrategy');
  }
  if (feedbackCode === 'CLEARED') {
    return t('reflection.actionPlan.feedback.cleared');
  }

  return '';
}

/**
 * Merender Penyusun Rencana Pemulihan 72 Jam dan Kartu Rencana Pribadi.
 *
 * @param {{
 *   recommendation?: object | null,
 *   selectedIds?: readonly string[],
 *   feedbackCode?: string | null
 * }} [options]
 * @returns {string}
 */
export function ActionPlanBuilder({
  recommendation = null,
  selectedIds = [],
  feedbackCode = null,
} = {}) {
  if (!recommendation || !recommendation.isAvailable) {
    return '';
  }

  const summary = buildActionPlanSummary({ selectedIds, recommendation });
  const localizedAvailable = summary.availableStrategies.map(resolveLocalizedStrategy);
  const localizedSelected = summary.selectedStrategies.map(resolveLocalizedStrategy);
  const selectedIdSet = new Set(summary.selectedIds);

  const counterText = t('reflection.actionPlan.counterText', {
    count: summary.count,
    max: ACTION_PLAN_MAX_STRATEGIES,
  });

  const feedbackMessage = formatActionPlanFeedback(feedbackCode, summary.count);
  const isErrorFeedback =
    feedbackCode === ACTION_PLAN_STATUS.LIMIT_REACHED ||
    feedbackCode === ACTION_PLAN_STATUS.INVALID_STRATEGY;

  const pickerButtonsMarkup = localizedAvailable
    .map((strategy) => {
      const isSelected = selectedIdSet.has(strategy.id);
      const safeStrategyId = escapeHtml(strategy.id);
      const stateLabel = isSelected
        ? t('reflection.actionPlan.selectedAction')
        : t('reflection.actionPlan.selectAction');

      return `
        <button
          type="button"
          class="plan-picker-item ${isSelected ? 'is-selected' : ''} ${summary.isFull && !isSelected ? 'is-at-limit' : ''}"
          data-action="toggle-plan-strategy"
          data-strategy-id="${safeStrategyId}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <span class="plan-picker-item__top">
            <span class="plan-picker-item__source">${escapeHtmlTags(strategy.sourceTag)}</span>
            <span class="plan-picker-item__badge">${escapeHtmlTags(stateLabel)}</span>
          </span>
          <span class="plan-picker-item__title">${escapeHtmlTags(strategy.title)}</span>
          <span class="plan-picker-item__desc">${escapeHtmlTags(strategy.explanation)}</span>
        </button>
      `;
    })
    .join('');

  const dict = getTranslations();
  const guideItemsMarkup = dict.reflection.actionPlan.card.guideItems
    .map((item) => `<li class="action-plan-guide__item">${escapeHtmlTags(item)}</li>`)
    .join('');

  const selectedListMarkup =
    localizedSelected.length > 0
      ? `
        <ol class="plan-selected-list" id="action-plan-selected-list">
          ${localizedSelected
            .map((strategy, index) => {
              const safeStrategyId = escapeHtml(strategy.id);
              const removeAria = escapeHtml(
                t('reflection.actionPlan.removeButtonAria', {
                  title: strategy.title,
                }),
              );
              return `
                <li class="plan-selected-item" data-selected-strategy-id="${safeStrategyId}">
                  <div class="plan-selected-item__header">
                    <div class="plan-selected-item__title-wrap">
                      <span class="strategy-item__index" aria-hidden="true">${index + 1}</span>
                      <div>
                        <span class="plan-selected-item__source">${escapeHtmlTags(strategy.sourceTag)}</span>
                        <h4 class="plan-selected-item__title">${escapeHtmlTags(strategy.title)}</h4>
                      </div>
                    </div>
                    <button
                      type="button"
                      class="btn-ghost plan-selected-item__remove"
                      data-action="remove-plan-strategy"
                      data-strategy-id="${safeStrategyId}"
                      aria-label="${removeAria}"
                    >
                      ${escapeHtmlTags(t('reflection.actionPlan.removeButton'))}
                    </button>
                  </div>
                  <p class="plan-selected-item__desc">${escapeHtmlTags(strategy.explanation)}</p>
                  <ul class="strategy-steps">
                    ${strategy.practicalSteps
                      .map((step) => `<li class="strategy-steps__item">${escapeHtmlTags(step)}</li>`)
                      .join('')}
                  </ul>
                </li>
              `;
            })
            .join('')}
        </ol>
      `
      : `
        <div class="action-plan-empty" id="action-plan-empty-state">
          <div class="action-plan-empty__screen">
            <p class="action-plan-empty__title">${t('reflection.actionPlan.card.emptyTitle')}</p>
            <p class="action-plan-empty__text">${t('reflection.actionPlan.card.emptyText')}</p>
          </div>
          <p class="action-plan-empty__print" id="action-plan-empty-print-note">
            ${t('reflection.actionPlan.card.emptyPrintNote')}
          </p>
        </div>
      `;

  return `
    <section
      id="action-plan-section"
      class="action-plan-section"
      aria-labelledby="action-plan-heading"
    >
      <div class="action-plan-picker">
        <div class="action-plan-picker__header">
          <div>
            <span class="hero-card__eyebrow">${t('reflection.actionPlan.eyebrow')}</span>
            <h2 id="action-plan-heading" class="psycho-section__title" tabindex="-1">
              ${t('reflection.actionPlan.heading')}
            </h2>
            <p class="action-plan-picker__lead">${t('reflection.actionPlan.lead')}</p>
          </div>
          <div class="action-plan-counter-wrap">
            <span id="action-plan-counter" class="action-plan-counter">${counterText}</span>
            <span class="action-plan-range-hint">
              ${t('reflection.actionPlan.rangeHint', {
                min: ACTION_PLAN_MIN_STRATEGIES,
                max: ACTION_PLAN_MAX_STRATEGIES,
              })}
            </span>
          </div>
        </div>

        <div
          id="action-plan-feedback"
          class="action-plan-feedback ${feedbackMessage ? 'is-visible' : ''} ${isErrorFeedback ? 'is-error' : ''}"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >${escapeHtml(feedbackMessage)}</div>

        <div
          class="plan-picker-list"
          role="group"
          aria-label="${t('reflection.actionPlan.pickerGroupLabel')}"
        >
          ${pickerButtonsMarkup}
        </div>
      </div>

      <article
        id="action-plan-card"
        class="action-plan-card"
        aria-labelledby="action-plan-card-title"
      >
        <div class="action-plan-card__top">
          <span class="zone-status-badge zone-status-badge--primary">
            ${t('reflection.actionPlan.card.timeframeBadge')}
          </span>
          <span class="action-plan-card__count-tag">${counterText}</span>
        </div>

        <h3 id="action-plan-card-title" class="action-plan-card__title">
          ${t('reflection.actionPlan.card.title')}
        </h3>

        <p class="action-plan-card__disclaimer">
          ${t('reflection.actionPlan.card.disclaimer')}
        </p>

        ${selectedListMarkup}

        <div class="action-plan-guide">
          <h4 class="action-plan-guide__title">
            ${t('reflection.actionPlan.card.guideHeading')}
          </h4>
          <ul class="action-plan-guide__list">
            ${guideItemsMarkup}
          </ul>
        </div>

        <div class="action-plan-card__actions">
          <button
            type="button"
            id="print-report-btn"
            class="btn-primary"
            data-action="print-report"
            aria-label="${t('common.print.buttonAria')}"
          >
            ${t('common.print.buttonLabel')}
          </button>

          ${
            summary.count > 0
              ? `
                <button
                  type="button"
                  id="clear-plan-btn"
                  class="btn-ghost"
                  data-action="clear-action-plan"
                >
                  ${t('reflection.actionPlan.clearButton')}
                </button>
              `
              : ''
          }
        </div>

        <p class="action-plan-print-hint">${t('common.print.dialogHint')}</p>
      </article>
    </section>
  `;
}

/**
 * Merender lampiran khusus cetak (Disclaimer Non-Diagnosis + Daftar Pustaka APA 7 Relevan).
 * Disembunyikan di layar dan hanya tampil pada @media print.
 *
 * @param {{ recommendation?: object | null, selectedIds?: readonly string[] }} [options]
 * @returns {string}
 */
export function PrintReportAppendix({ recommendation = null, selectedIds = [] } = {}) {
  if (!recommendation || !recommendation.isAvailable) {
    return '';
  }

  const summary = buildActionPlanSummary({ selectedIds, recommendation });
  const relevantReferences = collectRelevantPrintReferences({
    recommendation,
    selectedStrategies: summary.selectedStrategies,
  });

  const refsListMarkup = relevantReferences
    .map(
      (ref) => `
        <li class="print-apa7-item" data-print-ref-id="${escapeHtml(ref.id)}">
          ${renderApa7ReferenceHtml(ref)}
        </li>
      `,
    )
    .join('');

  return `
    <section class="print-only-section" aria-label="${t('common.print.disclaimerHeading')}">
      <div class="print-disclaimer-box">
        <h2 class="print-section-title">${t('common.print.disclaimerHeading')}</h2>
        <p class="print-section-text">${t('common.print.disclaimerBody')}</p>
      </div>

      <div class="print-bibliography-box">
        <h2 class="print-section-title">${t('common.print.bibliographyHeading')}</h2>
        <p class="print-section-note">${t('common.print.bibliographyNote')}</p>
        <ol class="print-apa7-list">
          ${refsListMarkup}
        </ol>
      </div>
    </section>
  `;
}
