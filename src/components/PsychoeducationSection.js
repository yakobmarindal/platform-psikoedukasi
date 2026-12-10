import { resolveReferencesByIds } from '../data/references.js';
import { getTranslations, t } from '../i18n/i18n.js';
import { getOtherZoneCards, TIE_STATUS } from '../logic/recommendation.js';

const KNOWN_ZONE_MODIFIERS = new Set(['controlled', 'attention', 'high-load']);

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

function sanitizeZoneModifier(zoneId) {
  return KNOWN_ZONE_MODIFIERS.has(zoneId) ? zoneId : '';
}

/**
 * Mengembalikan teks terjemahan untuk kartu zona sambil mempertahankan seluruh
 * ID kanonis, rentang skor, dan referenceIds dari objek asli.
 *
 * @param {object} card
 * @returns {object}
 */
function localizeZoneCard(card) {
  const dict = getTranslations();
  const localizedCard = dict.psychoeducation.zoneCards[card.zoneId];

  if (!localizedCard) {
    return card;
  }

  return {
    ...card,
    zoneLabel: t(`reflection.zones.${card.zoneId}.label`),
    title: localizedCard.title,
    introduction: localizedCard.introduction,
    description: localizedCard.description,
    closingNote: localizedCard.closingNote,
    strategies: card.strategies.map((strategy) => {
      const localizedStrategy = localizedCard.strategies[strategy.id];
      if (!localizedStrategy) {
        return strategy;
      }
      return {
        ...strategy,
        title: localizedStrategy.title,
        explanation: localizedStrategy.explanation,
        practicalSteps: localizedStrategy.practicalSteps,
      };
    }),
  };
}

/**
 * Mengembalikan teks terjemahan untuk paket strategi dimensi sambil mempertahankan
 * seluruh ID kanonis dan referenceIds dari objek asli.
 *
 * @param {object} pkg
 * @returns {object}
 */
function localizeDimensionPackage(pkg) {
  const dict = getTranslations();
  const localizedPkg = dict.psychoeducation.dimensionPackages[pkg.dimensionId];

  if (!localizedPkg) {
    return pkg;
  }

  return {
    ...pkg,
    dimensionLabel: t(`reflection.dimensions.${pkg.dimensionId}.label`),
    title: localizedPkg.title,
    introduction: localizedPkg.introduction,
    strategies: pkg.strategies.map((strategy) => {
      const localizedStrategy = localizedPkg.strategies[strategy.id];
      if (!localizedStrategy) {
        return strategy;
      }
      return {
        ...strategy,
        title: localizedStrategy.title,
        explanation: localizedStrategy.explanation,
        practicalSteps: localizedStrategy.practicalSteps,
      };
    }),
  };
}

/**
 * Merender sitasi inline APA 7 yang sumber teksnya berasal langsung dari
 * properti inlineCitation pada src/data/references.js, sekaligus menautkan
 * tiap sitasi ke entri Daftar Pustaka pada ResourcesView.
 *
 * @param {readonly string[] | undefined} referenceIds
 * @returns {string}
 */
function renderInlineCitationMarkup(referenceIds) {
  const refs = resolveReferencesByIds(referenceIds);
  if (refs.length === 0) {
    return '';
  }

  if (refs.length === 1) {
    const ref = refs[0];
    const safeId = escapeHtml(ref.id);
    const ariaLabel = escapeHtml(
      t('psychoeducation.inlineCitationAria', { citation: ref.inlineCitation }),
    );
    return `<span class="inline-citation"><a class="inline-citation__link" href="#ref-${safeId}" data-action="open-reference" data-ref-id="${safeId}" aria-label="${ariaLabel}">${escapeHtmlTags(ref.inlineCitation)}</a></span>`;
  }

  const linkedParts = refs
    .map((ref) => {
      const safeId = escapeHtml(ref.id);
      const innerLabel = escapeHtmlTags(ref.inlineCitation.replace(/^\(|\)$/g, ''));
      const ariaLabel = escapeHtml(
        t('psychoeducation.inlineCitationAria', { citation: ref.inlineCitation }),
      );
      return `<a class="inline-citation__link" href="#ref-${safeId}" data-action="open-reference" data-ref-id="${safeId}" aria-label="${ariaLabel}">${innerLabel}</a>`;
    })
    .join('; ');

  return `<span class="inline-citation">(${linkedParts})</span>`;
}

