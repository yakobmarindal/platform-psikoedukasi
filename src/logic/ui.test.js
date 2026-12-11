import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { DEFAULT_LANGUAGE, setLanguage } from '../i18n/i18n.js';
import { id as idDict } from '../i18n/id.js';
import { en as enDict } from '../i18n/en.js';
import { HomeView } from '../components/HomeView.js';
import { ReflectionView, ScoreSummaryCard } from '../components/ReflectionView.js';
import { ResourcesView } from '../components/ResourcesView.js';
import { mountHeaderShareControl, SiteFooter, SiteHeader } from '../components/SiteChrome.js';
import { calculateReflectionScore } from './scoring.js';
import { getPsychoeducationRecommendation } from './recommendation.js';
import { buildSharePayload, CANONICAL_APP_URL, createShareAdapter } from './sharePlatform.js';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = path.resolve(CURRENT_DIR, '..');

/**
 * Mock DOM minimal untuk menguji kontrak antarmuka Share berbasis DOM API murni
 * (createElement, textContent, value, appendChild, replaceChildren, event listener, fokus)
 * sekaligus mendeteksi segala upaya akses innerHTML / insertAdjacentHTML.
 */
function createMinimalMockDocument() {
  const docListeners = new Map();
  let activeElement = null;
  let innerHtmlTouchCount = 0;

  class MockElement {
    constructor(tagName) {
      this.tagName = String(tagName).toUpperCase();
      this.id = '';
      this.type = '';
      this.className = '';
      this.textContent = '';
      this.value = '';
      this.hidden = false;
      this.readOnly = false;
      this.isConnected = true;
      this.parentNode = null;
      this.children = [];
      this.attributes = new Map();
      this.listeners = new Map();
      this.style = {};
      this.focusCount = 0;
      this.classList = {
        toggle: (cls, force) => {
          const set = new Set(this.className.split(/\s+/).filter(Boolean));
          const shouldAdd = force === undefined ? !set.has(cls) : Boolean(force);
          if (shouldAdd) set.add(cls);
          else set.delete(cls);
          this.className = [...set].join(' ');
        },
        contains: (cls) => this.className.split(/\s+/).filter(Boolean).includes(cls),
      };
    }

    get firstChild() {
      return this.children[0] || null;
    }

    get innerHTML() {
      innerHtmlTouchCount += 1;
      throw new Error('innerHTML dilarang pada jalur fitur Share');
    }

    set innerHTML(_val) {
      innerHtmlTouchCount += 1;
      throw new Error('innerHTML dilarang pada jalur fitur Share');
    }

    insertAdjacentHTML() {
      innerHtmlTouchCount += 1;
      throw new Error('insertAdjacentHTML dilarang pada jalur fitur Share');
    }

    setAttribute(name, value) {
      this.attributes.set(name, String(value));
      if (name === 'id') this.id = String(value);
      if (name === 'class') this.className = String(value);
    }

    getAttribute(name) {
      if (name === 'id' && this.id) return this.id;
      return this.attributes.has(name) ? this.attributes.get(name) : null;
    }

    appendChild(child) {
      child.parentNode = this;
      this.children.push(child);
      return child;
    }

    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx >= 0) {
        this.children.splice(idx, 1);
        child.parentNode = null;
      }
      return child;
    }

    replaceChildren(...nodes) {
      for (const existing of this.children) {
        existing.parentNode = null;
      }
      this.children = [];
      for (const node of nodes) {
        this.appendChild(node);
      }
    }

    addEventListener(type, fn) {
      if (!this.listeners.has(type)) {
        this.listeners.set(type, new Set());
      }
      this.listeners.get(type).add(fn);
    }

    removeEventListener(type, fn) {
      if (this.listeners.has(type)) {
        this.listeners.get(type).delete(fn);
      }
    }

    async click() {
      const handlers = [...(this.listeners.get('click') || [])];
      for (const fn of handlers) {
        await fn({ target: this, preventDefault() {} });
      }
    }

    focus() {
      this.focusCount += 1;
      activeElement = this;
    }

    findById(targetId) {
      if (this.id === targetId) return this;
      for (const child of this.children) {
        const found = child.findById(targetId);
        if (found) return found;
      }
      return null;
    }

    findAllById(targetId, acc = []) {
      if (this.id === targetId) acc.push(this);
      for (const child of this.children) {
        child.findAllById(targetId, acc);
      }
      return acc;
    }
  }

  const documentObj = {
    createElement: (tag) => new MockElement(tag),
    createElementNS: (_ns, tag) => new MockElement(tag),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) {
        docListeners.set(type, new Set());
      }
      docListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      if (docListeners.has(type)) {
        docListeners.get(type).delete(fn);
      }
    },
    dispatchKeydown(key) {
      let prevented = false;
      const event = {
        key,
        preventDefault() {
          prevented = true;
        },
      };
      const handlers = [...(docListeners.get('keydown') || [])];
      for (const fn of handlers) {
        fn(event);
      }
      return { prevented, listenerCount: handlers.length };
    },
    getKeydownListenerCount() {
      return (docListeners.get('keydown') || new Set()).size;
    },
    get activeElement() {
      return activeElement;
    },
    get innerHtmlTouchCount() {
      return innerHtmlTouchCount;
    },
  };

  return {
    documentObj,
    triggerContainer: new MockElement('div'),
    panelContainer: new MockElement('div'),
  };
}

