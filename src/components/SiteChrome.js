import { getLanguage, normalizeLanguage, t } from '../i18n/i18n.js';
import { buildSharePayload } from '../logic/sharePlatform.js';

export const CREATOR_GITHUB_URL = 'https://github.com/yakobmarindal';

const SVG_NS = 'http://www.w3.org/2000/svg';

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

function clearElementChildren(element) {
  if (!element) {
    return;
  }
  if (typeof element.replaceChildren === 'function') {
    element.replaceChildren();
    return;
  }
  while (element.firstChild && typeof element.removeChild === 'function') {
    element.removeChild(element.firstChild);
  }
}

function setElementClassName(element, className) {
  if (!element) {
    return;
  }
  if ('className' in element) {
    element.className = className;
  } else if (typeof element.setAttribute === 'function') {
    element.setAttribute('class', className);
  }
}

function createShareToggleIcon(documentObj) {
  if (!documentObj || typeof documentObj.createElementNS !== 'function') {
    return null;
  }

  const svg = documentObj.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'share-toggle__icon');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const circles = [
    { cx: '18', cy: '5', r: '2.5' },
    { cx: '6', cy: '12', r: '2.5' },
    { cx: '18', cy: '19', r: '2.5' },
  ];
  for (const attrs of circles) {
    const circle = documentObj.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('cx', attrs.cx);
    circle.setAttribute('cy', attrs.cy);
    circle.setAttribute('r', attrs.r);
    circle.setAttribute('stroke', 'currentColor');
    circle.setAttribute('stroke-width', '1.8');
    svg.appendChild(circle);
  }

  const paths = ['M8.2 10.7L15.8 6.3', 'M8.2 13.3L15.8 17.7'];
  for (const d of paths) {
    const path = documentObj.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
  }

  return svg;
}

/**
 * Merender tautan skip-link dan header aplikasi bersama yang mencakup
 * identitas platform, navigasi tiga tampilan, sakelar audio opsional,
 * slot kontrol Bagikan/Share (dimount murni via DOM API tanpa innerHTML),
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

            <div id="share-control-slot" class="share-control"></div>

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

      <div id="share-panel-slot" class="container share-panel-slot"></div>
    </header>
  `;
}

/**
 * Memasang tombol Bagikan/Share (#share-toggle-btn) dan panel disclosure nonmodal (#share-panel)
 * sepenuhnya menggunakan DOM API (document.createElement, textContent, value, appendChild,
 * replaceChildren) tanpa innerHTML.
 *
 * @param {{
 *   triggerContainer: Element,
 *   panelContainer: Element,
 *   documentObj: Document,
 *   shareAdapter: { copyInvite: (lang: string) => Promise<object>, nativeShare: (lang: string) => Promise<object> },
 *   language?: string,
 *   isNativeShareSupported?: boolean,
 *   initialOpen?: boolean,
 *   initialStatus?: { key: string, tone: 'success' | 'warning' | 'error' } | null,
 *   onStateChange?: ((state: { isOpen: boolean, status: { key: string, tone: 'success' | 'warning' | 'error' } | null }) => void) | null
 * }} options
 * @returns {{
 *   open: () => void,
 *   close: (opts?: { restoreFocus?: boolean }) => void,
 *   updateLanguage: (nextLang: unknown) => void,
 *   getState: () => Readonly<{ isOpen: boolean, language: 'id' | 'en', status: { key: string, tone: 'success' | 'warning' | 'error' } | null }>,
 *   destroy: () => void
 * } | null}
 */