/**
 * Menyisipkan sitasi inline APA 7 tepat di akhir kalimat klaim yang didukung
 * (sebelum tanda titik penutup sesuai konvensi APA 7).
 *
 * @param {string} text
 * @param {readonly string[] | undefined} referenceIds
 * @returns {string}
 */
function formatTextWithInlineCitations(text, referenceIds) {
  const safeText = escapeHtmlTags(text);
  const citationMarkup = renderInlineCitationMarkup(referenceIds);
  if (!citationMarkup) {
    return safeText;
  }

  const trimmed = safeText.trim();
  if (trimmed.endsWith('.')) {
    return `${trimmed.slice(0, -1)} ${citationMarkup}.`;
  }

  return `${trimmed} ${citationMarkup}`;
}

/**
 * Merender kotak navigasi menuju halaman Rujukan Ilmiah APA 7 & Layanan Bantuan (Fitur #4).
 *
 * @returns {string}
 */
function renderResourcesCallout() {
  return `
    <aside
      id="psycho-resources-callout"
      class="resources-callout"
      aria-labelledby="psycho-resources-callout-heading"
    >
      <div class="resources-callout__body">
        <span class="resources-callout__eyebrow">${t('psychoeducation.resourcesCallout.eyebrow')}</span>
        <h3 id="psycho-resources-callout-heading" class="resources-callout__title">
          ${t('psychoeducation.resourcesCallout.heading')}
        </h3>
        <p class="resources-callout__text">
          ${t('psychoeducation.resourcesCallout.text')}
        </p>
      </div>
      <div class="resources-callout__actions">
        <button
          type="button"
          id="psycho-resources-btn"
          class="btn-secondary"
          data-action="go-resources"
        >
          ${t('psychoeducation.resourcesCallout.button')}
        </button>
      </div>
    </aside>
  `;
}

/**
 * Merender daftar strategi praktis beserta langkah penerapannya dan sitasi inline APA 7.
 *
 * @param {Array<{ id: string, title: string, explanation: string, referenceIds?: readonly string[], practicalSteps: string[] }>} strategies
 * @param {'h4' | 'h5'} headingTag
 * @returns {string}
 */
function renderStrategiesList(strategies, headingTag = 'h4') {
  const safeTag = headingTag === 'h5' ? 'h5' : 'h4';
  return `
    <ol class="strategy-list">
      ${strategies
        .map(
          (strategy, index) => `
            <li class="strategy-item">
              <div class="strategy-item__head">
                <span class="strategy-item__index" aria-hidden="true">${index + 1}</span>
                <${safeTag} class="strategy-item__title">${escapeHtmlTags(strategy.title)}</${safeTag}>
              </div>
              <p class="strategy-item__explanation">
                ${formatTextWithInlineCitations(strategy.explanation, strategy.referenceIds)}
              </p>
              <div class="strategy-steps-block">
                <p class="strategy-steps-block__label">${escapeHtmlTags(t('psychoeducation.practicalStepsLabel'))}</p>
                <ul class="strategy-steps">
                  ${strategy.practicalSteps
                    .map((step) => `<li class="strategy-steps__item">${escapeHtmlTags(step)}</li>`)
                    .join('')}
                </ul>
              </div>
            </li>
          `,
        )
        .join('')}
    </ol>
  `;
}

/**
 * Merender kartu peninjauan zona lain sebagai bahan bacaan tambahan.
 * Kartu ini tidak menggantikan kartu zona utama dan tidak mengubah skor pengguna.
 *
 * @param {{ previewCard: object | null, primaryZone: object | null }} options
 * @returns {string}
 */