afterEach(() => {
  setLanguage(DEFAULT_LANGUAGE);
});

describe('UI Share — Penghapusan Fitur Lama, Slot Header, & Print Stylesheet', () => {
  it('tidak menyisakan tombol Share lama di footer maupun ringkasan skor dan menyediakan slot Share header tunggal', () => {
    const answers = {
      'academic-1': 2,
      'academic-2': 2,
      'academic-3': 2,
      'energy-1': 1,
      'energy-2': 1,
      'energy-3': 1,
      'focus-1': 1,
      'focus-2': 1,
      'focus-3': 1,
    };
    const result = calculateReflectionScore(answers);
    const recommendation = getPsychoeducationRecommendation(result);

    for (const viewHtml of [
      HomeView(),
      ReflectionView({ answers, result, recommendation }),
      ResourcesView(),
    ]) {
      assert.equal(viewHtml.includes('id="footer-share-btn"'), false);
      assert.equal(viewHtml.includes('id="footer-share-box"'), false);
      assert.equal(viewHtml.includes('id="summary-share-btn"'), false);
      assert.equal(viewHtml.includes('id="summary-share-feedback"'), false);
      assert.equal(viewHtml.includes('id="summary-share-manual"'), false);
      assert.equal(viewHtml.includes('data-action="share-platform"'), false);

      assert.equal((viewHtml.match(/id="share-control-slot"/g) || []).length, 1);
      assert.equal((viewHtml.match(/id="share-panel-slot"/g) || []).length, 1);
    }

    const headerHtml = SiteHeader({ activeView: 'home' });
    assert.ok(headerHtml.includes('id="share-control-slot"'));
    assert.ok(headerHtml.includes('class="lang-switcher"'));

    const footerHtml = SiteFooter();
    assert.equal(footerHtml.includes('share'), false);

    const summaryHtml = ScoreSummaryCard(result);
    assert.equal(summaryHtml.includes('share'), false);
  });

  it('menyembunyikan seluruh elemen Share pada @media print tanpa menyembunyikan konten laporan A4', () => {
    const mainCss = readFileSync(path.join(SRC_ROOT, 'styles/main.css'), 'utf8');
    const printCss = mainCss.slice(mainCss.indexOf('@media print'));

    for (const selector of [
      '#share-toggle-btn',
      '#share-panel',
      '.share-panel',
      '.share-panel__preview',
      '.share-panel__privacy',
      '.share-panel__status',
      '.share-panel__btn--native',
    ]) {
      assert.ok(printCss.includes(selector), `@media print wajib menyembunyikan ${selector}`);
    }
    assert.ok(printCss.includes('display: none !important;'));
    assert.ok(mainCss.includes('@media (prefers-reduced-motion: reduce)'));
  });
});

