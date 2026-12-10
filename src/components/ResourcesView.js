import {
  ACADEMIC_REFERENCES,
  getSupportServicesByCategory,
  SUPPORT_CATEGORY,
  VERIFICATION_STATUS,
} from '../data/references.js';
import { getTranslations, t } from '../i18n/i18n.js';
import { SiteFooter, SiteHeader } from './SiteChrome.js';

const EXTERNAL_LINK_ICON = `
  <svg
    class="external-link__icon"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M14 5H19V10M19 5L11 13M18 13V18C18 18.55 17.55 19 17 19H6C5.45 19 5 18.55 5 18V7C5 6.45 5.45 6 6 6H11"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
`;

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

function sanitizeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.trim() === '') {
    return '';
  }

  try {
    const trimmed = rawUrl.trim();
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    return trimmed;
  } catch {
    return '';
  }
}

/**
 * Mengembalikan kelas modifier status verifikasi sesuai status aktual.
 *
 * @param {string} status
 * @returns {'verified' | 'partial' | 'mismatch' | 'unverified'}
 */
function getVerificationBadgeModifier(status) {
  if (status === VERIFICATION_STATUS.VERIFIED) {
    return 'verified';
  }
  if (status === VERIFICATION_STATUS.ACCESSIBLE_PARTIAL) {
    return 'partial';
  }
  if (status === VERIFICATION_STATUS.MISMATCH) {
    return 'mismatch';
  }
  return 'unverified';
}

/**
 * Merender satu entri daftar pustaka sesuai format APA 7 menggunakan <em> semantik:
 * - Data bibliografi (penulis, tahun, judul publikasi, jurnal, volume, nomor, halaman, DOI)
 *   selalu berasal langsung dari src/data/references.js tanpa diterjemahkan atau diubah.
 *
 * @param {object} ref
 * @returns {string}
 */
export function renderApa7ReferenceHtml(ref) {
  if (!ref || typeof ref !== 'object') {
    return '';
  }

  if (ref.type === 'book') {
    return `${escapeHtmlTags(ref.authors)} (${escapeHtmlTags(ref.year)}). <em>${escapeHtmlTags(ref.title)}</em>. ${escapeHtmlTags(ref.publication)}.`;
  }

  const locator = ref.pageRange || ref.articleNumber || '';
  const safeDoiUrl = sanitizeExternalUrl(ref.doiUrl);
  const doiLinkMarkup = safeDoiUrl
    ? ` <a class="apa7-doi-link" href="${escapeHtml(safeDoiUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(safeDoiUrl)}${EXTERNAL_LINK_ICON}<span class="sr-only"> ${escapeHtmlTags(t('common.externalLinkSrOnly'))}</span></a>`
    : '';

  return `${escapeHtmlTags(ref.authors)} (${escapeHtmlTags(ref.year)}). ${escapeHtmlTags(ref.title)}. <em>${escapeHtmlTags(ref.publication)}</em>, <em>${escapeHtmlTags(ref.volume)}</em>(${escapeHtmlTags(ref.issue)}), ${escapeHtmlTags(locator)}.${doiLinkMarkup}`;
}

/**
 * Merender satu kartu layanan bantuan berdasarkan data kanonis src/data/references.js
 * dengan label dan teks penjelas sesuai bahasa aktif.
 *
 * @param {object} service
 * @returns {string}
 */