export function PreviewZoneCard({ previewCard = null, primaryZone = null } = {}) {
  if (!previewCard || !primaryZone) {
    return '';
  }

  const localizedPreview = localizeZoneCard(previewCard);
  const safePreviewModifier = sanitizeZoneModifier(localizedPreview.zoneId);
  const safePrimaryZoneId = sanitizeZoneModifier(primaryZone.id);
  const primaryZoneLabel = safePrimaryZoneId
    ? escapeHtmlTags(t(`reflection.zones.${safePrimaryZoneId}.label`))
    : escapeHtml(primaryZone.label ?? '');

  return `
    <article
      id="preview-zone-card"
      class="psycho-zone-card psycho-zone-card--preview${safePreviewModifier ? ` psycho-zone-card--${safePreviewModifier}` : ''}"
      aria-labelledby="preview-zone-heading"
    >
      <div class="preview-zone-banner">
        <div class="preview-zone-banner__badges">
          <span class="zone-status-badge zone-status-badge--preview">
            ${t('psychoeducation.otherZones.previewBadge')}
          </span>
          <span class="zone-status-badge zone-status-badge--disclaimer">
            ${t('psychoeducation.otherZones.notYourResultBadge')}
          </span>
        </div>
        <p class="preview-zone-banner__note">
          ${t('psychoeducation.otherZones.previewNoteBefore')}<strong>${primaryZoneLabel}</strong>${escapeHtmlTags(t('psychoeducation.otherZones.previewNoteMiddle', { range: primaryZone.rangeLabel }))}
        </p>
      </div>

      <div class="psycho-zone-card__meta">
        <span class="psycho-zone-pill${safePreviewModifier ? ` psycho-zone-pill--${safePreviewModifier}` : ''}">
          ${escapeHtmlTags(localizedPreview.zoneLabel)}
        </span>
        <span class="psycho-zone-range">
          ${escapeHtmlTags(t('psychoeducation.scoreRange', { range: localizedPreview.scoreRange }))}
        </span>
      </div>

      <h4 id="preview-zone-heading" class="psycho-zone-card__title" tabindex="-1">
        ${escapeHtmlTags(localizedPreview.title)}
      </h4>

      <p class="psycho-zone-card__intro">${escapeHtmlTags(localizedPreview.introduction)}</p>
      <p class="psycho-zone-card__desc">
        ${formatTextWithInlineCitations(localizedPreview.description, localizedPreview.referenceIds)}
      </p>

      <div class="psycho-zone-card__strategies">
        <p class="psycho-subsection-label">${t('psychoeducation.previewStrategiesLabel')}</p>
        ${renderStrategiesList(localizedPreview.strategies, 'h5')}
      </div>

      <p class="psycho-zone-card__closing">${escapeHtmlTags(localizedPreview.closingNote)}</p>

      <div class="preview-zone-card__actions">
        <button
          type="button"
          id="close-preview-zone-btn"
          class="btn-secondary preview-zone-card__close-btn"
          data-action="close-preview-zone"
        >
          ${t('psychoeducation.otherZones.closeButton')}
        </button>
      </div>
    </article>
  `;
}

/**
 * Merender blok sorotan strategi berdasarkan dimensi refleksi
 * (satu dimensi dominan, skor seri 2/3 dimensi, atau semua sub-skor nol).
 *
 * @param {object} recommendation
 * @returns {string}
 */
