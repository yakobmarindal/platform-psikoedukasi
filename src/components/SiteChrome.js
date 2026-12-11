import { getLanguage, t } from '../i18n/i18n.js';

export const CREATOR_GITHUB_URL = 'https://github.com/yakobmarindal';

function renderSoundIcon(isEnabled) {
  if (isEnabled) {
    return `
      <svg class="sound-toggle__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M15.5 8.5C16.5 9.5 17 10.7 17 12C17 13.3 16.5 14.5 15.5 15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <path d="M18.5 6C20.1 7.6 21 9.7 21 12C21 14.3 20.1 16.4 18.5 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    `;
  }
  return `
    <svg class="sound-toggle__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M16 9L21 15M21 9L16 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `;
}

/**
 * Merender tautan skip-link dan header aplikasi bersama yang mencakup
 * identitas platform, navigasi tiga tampilan, sakelar audio opsional,
 * serta pengalih bahasa ID | EN aksesibel.
 *
 * @param {{ activeView: 'home' | 'reflection' | 'resources', soundEnabled?: boolean }} options
 * @returns {string}
 */
export function SiteHeader({ activeView, soundEnabled = false } = {}) {
  const currentLang = getLanguage();
  const isId = currentLang === 'id';
  const isEn = currentLang === 'en';
  const isSoundOn = Boolean(soundEnabled);

  const navItems = [
    { view: 'home', label: t('common.nav.home') },
    { view: 'reflection', label: t('common.nav.reflection') },
    { view: 'resources', label: t('common.nav.resources') },
  ];

  const navButtonsMarkup = navItems
    .map((item) => {
      const isActive = item.view === activeView;
      return `
        <button
          type="button"
          class="site-nav__btn ${isActive ? 'is-active' : ''}"
          data-nav-view="${item.view}"
          ${isActive ? 'aria-current="page"' : ''}
        >
          ${item.label}
        </button>
      `;
    })
    .join('');

  return `
    <a class="skip-link" href="#main-content">${t('common.skipToMain')}</a>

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
            <span class="brand-mark__name">${t('common.brandName')}</span>
            <span class="brand-mark__sub">${t('common.brandSub')}</span>
          </div>
        </div>

        <div class="site-header__controls">
          <nav class="site-nav" aria-label="${t('common.primaryNavLabel')}">
            ${navButtonsMarkup}
          </nav>

          <div class="header-utilities">
            <button
              type="button"
              id="sound-toggle-btn"
              class="sound-toggle ${isSoundOn ? 'is-active' : ''}"
              data-action="toggle-sound"
              aria-pressed="${isSoundOn ? 'true' : 'false'}"
              aria-label="${t(isSoundOn ? 'common.soundToggle.ariaOn' : 'common.soundToggle.ariaOff')}"
            >
              ${renderSoundIcon(isSoundOn)}
              <span class="sound-toggle__label">
                ${t(isSoundOn ? 'common.soundToggle.labelOn' : 'common.soundToggle.labelOff')}
              </span>
            </button>

            <div
              class="lang-switcher"
              role="group"
              aria-label="${t('common.languageSwitcher.groupLabel')}"
            >
              <button
                type="button"
                id="lang-btn-id"
                class="lang-switcher__btn ${isId ? 'is-active' : ''}"
                data-lang-switch="id"
                aria-pressed="${isId ? 'true' : 'false'}"
                aria-label="${t('common.languageSwitcher.idLabel')}"
              >
                ID
              </button>
              <span class="lang-switcher__divider" aria-hidden="true">|</span>
              <button
                type="button"
                id="lang-btn-en"
                class="lang-switcher__btn ${isEn ? 'is-active' : ''}"
                data-lang-switch="en"
                aria-pressed="${isEn ? 'true' : 'false'}"
                aria-label="${t('common.languageSwitcher.enLabel')}"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}

/**
 * Merender blok Creator Signature minimalis pada footer global:
 * - Monogram inline SVG "YM" 24x24 px yang bersifat dekoratif (aria-hidden="true").
 * - Atribusi dwibahasa ID/EN mengikuti mekanisme i18n aktif.
 * - Keterangan hak cipta & lisensi MIT serta tautan pasif profil GitHub.
 *
 * @returns {string}
 */
export function CreatorSignature() {
  return `
    <div id="creator-signature" class="creator-signature">
      <div class="creator-signature__identity">
        <svg
          id="creator-monogram-svg"
          class="creator-signature__monogram"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect
            class="creator-signature__monogram-frame"
            x="0.75"
            y="0.75"
            width="22.5"
            height="22.5"
            rx="6"
            stroke-width="1.25"
          />
          <text
            class="creator-signature__monogram-text"
            x="12"
            y="15.7"
            text-anchor="middle"
            font-size="10.2"
            font-weight="700"
            letter-spacing="-0.3"
          >YM</text>
        </svg>
        <span class="creator-signature__attribution">${t('common.creator.attribution')}</span>
      </div>
      <div class="creator-signature__meta">
        <span class="creator-signature__license">${t('common.creator.copyrightLicense')}</span>
        <span class="creator-signature__sep" aria-hidden="true">·</span>
        <a
          id="creator-github-link"
          class="creator-signature__link"
          href="${CREATOR_GITHUB_URL}"
          target="_blank"
          rel="noopener noreferrer"
        ><span>${t('common.creator.githubLabel')}</span><span class="sr-only"> ${t('common.externalLinkSrOnly')}</span></a>
      </div>
    </div>
  `;
}

/**
 * Merender lencana privasi dan kotak Bagikan Tautan Platform pada footer.
 *
 * @returns {string}
 */
export function SiteFooter() {
  return `
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div class="site-footer__utility">
          <div id="footer-privacy-badge" class="privacy-badge">
            <span class="privacy-badge__icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" focusable="false">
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
            <div class="privacy-badge__body">
              <p class="privacy-badge__title">${t('common.privacy.badgeTitle')}</p>
              <p class="privacy-badge__note">${t('common.privacy.badgeScopeNote')}</p>
            </div>
          </div>

          <div id="footer-share-box" class="share-box">
            <button
              type="button"
              id="footer-share-btn"
              class="btn-ghost share-box__btn"
              data-action="share-platform"
              data-share-scope="footer"
              aria-label="${t('common.share.buttonAria')}"
            >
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
                  d="M15 8L19 12M19 12L15 16M19 12H9C6.8 12 5 13.8 5 16V18"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>${t('common.share.buttonLabel')}</span>
            </button>
            <p class="share-box__hint">${t('common.share.privacyHint')}</p>
            <div
              id="footer-share-feedback"
              class="share-feedback"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            ></div>
            <div id="footer-share-manual" class="share-manual-box" hidden>
              <label class="share-manual-box__label" for="footer-share-input">
                ${t('common.share.manualLabel')}
              </label>
              <input
                type="text"
                id="footer-share-input"
                class="share-manual-input"
                readonly
                value=""
              />
            </div>
          </div>
        </div>

        <p class="site-footer__text">${t('common.footerText')}</p>
        ${CreatorSignature()}
      </div>
    </footer>
  `;
}