export function mountHeaderShareControl({
  triggerContainer,
  panelContainer,
  documentObj,
  shareAdapter,
  language = getLanguage(),
  isNativeShareSupported = false,
  initialOpen = false,
  initialStatus = null,
  onStateChange = null,
} = {}) {
  if (!triggerContainer || !panelContainer || !documentObj || typeof documentObj.createElement !== 'function') {
    return null;
  }

  clearElementChildren(triggerContainer);
  clearElementChildren(panelContainer);

  let activeLanguage = normalizeLanguage(language);
  let isOpen = Boolean(initialOpen);
  let statusState =
    initialStatus && typeof initialStatus.key === 'string'
      ? { key: initialStatus.key, tone: initialStatus.tone || 'success' }
      : null;
  let isEscapeBound = false;
  let isDestroyed = false;

  const hasNativeShare = Boolean(isNativeShareSupported);

  // 1. Tombol pemicu utama (#share-toggle-btn)
  const toggleBtn = documentObj.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.id = 'share-toggle-btn';
  setElementClassName(toggleBtn, 'share-toggle');
  toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  toggleBtn.setAttribute('aria-controls', 'share-panel');

  const toggleIcon = createShareToggleIcon(documentObj);
  if (toggleIcon) {
    toggleBtn.appendChild(toggleIcon);
  }

  const toggleLabelEl = documentObj.createElement('span');
  setElementClassName(toggleLabelEl, 'share-toggle__label');
  toggleBtn.appendChild(toggleLabelEl);

  triggerContainer.appendChild(toggleBtn);

  // 2. Panel disclosure nonmodal (#share-panel)
  const panel = documentObj.createElement('section');
  panel.id = 'share-panel';
  setElementClassName(panel, 'share-panel');
  panel.setAttribute('aria-labelledby', 'share-panel-title');
  panel.hidden = !isOpen;

  const panelCard = documentObj.createElement('div');
  setElementClassName(panelCard, 'share-panel__card');

  const panelHeader = documentObj.createElement('div');
  setElementClassName(panelHeader, 'share-panel__header');

  const titleEl = documentObj.createElement('h2');
  titleEl.id = 'share-panel-title';
  setElementClassName(titleEl, 'share-panel__title');

  const closeBtn = documentObj.createElement('button');
  closeBtn.type = 'button';
  closeBtn.id = 'share-close-btn';
  setElementClassName(closeBtn, 'btn-ghost share-panel__close');

  panelHeader.appendChild(titleEl);
  panelHeader.appendChild(closeBtn);

  const privacyNoteEl = documentObj.createElement('p');
  privacyNoteEl.id = 'share-privacy-note';
  setElementClassName(privacyNoteEl, 'share-panel__privacy');

  const previewGroup = documentObj.createElement('div');
  setElementClassName(previewGroup, 'share-panel__preview-group');

  const previewLabelEl = documentObj.createElement('label');
  previewLabelEl.id = 'share-preview-label';
  setElementClassName(previewLabelEl, 'share-panel__preview-label');
  previewLabelEl.setAttribute('for', 'share-preview-textarea');

  const previewTextarea = documentObj.createElement('textarea');
  previewTextarea.id = 'share-preview-textarea';
  setElementClassName(previewTextarea, 'share-panel__preview');
  previewTextarea.readOnly = true;
  previewTextarea.setAttribute('readonly', '');
  previewTextarea.setAttribute('rows', '10');
  previewTextarea.setAttribute('aria-describedby', 'share-privacy-note');

  previewGroup.appendChild(previewLabelEl);
  previewGroup.appendChild(previewTextarea);

  const actionsRow = documentObj.createElement('div');
  setElementClassName(actionsRow, 'share-panel__actions');

  const copyBtn = documentObj.createElement('button');
  copyBtn.type = 'button';
  copyBtn.id = 'share-copy-btn';
  setElementClassName(copyBtn, 'btn-primary share-panel__btn share-panel__btn--copy');
  actionsRow.appendChild(copyBtn);

  let nativeShareBtn = null;
  if (hasNativeShare) {
    nativeShareBtn = documentObj.createElement('button');
    nativeShareBtn.type = 'button';
    nativeShareBtn.id = 'share-native-btn';
    setElementClassName(nativeShareBtn, 'btn-secondary share-panel__btn share-panel__btn--native');
    actionsRow.appendChild(nativeShareBtn);
  }

  const statusEl = documentObj.createElement('div');
  statusEl.id = 'share-status';
  setElementClassName(statusEl, 'share-panel__status');
  statusEl.setAttribute('role', 'status');
  statusEl.setAttribute('aria-live', 'polite');
  statusEl.setAttribute('aria-atomic', 'true');

  panelCard.appendChild(panelHeader);
  panelCard.appendChild(privacyNoteEl);
  panelCard.appendChild(previewGroup);
  panelCard.appendChild(actionsRow);
  panelCard.appendChild(statusEl);
  panel.appendChild(panelCard);
  panelContainer.appendChild(panel);

  function notifyStateChange() {
    if (typeof onStateChange === 'function') {
      onStateChange({
        isOpen,
        status: statusState ? { ...statusState } : null,
      });
    }
  }

  function renderStatus() {
    if (!statusState || !statusState.key) {
      statusEl.textContent = '';
      setElementClassName(statusEl, 'share-panel__status');
      return;
    }

    const message = t(`common.share.${statusState.key}`, null, activeLanguage);
    statusEl.textContent = message;
    setElementClassName(statusEl, `share-panel__status is-visible is-${statusState.tone}`);
  }

  function syncLocalizedTexts() {
    const payload = buildSharePayload(activeLanguage);

    toggleLabelEl.textContent = t('common.share.toggleLabel', null, activeLanguage);
    titleEl.textContent = t('common.share.panelTitle', null, activeLanguage);
    closeBtn.textContent = t('common.share.closeButton', null, activeLanguage);
    privacyNoteEl.textContent = t('common.share.privacyNote', null, activeLanguage);
    previewLabelEl.textContent = t('common.share.previewLabel', null, activeLanguage);
    previewTextarea.value = payload.clipboardText;
    copyBtn.textContent = t('common.share.copyButton', null, activeLanguage);

    if (nativeShareBtn) {
      nativeShareBtn.textContent = t('common.share.nativeShareButton', null, activeLanguage);
    }

    renderStatus();
  }

  function focusTriggerSafely() {
    if (
      toggleBtn &&
      typeof toggleBtn.focus === 'function' &&
      toggleBtn.isConnected !== false
    ) {
      toggleBtn.focus();
    }
  }

  function handleDocumentKeyDown(event) {
    if (isDestroyed || !isOpen || !event) {
      return;
    }
    if (event.key === 'Escape' || event.key === 'Esc') {
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      closePanel({ restoreFocus: true });
    }
  }

  function attachEscapeListener() {
    if (isEscapeBound || typeof documentObj.addEventListener !== 'function') {
      return;
    }
    documentObj.addEventListener('keydown', handleDocumentKeyDown);
    isEscapeBound = true;
  }

  function detachEscapeListener() {
    if (!isEscapeBound || typeof documentObj.removeEventListener !== 'function') {
      return;
    }
    documentObj.removeEventListener('keydown', handleDocumentKeyDown);
    isEscapeBound = false;
  }

  function syncOpenUI() {
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (toggleBtn.classList && typeof toggleBtn.classList.toggle === 'function') {
      toggleBtn.classList.toggle('is-active', isOpen);
    } else {
      setElementClassName(toggleBtn, isOpen ? 'share-toggle is-active' : 'share-toggle');
    }
    panel.hidden = !isOpen;
    if (isOpen) {
      attachEscapeListener();
    } else {
      detachEscapeListener();
    }
  }

  function openPanel() {
    if (isDestroyed) {
      return;
    }
    isOpen = true;
    syncOpenUI();
    notifyStateChange();
  }

  function closePanel({ restoreFocus = false } = {}) {
    if (isDestroyed) {
      return;
    }
    isOpen = false;
    syncOpenUI();
    notifyStateChange();
    if (restoreFocus) {
      focusTriggerSafely();
    }
  }

  function handleToggleClick() {
    if (isOpen) {
      closePanel({ restoreFocus: false });
    } else {
      openPanel();
    }
  }

  function handleCloseClick() {
    closePanel({ restoreFocus: true });
  }

  async function handleCopyClick() {
    if (isDestroyed) {
      return;
    }

    let result = { status: 'unsupported' };
    if (shareAdapter && typeof shareAdapter.copyInvite === 'function') {
      try {
        result = await shareAdapter.copyInvite(activeLanguage);
      } catch {
        result = { status: 'failed' };
      }
    }

    if (isDestroyed) {
      return;
    }

    if (result && result.status === 'copied') {
      statusState = { key: 'copiedSuccess', tone: 'success' };
    } else if (result && result.status === 'unsupported') {
      statusState = { key: 'copyUnsupported', tone: 'warning' };
    } else {
      statusState = { key: 'copyFailed', tone: 'error' };
    }

    renderStatus();
    notifyStateChange();
  }

  async function handleNativeShareClick() {
    if (isDestroyed) {
      return;
    }

    let result = { status: 'unsupported' };
    if (shareAdapter && typeof shareAdapter.nativeShare === 'function') {
      try {
        result = await shareAdapter.nativeShare(activeLanguage);
      } catch {
        result = { status: 'failed' };
      }
    }

    if (isDestroyed) {
      return;
    }

    if (result && result.status === 'shared') {
      statusState = { key: 'nativeShareSuccess', tone: 'success' };
    } else if (result && result.status === 'cancelled') {
      statusState = null;
    } else {
      statusState = { key: 'nativeShareFailed', tone: 'error' };
    }

    renderStatus();
    notifyStateChange();
  }

  toggleBtn.addEventListener('click', handleToggleClick);
  closeBtn.addEventListener('click', handleCloseClick);
  copyBtn.addEventListener('click', handleCopyClick);
  if (nativeShareBtn) {
    nativeShareBtn.addEventListener('click', handleNativeShareClick);
  }

  syncLocalizedTexts();
  syncOpenUI();

  function updateLanguage(nextLanguage) {
    if (isDestroyed) {
      return;
    }
    activeLanguage = normalizeLanguage(nextLanguage);
    syncLocalizedTexts();
  }

  function destroy() {
    if (isDestroyed) {
      return;
    }
    isDestroyed = true;
    detachEscapeListener();
    if (typeof toggleBtn.removeEventListener === 'function') {
      toggleBtn.removeEventListener('click', handleToggleClick);
    }
    if (typeof closeBtn.removeEventListener === 'function') {
      closeBtn.removeEventListener('click', handleCloseClick);
    }
    if (typeof copyBtn.removeEventListener === 'function') {
      copyBtn.removeEventListener('click', handleCopyClick);
    }
    if (nativeShareBtn && typeof nativeShareBtn.removeEventListener === 'function') {
      nativeShareBtn.removeEventListener('click', handleNativeShareClick);
    }
    clearElementChildren(triggerContainer);
    clearElementChildren(panelContainer);
  }

  return Object.freeze({
    open: openPanel,
    close: closePanel,
    updateLanguage,
    getState: () =>
      Object.freeze({
        isOpen,
        language: activeLanguage,
        status: statusState ? Object.freeze({ ...statusState }) : null,
      }),
    destroy,
  });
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
 * Merender lencana privasi dan atribusi global pada footer.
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
        </div>

        <p class="site-footer__text">${t('common.footerText')}</p>
        ${CreatorSignature()}
      </div>
    </footer>
  `;
}
