import { getTranslations, t } from '../i18n/i18n.js';
import { SiteFooter, SiteHeader } from './SiteChrome.js';

export const REFLECTION_PREP_MESSAGE =
  'Modul refleksi mandiri sedang disiapkan untuk tahap pengembangan berikutnya.';

/**
 * Merender halaman Beranda & Disclaimer Etis (Fitur Inti #1).
 *
 * @param {{ soundEnabled?: boolean }} [options]
 * @returns {string} Markup HTML5 semantik untuk halaman beranda.
 */
export function HomeView({ soundEnabled = false } = {}) {
  const dict = getTranslations();
  const disclaimerItemsMarkup = dict.home.disclaimer.items
    .map((item) => `<li class="disclaimer-list__item">${item}</li>`)
    .join('');

  return `
    <div class="page-shell">
      ${SiteHeader({ activeView: 'home', soundEnabled })}

      <main id="main-content" class="home-main">
        <div class="container home-stack">
          <section class="hero-card" aria-labelledby="platform-title">
            <p class="hero-card__eyebrow">${t('home.eyebrow')}</p>
            <h1 id="platform-title" class="hero-card__title" tabindex="-1">
              ${t('home.title')}
            </h1>
            <p class="hero-card__lead">
              ${t('home.lead')}
            </p>

            <div class="privacy-badge privacy-badge--compact" id="home-privacy-badge">
              <span class="privacy-badge__icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" focusable="false">
                  <path
                    d="M12 3L4 6.5V12C4 16.9 7.4 20.8 12 22C16.6 20.8 20 16.9 20 12V6.5L12 3Z"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M9 12.2L11 14.2L15.2 10"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
              <span class="privacy-badge__compact-text">
                <strong>${t('common.privacy.badgeTitle')}</strong>
                <span class="privacy-badge__compact-sep" aria-hidden="true">·</span>
                <span>${t('common.privacy.shortScope')}</span>
              </span>
            </div>

            <div class="scope-grid">
              <div class="scope-item">
                <h2 class="scope-item__title">${t('home.scope.topicTitle')}</h2>
                <p class="scope-item__text">
                  ${t('home.scope.topicText')}
                </p>
              </div>
              <div class="scope-item">
                <h2 class="scope-item__title">${t('home.scope.purposeTitle')}</h2>
                <p class="scope-item__text">
                  ${t('home.scope.purposeText')}
                </p>
              </div>
            </div>
          </section>

          <section class="disclaimer-card" aria-labelledby="disclaimer-heading">
            <div class="disclaimer-card__header">
              <span class="disclaimer-card__badge">${t('home.disclaimer.badge')}</span>
              <h2 id="disclaimer-heading" class="disclaimer-card__title">
                ${t('home.disclaimer.title')}
              </h2>
            </div>
            <p class="disclaimer-card__intro">
              ${t('home.disclaimer.intro')}
            </p>
            <ul class="disclaimer-list">
              ${disclaimerItemsMarkup}
            </ul>
          </section>

          <section class="action-card" aria-labelledby="action-heading">
            <h2 id="action-heading" class="action-card__title">${t('home.action.title')}</h2>
            <p class="action-card__description">
              ${t('home.action.description')}
            </p>
            <div class="action-card__controls">
              <button type="button" id="start-reflection-btn" class="btn-primary">
                ${t('home.action.startButton')}
              </button>
              <button
                type="button"
                id="open-resources-btn"
                class="btn-secondary"
                data-action="go-resources"
              >
                ${t('home.action.resourcesButton')}
              </button>
            </div>
            <div
              id="reflection-status"
              class="status-notice"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            ></div>
          </section>
        </div>
      </main>

      ${SiteFooter()}
    </div>
  `;
}
