import { PSYCHOEDUCATION_NON_CLINICAL_NOTE } from '../data/psychoeducationCards.js';
import { resolveReferencesByIds } from '../data/references.js';
import { getOtherZoneCards, TIE_STATUS } from '../logic/recommendation.js';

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
    return `<span class="inline-citation"><a class="inline-citation__link" href="#ref-${ref.id}" data-action="open-reference" data-ref-id="${ref.id}" aria-label="Lihat rujukan ${ref.inlineCitation} di Daftar Pustaka">${ref.inlineCitation}</a></span>`;
  }

  const linkedParts = refs
    .map((ref) => {
      const innerLabel = ref.inlineCitation.replace(/^\(|\)$/g, '');
      return `<a class="inline-citation__link" href="#ref-${ref.id}" data-action="open-reference" data-ref-id="${ref.id}" aria-label="Lihat rujukan ${ref.inlineCitation} di Daftar Pustaka">${innerLabel}</a>`;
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
  const citationMarkup = renderInlineCitationMarkup(referenceIds);
  if (!citationMarkup) {
    return text;
  }

  const trimmed = text.trim();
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
        <span class="resources-callout__eyebrow">Rujukan Ilmiah &amp; Bantuan</span>
        <h3 id="psycho-resources-callout-heading" class="resources-callout__title">
          Telusuri Daftar Pustaka APA 7 &amp; Layanan Bantuan
        </h3>
        <p class="resources-callout__text">
          Anda dapat membaca daftar lengkap enam referensi ilmiah yang mendukung materi edukasi di
          atas, memahami Transparansi Metodologis, atau melihat kotak layanan bantuan Indonesia dan
          direktori global. Jawaban dan hasil refleksi Anda tetap terjaga selama sesi ini.
        </p>
      </div>
      <div class="resources-callout__actions">
        <button
          type="button"
          id="psycho-resources-btn"
          class="btn-secondary"
          data-action="go-resources"
        >
          Buka Rujukan &amp; Bantuan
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
  return `
    <ol class="strategy-list">
      ${strategies
        .map(
          (strategy, index) => `
            <li class="strategy-item">
              <div class="strategy-item__head">
                <span class="strategy-item__index" aria-hidden="true">${index + 1}</span>
                <${headingTag} class="strategy-item__title">${strategy.title}</${headingTag}>
              </div>
              <p class="strategy-item__explanation">
                ${formatTextWithInlineCitations(strategy.explanation, strategy.referenceIds)}
              </p>
              <div class="strategy-steps-block">
                <p class="strategy-steps-block__label">Langkah yang dapat dicoba:</p>
                <ul class="strategy-steps">
                  ${strategy.practicalSteps
                    .map((step) => `<li class="strategy-steps__item">${step}</li>`)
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

  return `
    <article
      id="preview-zone-card"
      class="psycho-zone-card psycho-zone-card--preview psycho-zone-card--${previewCard.zoneId}"
      aria-labelledby="preview-zone-heading"
    >
      <div class="preview-zone-banner">
        <div class="preview-zone-banner__badges">
          <span class="zone-status-badge zone-status-badge--preview">Bahan Bacaan Zona Lain</span>
          <span class="zone-status-badge zone-status-badge--disclaimer">
            Bukan Hasil Refleksi Anda
          </span>
        </div>
        <p class="preview-zone-banner__note">
          Hasil refleksi Anda tetap pada zona <strong>${primaryZone.label}</strong> (rentang skor
          ${primaryZone.rangeLabel}). Kartu di bawah ini hanya ditampilkan sebagai bahan bacaan
          edukatif tambahan.
        </p>
      </div>

      <div class="psycho-zone-card__meta">
        <span class="psycho-zone-pill psycho-zone-pill--${previewCard.zoneId}">
          ${previewCard.zoneLabel}
        </span>
        <span class="psycho-zone-range">Rentang skor ${previewCard.scoreRange}</span>
      </div>

      <h4 id="preview-zone-heading" class="psycho-zone-card__title" tabindex="-1">
        ${previewCard.title}
      </h4>

      <p class="psycho-zone-card__intro">${previewCard.introduction}</p>
      <p class="psycho-zone-card__desc">
        ${formatTextWithInlineCitations(previewCard.description, previewCard.referenceIds)}
      </p>

      <div class="psycho-zone-card__strategies">
        <p class="psycho-subsection-label">Strategi Praktis (3 Pilihan)</p>
        ${renderStrategiesList(previewCard.strategies, 'h5')}
      </div>

      <p class="psycho-zone-card__closing">${previewCard.closingNote}</p>

      <div class="preview-zone-card__actions">
        <button
          type="button"
          id="close-preview-zone-btn"
          class="btn-secondary preview-zone-card__close-btn"
          data-action="close-preview-zone"
        >
          Kembali ke Kartu Zona Anda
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
  const { tieStatus, dominantDimensions, dominantScore, dimensionTips, message } = recommendation;

  if (tieStatus === TIE_STATUS.ALL_ZERO) {
    return `
      <section
        id="dimension-strategies-section"
        class="dimension-strategies dimension-strategies--all-zero"
        aria-labelledby="dimension-strategies-heading"
      >
        <div class="dimension-strategies__header">
          <span class="dimension-status-badge dimension-status-badge--neutral">
            Seluruh Sub-skor Bernilai 0
          </span>
          <h3 id="dimension-strategies-heading" class="dimension-strategies__title">
            Strategi Berdasarkan Dimensi Refleksi
          </h3>
        </div>
        <div class="all-zero-notice" id="all-zero-notice" role="status">
          <p class="all-zero-notice__text">${message}</p>
        </div>
      </section>
    `;
  }

  let statusBadgeLabel = 'Dimensi Sub-skor Tertinggi';
  let statusBadgeModifier = 'single';

  if (tieStatus === TIE_STATUS.TWO_WAY_TIE) {
    statusBadgeLabel = `Skor Seri · 2 Dimensi Tertinggi (${dominantScore} dari 9)`;
    statusBadgeModifier = 'tie';
  } else if (tieStatus === TIE_STATUS.THREE_WAY_TIE) {
    statusBadgeLabel = `Skor Seri · 3 Dimensi Setara (${dominantScore} dari 9)`;
    statusBadgeModifier = 'tie';
  } else if (dominantDimensions.length === 1) {
    statusBadgeLabel = `Sub-skor Tertinggi · ${dominantDimensions[0].label} (${dominantScore} dari 9)`;
  }

  const scoreByDimensionId = new Map(
    dominantDimensions.map((dim) => [dim.id, `${dim.score} dari ${dim.maxScore}`]),
  );

  const packagesMarkup = dimensionTips
    .map((pkg) => {
      const scoreText = scoreByDimensionId.get(pkg.dimensionId) || '';
      return `
        <article
          class="dimension-tip-card"
          data-dimension-id="${pkg.dimensionId}"
          aria-labelledby="dimension-tip-heading-${pkg.dimensionId}"
        >
          <div class="dimension-tip-card__header">
            <span class="dimension-tip-card__tag">${pkg.dimensionLabel}</span>
            ${
              scoreText
                ? `<span class="dimension-tip-card__score">Sub-skor ${scoreText}</span>`
                : ''
            }
          </div>
          <h4 id="dimension-tip-heading-${pkg.dimensionId}" class="dimension-tip-card__title">
            ${pkg.title}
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
          ${statusBadgeLabel}
        </span>
        <h3 id="dimension-strategies-heading" class="dimension-strategies__title">
          Strategi Berdasarkan Dimensi Refleksi
        </h3>
        <p class="dimension-strategies__message" id="dimension-strategies-message">
          ${message}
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
    const fallbackMessage =
      typeof recommendation.message === 'string' && recommendation.message.trim().length > 0
        ? recommendation.message
        : 'Rekomendasi psikoedukasi belum tersedia untuk hasil refleksi ini.';

    return `
      <section
        id="psychoeducation-section"
        class="psycho-section psycho-section--unavailable"
        aria-labelledby="psycho-unavailable-heading"
      >
        <div class="psycho-unavailable-card" role="status">
          <span class="summary-card__eyebrow">Psikoedukasi &amp; Strategi Coping</span>
          <h2 id="psycho-unavailable-heading" class="psycho-section__title">
            Rekomendasi Psikoedukasi Belum Tersedia
          </h2>
          <p class="psycho-unavailable-card__text">${fallbackMessage}</p>
        </div>

        ${renderResourcesCallout()}
      </section>
    `;
  }

  const { primaryZone, primaryZoneCard } = recommendation;
  const otherZoneCards = getOtherZoneCards(primaryZone.id);
  const activePreviewCard =
    otherZoneCards.find((card) => card.zoneId === previewZoneId) || null;

  const otherZoneButtonsMarkup = otherZoneCards
    .map((card) => {
      const isSelected = Boolean(activePreviewCard && activePreviewCard.zoneId === card.zoneId);
      return `
        <button
          type="button"
          class="zone-preview-btn ${isSelected ? 'is-active' : ''}"
          data-action="preview-zone"
          data-zone-id="${card.zoneId}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
          aria-controls="other-zones-preview-panel"
        >
          <span class="zone-preview-btn__title">${card.zoneLabel}</span>
          <span class="zone-preview-btn__meta">
            Skor ${card.scoreRange} &middot; ${isSelected ? 'Sedang Dibuka' : 'Buka Bahan Bacaan'}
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
        <span class="hero-card__eyebrow">Materi Edukatif &middot; Non-Klinis</span>
        <h2 id="psychoeducation-heading" class="psycho-section__title">
          Psikoedukasi &amp; Strategi Coping
        </h2>
        <p class="psycho-section__disclaimer">${PSYCHOEDUCATION_NON_CLINICAL_NOTE}</p>
      </div>

      <article
        id="primary-zone-card"
        class="psycho-zone-card psycho-zone-card--primary psycho-zone-card--${primaryZoneCard.zoneId}"
        aria-labelledby="primary-zone-card-heading"
      >
        <div class="psycho-zone-card__top-row">
          <span class="zone-status-badge zone-status-badge--primary">Zona Anda</span>
          <div class="psycho-zone-card__meta">
            <span class="psycho-zone-pill psycho-zone-pill--${primaryZoneCard.zoneId}">
              ${primaryZoneCard.zoneLabel}
            </span>
            <span class="psycho-zone-range">Rentang skor ${primaryZoneCard.scoreRange}</span>
          </div>
        </div>

        <h3 id="primary-zone-card-heading" class="psycho-zone-card__title" tabindex="-1">
          ${primaryZoneCard.title}
        </h3>

        <p class="psycho-zone-card__intro">${primaryZoneCard.introduction}</p>
        <p class="psycho-zone-card__desc">
          ${formatTextWithInlineCitations(primaryZoneCard.description, primaryZoneCard.referenceIds)}
        </p>

        <div class="psycho-zone-card__strategies">
          <p class="psycho-subsection-label">Strategi Praktis yang Dapat Dicoba</p>
          ${renderStrategiesList(primaryZoneCard.strategies, 'h4')}
        </div>

        <p class="psycho-zone-card__closing">${primaryZoneCard.closingNote}</p>
      </article>

      ${renderDimensionStrategiesBlock(recommendation)}

      <section
        id="other-zones-section"
        class="other-zones-card"
        aria-labelledby="other-zones-heading"
      >
        <div class="other-zones-card__header">
          <span class="zone-status-badge zone-status-badge--preview">Bahan Bacaan Tambahan</span>
          <h3 id="other-zones-heading" class="other-zones-card__title">
            Bahan Bacaan Zona Lain
          </h3>
          <p class="other-zones-card__intro">
            Anda dapat membaca ringkasan dua zona refleksi lainnya sebagai bahan belajar tambahan.
            Membuka kartu di bawah ini tidak mengubah skor maupun zona asli Anda
            (<strong>${primaryZone.label}</strong>).
          </p>
        </div>

        <div class="other-zones-controls" role="group" aria-label="Pilih bahan bacaan zona lain">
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
