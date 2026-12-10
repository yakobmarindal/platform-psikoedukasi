import { getLanguage, t } from '../i18n/i18n.js';

/**
 * Merender tautan skip-link dan header aplikasi bersama yang mencakup
 * identitas platform, navigasi tiga tampilan, serta pengalih bahasa ID | EN aksesibel.
 *
 * @param {{ activeView: 'home' | 'reflection' | 'resources' }} options
 * @returns {string}
 */
export function SiteHeader({ activeView }) {
  const currentLang = getLanguage();
  const isId = currentLang === 'id';
  const isEn = currentLang === 'en';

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
    </header>
  `;
}

/**
 * Merender footer ringkas platform sesuai bahasa aktif.
 *
 * @returns {string}
 */
export function SiteFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <p class="site-footer__text">${t('common.footerText')}</p>
      </div>
    </footer>
  `;
}