function renderSupportServiceCard(service) {
  const dict = getTranslations();
  const badgeModifier = getVerificationBadgeModifier(service.verificationStatus);
  const localizedService = dict.resources.support.services[service.id] || {};
  const categoryLabel = t(`resources.support.categories.${service.category}.label`);
  const statusLabel = t(`resources.verificationStatus.${badgeModifier}`);
  const verificationDateLabel = t('resources.verificationDateLabel');

  const organizationText = service.organization
    ? localizedService.organization || service.organization
    : null;
  const organizationMarkup = organizationText
    ? `<p class="support-card__org"><strong>${escapeHtmlTags(t('resources.support.cardLabels.organization'))}</strong> ${escapeHtmlTags(organizationText)}</p>`
    : '';

  const contactText = service.contactText
    ? localizedService.contactText || service.contactText
    : null;
  const contactMarkup = contactText
    ? `<p class="support-card__contact"><strong>${escapeHtmlTags(t('resources.support.cardLabels.contact'))}</strong> <span>${escapeHtmlTags(contactText)}</span></p>`
    : '';

  const localizedLinkLabels = Array.isArray(localizedService.linkLabels)
    ? localizedService.linkLabels
    : [];

  const safeUrlEntries = Array.isArray(service.urls)
    ? service.urls
        .map((entry, index) => ({
          url: sanitizeExternalUrl(entry && entry.url),
          label: localizedLinkLabels[index] || (entry && entry.label) || '',
        }))
        .filter((entry) => entry.url !== '')
    : [];

  const linksMarkup =
    safeUrlEntries.length > 0
      ? `
        <div class="support-card__links">
          <p class="support-card__links-label">${escapeHtmlTags(t('resources.support.cardLabels.officialLinks'))}</p>
          <ul class="external-link-list">
            ${safeUrlEntries
              .map(
                (entry) => `
                  <li class="external-link-list__item">
                    <a
                      class="external-link"
                      href="${escapeHtml(entry.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="external-link__label">${escapeHtmlTags(entry.label)}</span>
                      ${EXTERNAL_LINK_ICON}
                      <span class="sr-only">${escapeHtmlTags(t('common.externalLinkSrOnly'))}</span>
                    </a>
                    <span class="external-link__url">${escapeHtml(entry.url)}</span>
                  </li>
                `,
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

  const descriptionText = localizedService.description || service.description;
  const coverageText = localizedService.coverageNote || service.coverageNote;
  const verificationNoteText = localizedService.verificationNote || service.verificationNote;
  const safeServiceId = escapeHtml(service.id);

  return `
    <article
      class="support-card"
      data-service-id="${safeServiceId}"
      aria-labelledby="service-heading-${safeServiceId}"
    >
      <div class="support-card__top">
        <span class="support-card__category">${escapeHtmlTags(categoryLabel)}</span>
        <span class="verification-badge verification-badge--${badgeModifier}">
          ${escapeHtmlTags(statusLabel)}
        </span>
      </div>

      <h4 id="service-heading-${safeServiceId}" class="support-card__title">${escapeHtmlTags(service.name)}</h4>
      ${organizationMarkup}
      <p class="support-card__desc">${escapeHtmlTags(descriptionText)}</p>
      ${contactMarkup}
      ${linksMarkup}

      <p class="support-card__coverage">
        <strong>${escapeHtmlTags(t('resources.support.cardLabels.coverage'))}</strong> ${escapeHtmlTags(coverageText)}
      </p>
      <p class="support-card__verification-meta">
        ${escapeHtmlTags(t('resources.support.cardLabels.checkedOn', { date: verificationDateLabel }))} ${escapeHtmlTags(verificationNoteText)}
      </p>
    </article>
  `;
}

/**
 * Merender halaman Rujukan Ilmiah & Layanan Bantuan (Fitur Inti #4).
 *
 * @param {{
 *   highlightRefId?: string | null,
 *   reflectionProgress?: {
 *     answeredCount: number,
 *     totalItems: number,
 *     isComplete: boolean,
 *     zoneId?: string | null,
 *     zoneLabel?: string | null
 *   } | null,
 *   soundEnabled?: boolean
 * }} [options]
 * @returns {string}
 */
export function ResourcesView({
  highlightRefId = null,
  reflectionProgress = null,
  soundEnabled = false,
} = {}) {
  const dict = getTranslations();
  const indonesiaServices = getSupportServicesByCategory(SUPPORT_CATEGORY.INDONESIA);
  const globalServices = getSupportServicesByCategory(SUPPORT_CATEGORY.GLOBAL);
  const verificationDateLabel = t('resources.verificationDateLabel');

  const hasSavedProgress =
    reflectionProgress &&
    typeof reflectionProgress.answeredCount === 'number' &&
    reflectionProgress.answeredCount > 0;

  const resolvedZoneLabel =
    reflectionProgress && reflectionProgress.zoneId
      ? t(`reflection.zones.${reflectionProgress.zoneId}.label`)
      : reflectionProgress && reflectionProgress.zoneLabel
        ? reflectionProgress.zoneLabel
        : null;
  const safeAnsweredCount = hasSavedProgress ? Number(reflectionProgress.answeredCount) : 0;
  const safeTotalItems =
    hasSavedProgress && Number.isFinite(reflectionProgress.totalItems)
      ? Number(reflectionProgress.totalItems)
      : 0;

  const stateNoticeMarkup = hasSavedProgress
    ? `
      <div id="resources-state-notice" class="resources-state-notice" role="status">
        <p class="resources-state-notice__text">
          ${
            reflectionProgress.isComplete && resolvedZoneLabel
              ? `${escapeHtmlTags(
                  t('resources.stateNotice.completeBefore', {
                    answered: safeAnsweredCount,
                    total: safeTotalItems,
                  }),
                )}<strong>${escapeHtml(resolvedZoneLabel)}</strong>${escapeHtmlTags(t('resources.stateNotice.completeAfter'))}`
              : escapeHtmlTags(
                  t('resources.stateNotice.partial', {
                    answered: safeAnsweredCount,
                    total: safeTotalItems,
                  }),
                )
          }
          ${escapeHtmlTags(t('resources.stateNotice.actionBefore'))}<strong>${escapeHtmlTags(t('common.actions.backToReflection'))}</strong>${escapeHtmlTags(t('resources.stateNotice.actionAfter'))}
        </p>
      </div>
    `
    : '';

  const bibliographyItemsMarkup = ACADEMIC_REFERENCES.map((ref) => {
    const isHighlighted = highlightRefId === ref.id;
    const badgeModifier = getVerificationBadgeModifier(ref.verificationStatus);
    const statusLabel = t(`resources.verificationStatus.${badgeModifier}`);
    const localizedRef = dict.resources.bibliography.entries[ref.id] || {};
    const topicText = localizedRef.topicCategory || ref.topicCategory;
    const verificationNoteText = localizedRef.verificationNote || ref.verificationNote;
    const safeRefId = escapeHtml(ref.id);

    const noDoiNote =
      ref.doiUrl === null
        ? `<span class="apa7-meta-tag">${escapeHtmlTags(t('resources.bibliography.noDoiTag'))}</span>`
        : '';

    return `
      <li
        id="ref-${safeRefId}"
        class="apa7-item ${isHighlighted ? 'is-highlighted' : ''}"
        data-ref-id="${safeRefId}"
        tabindex="-1"
      >
        <p class="apa7-item__entry">${renderApa7ReferenceHtml(ref)}</p>
        <div class="apa7-item__meta">
          <span class="apa7-meta-tag">
            ${escapeHtmlTags(t('resources.bibliography.inlineCitationTag', { citation: ref.inlineCitation }))}
          </span>
          <span class="apa7-meta-tag">
            ${escapeHtmlTags(t('resources.bibliography.topicTag', { topic: topicText }))}
          </span>
          ${noDoiNote}
          <span class="verification-badge verification-badge--${badgeModifier}">
            ${escapeHtmlTags(statusLabel)} &middot; ${escapeHtmlTags(verificationDateLabel)}
          </span>
        </div>
        <p class="apa7-item__note">${escapeHtmlTags(verificationNoteText)}</p>
      </li>
    `;
  }).join('');

  const educationTransparencyItemsMarkup = dict.resources.transparency.educationBlock.items
    .map((item) => `<li class="transparency-list__item">${item}</li>`)
    .join('');

  const reflectionTransparencyItemsMarkup = dict.resources.transparency.reflectionBlock.items
    .map((item) => `<li class="transparency-list__item">${item}</li>`)
    .join('');

  return `
    <div class="page-shell">
      ${SiteHeader({ activeView: 'resources', soundEnabled })}

      <main id="main-content" class="home-main resources-main">
        <div class="container reflection-stack">
          <nav class="reflection-nav" aria-label="${t('common.returnNavLabel')}">
            <button type="button" id="resources-back-home-btn" class="btn-ghost" data-action="go-home">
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
              id="resources-back-reflection-btn"
              class="btn-secondary reflection-nav__secondary"
              data-action="go-reflection"
            >
              ${t('common.actions.backToReflection')}
            </button>
          </nav>

          ${stateNoticeMarkup}

          <section class="reflection-intro" aria-labelledby="resources-title">
            <p class="hero-card__eyebrow">${t('resources.eyebrow')}</p>
            <h1 id="resources-title" class="reflection-intro__title" tabindex="-1">
              ${t('resources.title')}
            </h1>
            <p class="reflection-intro__lead">
              ${t('resources.lead')}
            </p>

            <nav class="resources-quick-nav" aria-label="${t('resources.quickNavLabel')}">
              <a class="quick-nav-link" href="#support-services-section">
                ${t('resources.quickNav.support')}
              </a>
              <a class="quick-nav-link" href="#methodological-transparency-section">
                ${t('resources.quickNav.transparency')}
              </a>
              <a class="quick-nav-link" href="#bibliography-section">
                ${t('resources.quickNav.bibliography')}
              </a>
            </nav>
          </section>

          <section
            id="support-services-section"
            class="resources-section"
            aria-labelledby="support-services-heading"
          >
            <div class="resources-section__header">
              <span class="hero-card__eyebrow">${t('resources.support.eyebrow')}</span>
              <h2 id="support-services-heading" class="resources-section__title">
                ${t('resources.support.heading')}
              </h2>
              <p class="resources-section__lead">
                ${t('resources.support.lead')}
              </p>
            </div>

            <div class="support-group" id="support-group-indonesia" aria-labelledby="group-indonesia-heading">
              <div class="support-group__header">
                <h3 id="group-indonesia-heading" class="support-group__title">
                  ${t('resources.support.categories.indonesia.label')}
                </h3>
                <p class="support-group__subtitle">
                  ${t('resources.support.categories.indonesia.subtitle')}
                </p>
              </div>
              <div class="support-grid">
                ${indonesiaServices.map(renderSupportServiceCard).join('')}
              </div>
            </div>

            <div class="support-group" id="support-group-global" aria-labelledby="group-global-heading">
              <div class="support-group__header">
                <h3 id="group-global-heading" class="support-group__title">
                  ${t('resources.support.categories.global.label')}
                </h3>
                <p class="support-group__subtitle">
                  ${t('resources.support.categories.global.subtitle')}
                </p>
                <div class="global-caution-banner" role="note">
                  <p class="global-caution-banner__text">
                    <strong>${t('resources.support.categories.global.cautionPrefix')}</strong>
                    ${t('resources.support.categories.global.cautionText')}
                  </p>
                </div>
              </div>
              <div class="support-grid">
                ${globalServices.map(renderSupportServiceCard).join('')}
              </div>
            </div>

            <aside
              id="campus-counseling-note"
              class="campus-note"
              aria-labelledby="campus-counseling-heading"
            >
              <h3 id="campus-counseling-heading" class="campus-note__title">
                ${t('resources.support.campusNote.title')}
              </h3>
              <p class="campus-note__text">${t('resources.support.campusNote.text')}</p>
            </aside>
          </section>

          <section
            id="methodological-transparency-section"
            class="transparency-card"
            aria-labelledby="transparency-heading"
          >
            <div class="transparency-card__header">
              <span class="disclaimer-card__badge">${t('resources.transparency.badge')}</span>
              <h2 id="transparency-heading" class="transparency-card__title">
                ${t('resources.transparency.heading')}
              </h2>
            </div>

            <div class="transparency-grid">
              <article class="transparency-block" aria-labelledby="transparency-edu-heading">
                <h3 id="transparency-edu-heading" class="transparency-block__title">
                  ${t('resources.transparency.educationBlock.title')}
                </h3>
                <ul class="transparency-list">
                  ${educationTransparencyItemsMarkup}
                </ul>
              </article>

              <article class="transparency-block" aria-labelledby="transparency-reflection-heading">
                <h3 id="transparency-reflection-heading" class="transparency-block__title">
                  ${t('resources.transparency.reflectionBlock.title')}
                </h3>
                <ul class="transparency-list">
                  ${reflectionTransparencyItemsMarkup}
                </ul>
              </article>
            </div>

            <div class="transparency-callout" role="note">
              <p class="transparency-callout__text">
                <strong>${t('resources.transparency.calloutPrefix')}</strong>
                ${t('resources.transparency.calloutText')}
              </p>
            </div>
          </section>

          <section
            id="bibliography-section"
            class="bibliography-card"
            aria-labelledby="bibliography-heading"
          >
            <div class="bibliography-card__header">
              <span class="hero-card__eyebrow">${t('resources.bibliography.eyebrow')}</span>
              <h2 id="bibliography-heading" class="bibliography-card__title">
                ${t('resources.bibliography.heading')}
              </h2>
              <p class="bibliography-card__lead">
                ${t('resources.bibliography.leadBeforeDoi')}<code>https://doi.org/</code>${t(
                  'resources.bibliography.leadAfterDoi',
                  { date: verificationDateLabel },
                )}
              </p>
            </div>

            <ol id="apa7-bibliography-list" class="apa7-list">
              ${bibliographyItemsMarkup}
            </ol>
          </section>
        </div>
      </main>

      ${SiteFooter()}
    </div>
  `;
}