function renderDimensionStrategiesBlock(recommendation) {
  const { tieStatus, dominantDimensions, dominantScore, dimensionTips } = recommendation;

  if (tieStatus === TIE_STATUS.ALL_ZERO) {
    return `
      <section
        id="dimension-strategies-section"
        class="dimension-strategies dimension-strategies--all-zero"
        aria-labelledby="dimension-strategies-heading"
      >
        <div class="dimension-strategies__header">
          <span class="dimension-status-badge dimension-status-badge--neutral">
            ${t('psychoeducation.dimensionsSection.allZeroBadge')}
          </span>
          <h3 id="dimension-strategies-heading" class="dimension-strategies__title">
            ${t('psychoeducation.dimensionsSection.heading')}
          </h3>
        </div>
        <div class="all-zero-notice" id="all-zero-notice" role="status">
          <p class="all-zero-notice__text">
            ${t('psychoeducation.dimensionsSection.allZeroMessage')}
          </p>
        </div>
      </section>
    `;
  }

  let statusBadgeLabel = t('psychoeducation.dimensionsSection.fallbackBadge');
  let statusBadgeModifier = 'single';
  let localizedSummaryMessage = recommendation.message;

  if (tieStatus === TIE_STATUS.TWO_WAY_TIE && dominantDimensions.length === 2) {
    const firstLabel = t(`reflection.dimensions.${dominantDimensions[0].id}.label`);
    const secondLabel = t(`reflection.dimensions.${dominantDimensions[1].id}.label`);
    const maxScore = dominantDimensions[0].maxScore;
    statusBadgeLabel = t('psychoeducation.dimensionsSection.twoWayTieBadge', {
      score: dominantScore,
      max: maxScore,
    });
    statusBadgeModifier = 'tie';
    localizedSummaryMessage = t('psychoeducation.dimensionsSection.twoWayTieMessage', {
      score: dominantScore,
      max: maxScore,
      first: firstLabel,
      second: secondLabel,
    });
  } else if (tieStatus === TIE_STATUS.THREE_WAY_TIE) {
    const maxScore = dominantDimensions[0] ? dominantDimensions[0].maxScore : 9;
    statusBadgeLabel = t('psychoeducation.dimensionsSection.threeWayTieBadge', {
      score: dominantScore,
      max: maxScore,
    });
    statusBadgeModifier = 'tie';
    localizedSummaryMessage = t('psychoeducation.dimensionsSection.threeWayTieMessage', {
      score: dominantScore,
      max: maxScore,
    });
  } else if (dominantDimensions.length === 1) {
    const topDim = dominantDimensions[0];
    const topDimLabel = t(`reflection.dimensions.${topDim.id}.label`);
    statusBadgeLabel = t('psychoeducation.dimensionsSection.singleBadge', {
      dimension: topDimLabel,
      score: dominantScore,
      max: topDim.maxScore,
    });
    localizedSummaryMessage = t('psychoeducation.dimensionsSection.singleMessage', {
      dimension: topDimLabel,
      score: dominantScore,
      max: topDim.maxScore,
    });
  }

  const scoreByDimensionId = new Map(
    dominantDimensions.map((dim) => [
      dim.id,
      t('psychoeducation.dimensionsSection.subScoreTag', {
        score: dim.score,
        max: dim.maxScore,
      }),
    ]),
  );

  const packagesMarkup = dimensionTips
    .map((rawPkg) => {
      const pkg = localizeDimensionPackage(rawPkg);
      const safeDimId = escapeHtml(pkg.dimensionId);
      const scoreText = scoreByDimensionId.get(pkg.dimensionId) || '';
      return `
        <article
          class="dimension-tip-card"
          data-dimension-id="${safeDimId}"
          aria-labelledby="dimension-tip-heading-${safeDimId}"
        >
          <div class="dimension-tip-card__header">
            <span class="dimension-tip-card__tag">${escapeHtmlTags(pkg.dimensionLabel)}</span>
            ${scoreText ? `<span class="dimension-tip-card__score">${escapeHtmlTags(scoreText)}</span>` : ''}
          </div>
          <h4 id="dimension-tip-heading-${safeDimId}" class="dimension-tip-card__title">
            ${escapeHtmlTags(pkg.title)}
          </h4>
          <p class="dimension-tip-card__intro">
            ${formatTextWithInlineCitations(pkg.introduction, pkg.referenceIds)}
          </p>
          ${renderStrategiesList(pkg.strategies, 'h5')}
        </article>
      `;
    })
    .join('');

  return `
    <section
      id="dimension-strategies-section"
      class="dimension-strategies dimension-strategies--${statusBadgeModifier}"
      aria-labelledby="dimension-strategies-heading"
    >
      <div class="dimension-strategies__header">
        <span class="dimension-status-badge dimension-status-badge--${statusBadgeModifier}">
          ${escapeHtmlTags(statusBadgeLabel)}
        </span>
        <h3 id="dimension-strategies-heading" class="dimension-strategies__title">
          ${t('psychoeducation.dimensionsSection.heading')}
        </h3>
        <p class="dimension-strategies__message" id="dimension-strategies-message">
          ${escapeHtmlTags(localizedSummaryMessage)}
        </p>
      </div>

      <div class="dimension-tips-stack" id="dimension-tips-list">
        ${packagesMarkup}
      </div>
    </section>
  `;
}