describe('UI Share — Interaksi Disclosure, Keyboard/Escape, Fokus, Bahasa, & Adapter', () => {
  it('merender satu tombol Share aksesibel tanpa innerHTML, membuka/menutup panel, Escape, dan fokus', () => {
    const { documentObj, triggerContainer, panelContainer } = createMinimalMockDocument();
    let copyCalls = 0;
    let nativeCalls = 0;

    const adapter = {
      copyInvite: async () => {
        copyCalls += 1;
        return { status: 'copied', method: 'clipboard' };
      },
      nativeShare: async () => {
        nativeCalls += 1;
        return { status: 'shared' };
      },
    };

    const controller = mountHeaderShareControl({
      triggerContainer,
      panelContainer,
      documentObj,
      shareAdapter: adapter,
      language: 'id',
      isNativeShareSupported: false,
    });

    assert.equal(documentObj.innerHtmlTouchCount, 0);
    assert.equal(triggerContainer.findAllById('share-toggle-btn').length, 1);
    assert.equal(panelContainer.findAllById('share-panel').length, 1);

    const toggleBtn = triggerContainer.findById('share-toggle-btn');
    const panel = panelContainer.findById('share-panel');
    const closeBtn = panelContainer.findById('share-close-btn');
    const preview = panelContainer.findById('share-preview-textarea');
    const status = panelContainer.findById('share-status');

    // Keadaan awal tertutup & pasif
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'false');
    assert.equal(toggleBtn.getAttribute('aria-controls'), 'share-panel');
    assert.equal(panel.hidden, true);
    assert.equal(panelContainer.findById('share-native-btn'), null);
    assert.equal(status.getAttribute('role'), 'status');
    assert.equal(status.getAttribute('aria-live'), 'polite');
    assert.equal(preview.readOnly, true);
    assert.equal(preview.value, buildSharePayload('id').clipboardText);
    assert.equal(copyCalls, 0);
    assert.equal(nativeCalls, 0);

    // Escape saat panel tertutup tidak ditangkap
    const escClosed = documentObj.dispatchKeydown('Escape');
    assert.equal(escClosed.listenerCount, 0);
    assert.equal(escClosed.prevented, false);

    // Klik pemicu membuka panel tanpa memanggil copy atau nativeShare
    toggleBtn.click();
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'true');
    assert.equal(panel.hidden, false);
    assert.equal(documentObj.getKeydownListenerCount(), 1);
    assert.equal(copyCalls, 0);
    assert.equal(nativeCalls, 0);

    // Escape menutup panel dan mengembalikan fokus ke #share-toggle-btn
    const escOpen = documentObj.dispatchKeydown('Escape');
    assert.equal(escOpen.prevented, true);
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'false');
    assert.equal(panel.hidden, true);
    assert.equal(documentObj.activeElement, toggleBtn);
    assert.equal(documentObj.getKeydownListenerCount(), 0);

    // Buka lagi lalu klik tombol Tutup mengembalikan fokus ke #share-toggle-btn
    toggleBtn.click();
    assert.equal(panel.hidden, false);
    const prevFocusCount = toggleBtn.focusCount;
    closeBtn.click();
    assert.equal(panel.hidden, true);
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'false');
    assert.equal(toggleBtn.focusCount, prevFocusCount + 1);
    assert.equal(documentObj.innerHtmlTouchCount, 0);

    controller.destroy();
    assert.equal(documentObj.getKeydownListenerCount(), 0);
    assert.equal(triggerContainer.children.length, 0);
    assert.equal(panelContainer.children.length, 0);
  });

  it('memperbarui pratinjau, label, dan status lintas bahasa ID <-> EN tanpa mereset data refleksi', async () => {
    const { documentObj, triggerContainer, panelContainer } = createMinimalMockDocument();
    let copyCalls = 0;

    const adapter = createShareAdapter({
      clipboard: {
        writeText: async () => {
          copyCalls += 1;
        },
      },
    });

    const controller = mountHeaderShareControl({
      triggerContainer,
      panelContainer,
      documentObj,
      shareAdapter: adapter,
      language: 'id',
      isNativeShareSupported: true,
    });

    const toggleBtn = triggerContainer.findById('share-toggle-btn');
    const titleEl = panelContainer.findById('share-panel-title');
    const privacyEl = panelContainer.findById('share-privacy-note');
    const previewEl = panelContainer.findById('share-preview-textarea');
    const copyBtn = panelContainer.findById('share-copy-btn');
    const nativeBtn = panelContainer.findById('share-native-btn');
    const closeBtn = panelContainer.findById('share-close-btn');
    const statusEl = panelContainer.findById('share-status');

    // Buka & klik salin pada ID
    toggleBtn.click();
    await copyBtn.click();
    assert.equal(copyCalls, 1);
    assert.equal(statusEl.textContent, idDict.common.share.copiedSuccess);
    assert.equal(previewEl.value, buildSharePayload('id').clipboardText);
    assert.ok(previewEl.value.endsWith(`\n${CANONICAL_APP_URL}`));

    // Simulasikan state refleksi aktif saat ganti bahasa
    const reflectionAnswers = { 'academic-1': 3, 'energy-2': 2 };
    setLanguage('en');
    controller.updateLanguage('en');

    // Ganti bahasa tidak memicu copy otomatis dan memperbarui seluruh elemen ke EN
    assert.equal(copyCalls, 1);
    assert.equal(titleEl.textContent, enDict.common.share.panelTitle);
    assert.equal(privacyEl.textContent, enDict.common.share.privacyNote);
    assert.equal(copyBtn.textContent, enDict.common.share.copyButton);
    assert.equal(nativeBtn.textContent, enDict.common.share.nativeShareButton);
    assert.equal(closeBtn.textContent, enDict.common.share.closeButton);
    assert.equal(statusEl.textContent, enDict.common.share.copiedSuccess);
    assert.equal(previewEl.value, buildSharePayload('en').clipboardText);
    assert.ok(previewEl.value.endsWith(`\n${CANONICAL_APP_URL}`));

    // Data refleksi tetap utuh di tampilan EN
    const reflectionEnHtml = ReflectionView({ answers: reflectionAnswers });
    assert.equal((reflectionEnHtml.match(/\bchecked\b/g) || []).length, 2);
    assert.deepEqual(reflectionAnswers, { 'academic-1': 3, 'energy-2': 2 });

    controller.destroy();
  });

  it('menampilkan status sukses hanya jika salin berhasil, gagal/unsupported secara jujur, dan native share hanya setelah klik', async () => {
    const { documentObj, triggerContainer, panelContainer } = createMinimalMockDocument();

    // 1. Copy gagal -> tidak boleh tampilkan pesan sukses
    const failAdapter = createShareAdapter({
      clipboard: {
        writeText: async () => {
          throw new Error('Blocked');
        },
      },
      shareFn: null,
      documentObj: null,
    });

    const c1 = mountHeaderShareControl({
      triggerContainer,
      panelContainer,
      documentObj,
      shareAdapter: failAdapter,
      language: 'id',
      isNativeShareSupported: false,
    });

    const copyBtn1 = panelContainer.findById('share-copy-btn');
    const status1 = panelContainer.findById('share-status');
    await copyBtn1.click();
    assert.equal(status1.textContent, idDict.common.share.copyFailed);
    assert.notEqual(status1.textContent, idDict.common.share.copiedSuccess);
    c1.destroy();

    // 2. Copy unsupported -> tampilkan instruksi manual
    const unsupportedAdapter = createShareAdapter({
      clipboard: null,
      shareFn: null,
      documentObj: null,
    });
    const c2 = mountHeaderShareControl({
      triggerContainer,
      panelContainer,
      documentObj,
      shareAdapter: unsupportedAdapter,
      language: 'en',
      isNativeShareSupported: false,
    });
    await panelContainer.findById('share-copy-btn').click();
    assert.equal(
      panelContainer.findById('share-status').textContent,
      enDict.common.share.copyUnsupported,
    );
    c2.destroy();

    // 3. Native share hanya tampil saat didukung, hanya dipanggil saat diklik, dan AbortError senyap
    let nativeCallCount = 0;
    let shouldAbort = true;
    const nativeAdapter = createShareAdapter({
      shareFn: async () => {
        nativeCallCount += 1;
        if (shouldAbort) {
          const err = new Error('User cancelled');
          err.name = 'AbortError';
          throw err;
        }
      },
    });

    const c3 = mountHeaderShareControl({
      triggerContainer,
      panelContainer,
      documentObj,
      shareAdapter: nativeAdapter,
      language: 'id',
      isNativeShareSupported: true,
    });

    assert.equal(nativeCallCount, 0);
    const nativeBtn = panelContainer.findById('share-native-btn');
    const status3 = panelContainer.findById('share-status');
    assert.ok(nativeBtn);

    // AbortError -> tidak menampilkan pesan error
    await nativeBtn.click();
    assert.equal(nativeCallCount, 1);
    assert.equal(status3.textContent, '');

    // Berhasil -> tampilkan pesan sukses
    shouldAbort = false;
    await nativeBtn.click();
    assert.equal(nativeCallCount, 2);
    assert.equal(status3.textContent, idDict.common.share.nativeShareSuccess);

    c3.destroy();
  });
});