/**
 * Merender bagian Psikoedukasi & Strategi Coping Sesuai Skor (Fitur Inti #3).
 *
 * - Mengembalikan string kosong bila belum ada hasil scoring (recommendation == null).
 * - Menampilkan pesan aman bila recommendation.isAvailable === false tanpa menampilkan kartu tebakan.
 *
 * @param {{ recommendation?: object | null, previewZoneId?: string | null }} [options]
 * @returns {string}
 */
export function PsychoeducationSection({ recommendation = null, previewZoneId = null } = {}) {
  if (!recommendation) {
    return '';
  }

  if (!recommendation.isAvailable || !recommendation.primaryZoneCard || !recommendation.primaryZone) {
    const dict = getTranslations();
    const reasonMessages = dict.psychoeducation.unavailable.reasons;
    const localizedReason =
      recommendation.reasonCode &&
      Object.prototype.hasOwnProperty.call(reasonMessages, recommendation.reasonCode)
        ? reasonMessages[recommendation.reasonCode]
        : t('psychoeducation.unavailable.defaultMessage');

    return `
      <section
        id="psychoeducation-section"
        class="psycho-section psycho-section--unavailable"
        aria-labelledby="psycho-unavailable-heading"
      >
        <div class="psycho-unavailable-card" role="status">
          <span class="summary-card__eyebrow">${t('psychoeducation.unavailable.eyebrow')}</span>
          <h2 id="psycho-unavailable-heading" class="psycho-section__title">
            ${t('psychoeducation.unavailable.heading')}
          </h2>
          <p class="psycho-unavailable-card__text">${localizedReason}</p>
        </div>

        ${renderResourcesCallout()}
      </section>
    `;
  }

  const { primaryZone, primaryZoneCard } = recommendation;
  const localizedPrimaryCard = localizeZoneCard(primaryZoneCard);
  const safePrimaryModifier = sanitizeZoneModifier(localizedPrimaryCard.zoneId);
  const safePrimaryZoneId = sanitizeZoneModifier(primaryZone.id);
  const primaryZoneLabel = safePrimaryZoneId
    ? escapeHtmlTags(t(`reflection.zones.${safePrimaryZoneId}.label`))
    : escapeHtml(primaryZone.label ?? '');
  const otherZoneCards = getOtherZoneCards(primaryZone.id);
  const activePreviewCard =
    otherZoneCards.find((card) => card.zoneId === previewZoneId) || null;

  const otherZoneButtonsMarkup = otherZoneCards
    .map((card) => {
      const localizedOther = localizeZoneCard(card);
      const isSelected = Boolean(activePreviewCard && activePreviewCard.zoneId === card.zoneId);
      const metaText = t(
        isSelected ? 'psychoeducation.otherZones.metaOpen' : 'psychoeducation.otherZones.metaClosed',
        { range: card.scoreRange },
      );

      return `
        <button
          type="button"
          class="zone-preview-btn ${isSelected ? 'is-active' : ''}"
          data-action="preview-zone"
          data-zone-id="${escapeHtml(card.zoneId)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
          aria-controls="other-zones-preview-panel"
        >
          <span class="zone-preview-btn__title">${escapeHtmlTags(localizedOther.zoneLabel)}</span>
          <span class="zone-preview-btn__meta">
            ${escapeHtmlTags(metaText)}
          </span>
        </button>
      `;
    })
    .join('');

  return `
    <section
      id="psychoeducation-section"
      class="psycho-section"
      aria-labelledby="psychoeducation-heading"
    >
      <div class="psycho-section__header">
        <span class="hero-card__eyebrow">${t('psychoeducation.eyebrow')}</span>
        <h2 id="psychoeducation-heading" class="psycho-section__title">
          ${t('psychoeducation.heading')}
        </h2>
        <p class="psycho-section__disclaimer">${t('psychoeducation.nonClinicalNote')}</p>
      </div>

      <article
        id="primary-zone-card"
        class="psycho-zone-card psycho-zone-card--primary${safePrimaryModifier ? ` psycho-zone-card--${safePrimaryModifier}` : ''}"
        aria-labelledby="primary-zone-card-heading"
      >
        <div class="psycho-zone-card__top-row">
          <span class="zone-status-badge zone-status-badge--primary">
            ${t('psychoeducation.primaryZoneBadge')}
          </span>
          <div class="psycho-zone-card__meta">
            <span class="psycho-zone-pill${safePrimaryModifier ? ` psycho-zone-pill--${safePrimaryModifier}` : ''}">
              ${escapeHtmlTags(localizedPrimaryCard.zoneLabel)}
            </span>
            <span class="psycho-zone-range">
              ${escapeHtmlTags(t('psychoeducation.scoreRange', { range: localizedPrimaryCard.scoreRange }))}
            </span>
          </div>
        </div>

        <h3 id="primary-zone-card-heading" class="psycho-zone-card__title" tabindex="-1">
          ${escapeHtmlTags(localizedPrimaryCard.title)}
        </h3>

        <p class="psycho-zone-card__intro">${escapeHtmlTags(localizedPrimaryCard.introduction)}</p>
        <p class="psycho-zone-card__desc">
          ${formatTextWithInlineCitations(localizedPrimaryCard.description, localizedPrimaryCard.referenceIds)}
        </p>

        <div class="psycho-zone-card__strategies">
          <p class="psycho-subsection-label">${t('psychoeducation.primaryStrategiesLabel')}</p>
          ${renderStrategiesList(localizedPrimaryCard.strategies, 'h4')}
        </div>

        <p class="psycho-zone-card__closing">${escapeHtmlTags(localizedPrimaryCard.closingNote)}</p>
      </article>

      ${renderDimensionStrategiesBlock(recommendation)}

      <section
        id="other-zones-section"
        class="other-zones-card"
        aria-labelledby="other-zones-heading"
      >
        <div class="other-zones-card__header">
          <span class="zone-status-badge zone-status-badge--preview">
            ${t('psychoeducation.otherZones.badge')}
          </span>
          <h3 id="other-zones-heading" class="other-zones-card__title">
            ${t('psychoeducation.otherZones.heading')}
          </h3>
          <p class="other-zones-card__intro">
            ${t('psychoeducation.otherZones.introBefore')}<strong>${primaryZoneLabel}</strong>${t('psychoeducation.otherZones.introAfter')}
          </p>
        </div>

        <div
          class="other-zones-controls"
          role="group"
          aria-label="${t('psychoeducation.otherZones.controlsLabel')}"
        >
          ${otherZoneButtonsMarkup}
        </div>

        <div
          id="preview-zone-status"
          class="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        ></div>

        <div id="other-zones-preview-panel">
          ${PreviewZoneCard({ previewCard: activePreviewCard, primaryZone })}
        </div>
      </section>

      ${renderResourcesCallout()}
    </section>
  `;
}
