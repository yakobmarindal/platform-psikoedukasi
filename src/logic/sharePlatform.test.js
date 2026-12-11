import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  buildSharePayload,
  CANONICAL_APP_URL,
  createShareAdapter,
} from './sharePlatform.js';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SHARE_MODULE_PATH = path.join(CURRENT_DIR, 'sharePlatform.js');

function countOccurrences(haystack, needle) {
  if (!needle) {
    return 0;
  }
  return haystack.split(needle).length - 1;
}

describe('A. buildSharePayload — Determinisme, Format WhatsApp, & URL Kanonis', () => {
  it('menghasilkan payload bahasa ID yang akurat, beku, dan berformat WhatsApp', () => {
    assert.equal(CANONICAL_APP_URL, 'https://platform-psikoedukasi.netlify.app');

    const payload = buildSharePayload('id');
    assert.equal(Object.isFrozen(payload), true);
    assert.equal(payload.title, 'Platform Asesmen Mandiri & Psikoedukasi Interaktif');
    assert.equal(payload.url, CANONICAL_APP_URL);
    assert.equal(payload.text.includes(CANONICAL_APP_URL), false);
    assert.equal(payload.text.endsWith(CANONICAL_APP_URL), false);
    assert.equal(payload.clipboardText, `${payload.text}\n${CANONICAL_APP_URL}`);
    assert.equal(countOccurrences(payload.clipboardText, CANONICAL_APP_URL), 1);

    const lines = payload.clipboardText.split('\n');
    assert.equal(lines[lines.length - 1], CANONICAL_APP_URL);
    assert.ok(payload.text.includes('*Platform Asesmen Mandiri & Psikoedukasi Interaktif*'));
    assert.equal(countOccurrences(payload.text, '\n• '), 3);
    assert.ok(payload.text.includes('6 referensi APA 7'));
    assert.ok(payload.text.includes('PDF A4 (2 halaman)'));
    assert.ok(payload.text.includes('100% gratis, tanpa login, dan tanpa pelacakan data pribadi'));
    assert.ok(payload.text.endsWith('Coba langsung di sini:'));
  });

  it('menghasilkan payload bahasa EN yang akurat, beku, dan berformat WhatsApp', () => {
    const payload = buildSharePayload('en');
    assert.equal(Object.isFrozen(payload), true);
    assert.equal(payload.title, 'Interactive Self-Assessment & Psychoeducation Platform');
    assert.equal(payload.url, CANONICAL_APP_URL);
    assert.equal(payload.text.includes(CANONICAL_APP_URL), false);
    assert.equal(payload.text.endsWith(CANONICAL_APP_URL), false);
    assert.equal(payload.clipboardText, `${payload.text}\n${CANONICAL_APP_URL}`);
    assert.equal(countOccurrences(payload.clipboardText, CANONICAL_APP_URL), 1);

    const lines = payload.clipboardText.split('\n');
    assert.equal(lines[lines.length - 1], CANONICAL_APP_URL);
    assert.ok(payload.text.includes('*Interactive Self-Assessment & Psychoeducation Platform*'));
    assert.equal(countOccurrences(payload.text, '\n• '), 3);
    assert.ok(payload.text.includes('6 canonical APA 7 references'));
    assert.ok(payload.text.includes('2-page A4 PDF'));
    assert.ok(payload.text.includes('100% free, no sign-up required, and zero-tracking'));
    assert.ok(payload.text.endsWith('Try it here:'));
  });

  it('fallback bahasa tidak dikenal, null, dan undefined selalu menghasilkan payload ID', () => {
    const expectedId = buildSharePayload('id');

    for (const input of ['fr', 'de', 'EN', 'ID', '', null, undefined, 42, {}]) {
      const payload = buildSharePayload(input);
      assert.deepEqual(payload, expectedId);
      assert.equal(Object.isFrozen(payload), true);
    }
  });

  it('deterministik, tidak memiliki nilai wajib kosong, dan Object.freeze mencegah mutasi', () => {
    const firstId = buildSharePayload('id');
    const secondId = buildSharePayload('id');
    const firstEn = buildSharePayload('en');
    const secondEn = buildSharePayload('en');

    assert.deepEqual(firstId, secondId);
    assert.deepEqual(firstEn, secondEn);
    assert.notDeepEqual(firstId, firstEn);

    for (const payload of [firstId, firstEn]) {
      for (const prop of ['title', 'text', 'url', 'clipboardText']) {
        assert.equal(typeof payload[prop], 'string');
        assert.ok(payload[prop].trim().length > 0, `Properti ${prop} tidak boleh kosong`);
      }

      assert.throws(() => {
        payload.url = 'https://evil.example/';
      }, TypeError);
      assert.throws(() => {
        payload.text = 'diubah';
      }, TypeError);
    }
  });
});

describe('B. Isolasi Data Pribadi pada sharePlatform.js', () => {
  it('tidak mengimpor modul asesmen/refleksi/state, hanya menerima parameter bahasa, dan bebas data sesi', () => {
    assert.equal(buildSharePayload.length, 1);

    const source = readFileSync(SHARE_MODULE_PATH, 'utf8');
    const codeOnly = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

    assert.equal(/\bimport\s+/.test(codeOnly), false, 'sharePlatform.js tidak boleh mengimpor modul lain');
    assert.equal(/scoring|reflectionItems|recommendation|actionPlan|sessionSheet|appState/i.test(codeOnly), false);
    assert.equal(/\bnavigator\b|\bdocument\b|\bwindow\b|\blocation\b/.test(codeOnly), false);

    // Melewatkan objek menyerupai data sesi tetap mengembalikan payload ID murni tanpa menyertakan isinya
    const payloadFromSessionLike = buildSharePayload({
      language: 'en',
      totalScore: 24,
      zone: 'high-load',
      answers: { 'academic-1': 3 },
      reflectionNotes: 'catatan rahasia pribadi',
    });
    assert.deepEqual(payloadFromSessionLike, buildSharePayload('id'));
    for (const value of Object.values(payloadFromSessionLike)) {
      assert.equal(value.includes('24'), false);
      assert.equal(value.includes('high-load'), false);
      assert.equal(value.includes('catatan rahasia'), false);
      assert.equal(value.includes('academic-1'), false);
    }
  });
});

describe('C. createShareAdapter — copyInvite (Clipboard API & Fallback Textarea)', () => {
  it('bersifat pasif saat adapter dibuat dan menyalin clipboardText tepat saat dipanggil', async () => {
    let writeCalls = 0;
    let shareCalls = 0;
    let createElementCalls = 0;
    let writtenValue = '';

    const adapter = createShareAdapter({
      clipboard: {
        writeText: async (text) => {
          writeCalls += 1;
          writtenValue = text;
        },
      },
      shareFn: async () => {
        shareCalls += 1;
      },
      documentObj: {
        createElement: () => {
          createElementCalls += 1;
          return {};
        },
        body: { appendChild() {} },
        execCommand: () => true,
      },
    });

    assert.equal(writeCalls, 0);
    assert.equal(shareCalls, 0);
    assert.equal(createElementCalls, 0);

    const resId = await adapter.copyInvite('id');
    assert.deepEqual(resId, { status: 'copied', method: 'clipboard' });
    assert.equal(writeCalls, 1);
    assert.equal(createElementCalls, 0);
    assert.equal(writtenValue, buildSharePayload('id').clipboardText);

    const resEn = await adapter.copyInvite('en');
    assert.deepEqual(resEn, { status: 'copied', method: 'clipboard' });
    assert.equal(writeCalls, 2);
    assert.equal(writtenValue, buildSharePayload('en').clipboardText);
  });

  it('menggunakan fallback textarea dengan readonly, aria-hidden, cleanup di finally, dan pemulihan fokus', async () => {
    const events = [];
    const attrs = {};
    let currentFocus = {
      name: 'trigger-button',
      focus(opts) {
        events.push(['restore-focus', opts]);
      },
    };

    const fakeTextarea = {
      value: '',
      readOnly: false,
      style: {},
      parentNode: null,
      setAttribute(name, val) {
        attrs[name] = val;
      },
      focus() {
        events.push(['textarea-focus']);
      },
      select() {
        events.push(['textarea-select']);
      },
      setSelectionRange(start, end) {
        events.push(['textarea-range', start, end]);
      },
      remove() {
        events.push(['textarea-remove']);
        this.parentNode = null;
      },
    };

    const body = {
      children: [],
      appendChild(el) {
        events.push(['body-append']);
        el.parentNode = body;
        this.children.push(el);
      },
    };

    const documentObj = {
      activeElement: currentFocus,
      body,
      createElement(tag) {
        assert.equal(tag, 'textarea');
        events.push(['create-textarea']);
        return fakeTextarea;
      },
      execCommand(cmd) {
        events.push(['execCommand', cmd]);
        return cmd === 'copy';
      },
    };

    // Skenario 1: Clipboard API tidak tersedia -> fallback berhasil
    const noClipboardAdapter = createShareAdapter({
      clipboard: null,
      documentObj,
    });
    const res1 = await noClipboardAdapter.copyInvite('id');
    assert.deepEqual(res1, { status: 'copied', method: 'fallback' });
    assert.equal(fakeTextarea.value, buildSharePayload('id').clipboardText);
    assert.equal(fakeTextarea.readOnly, true);
    assert.equal(attrs.readonly, '');
    assert.equal(attrs['aria-hidden'], 'true');
    assert.equal(fakeTextarea.parentNode, null);
    assert.ok(events.some((e) => e[0] === 'textarea-remove'));
    assert.ok(events.some((e) => e[0] === 'restore-focus'));

    // Skenario 2: Clipboard API menolak -> fallback berhasil
    events.length = 0;
    const rejectingClipboardAdapter = createShareAdapter({
      clipboard: {
        writeText: async () => {
          throw new Error('NotAllowedError');
        },
      },
      documentObj,
    });
    const res2 = await rejectingClipboardAdapter.copyInvite('en');
    assert.deepEqual(res2, { status: 'copied', method: 'fallback' });
    assert.equal(fakeTextarea.value, buildSharePayload('en').clipboardText);
    assert.ok(events.some((e) => e[0] === 'textarea-remove'));
    assert.ok(events.some((e) => e[0] === 'restore-focus'));
  });

  it('menangani fallback false, fallback error, execCommand tidak tersedia, dan documentObj null tanpa error tak tertangani', async () => {
    let cleanedUpOnFalse = false;
    let cleanedUpOnThrow = false;
    let restoredOnThrow = false;

    const makeDoc = (execImpl, onRemove, onRestore) => ({
      activeElement: {
        focus() {
          if (onRestore) onRestore();
        },
      },
      createElement: () => ({
        value: '',
        readOnly: false,
        style: {},
        setAttribute() {},
        focus() {},
        select() {},
        setSelectionRange() {},
        remove() {
          onRemove();
        },
      }),
      body: { appendChild() {} },
      execCommand: execImpl,
    });

    // Fallback mengembalikan false -> failed + cleanup tetap berjalan
    const falseAdapter = createShareAdapter({
      clipboard: null,
      documentObj: makeDoc(
        () => false,
        () => {
          cleanedUpOnFalse = true;
        },
      ),
    });
    assert.deepEqual(await falseAdapter.copyInvite('id'), { status: 'failed' });
    assert.equal(cleanedUpOnFalse, true);

    // Fallback melempar error -> failed + cleanup & pemulihan fokus tetap berjalan di finally
    const throwAdapter = createShareAdapter({
      clipboard: null,
      documentObj: makeDoc(
        () => {
          throw new Error('execCommand blocked');
        },
        () => {
          cleanedUpOnThrow = true;
        },
        () => {
          restoredOnThrow = true;
        },
      ),
    });
    assert.deepEqual(await throwAdapter.copyInvite('id'), { status: 'failed' });
    assert.equal(cleanedUpOnThrow, true);
    assert.equal(restoredOnThrow, true);

    // execCommand tidak tersedia & clipboard tidak tersedia -> unsupported
    const noExecAdapter = createShareAdapter({
      clipboard: null,
      documentObj: {
        createElement: () => ({}),
        body: { appendChild() {} },
      },
    });
    assert.deepEqual(await noExecAdapter.copyInvite('id'), { status: 'unsupported' });

    // documentObj tidak tersedia & clipboard tidak tersedia -> unsupported
    const noBothAdapter = createShareAdapter({
      clipboard: null,
      documentObj: null,
    });
    assert.deepEqual(await noBothAdapter.copyInvite('id'), { status: 'unsupported' });

    // Clipboard menolak & documentObj null -> failed
    const rejectOnlyAdapter = createShareAdapter({
      clipboard: {
        writeText: async () => {
          throw new Error('Denied');
        },
      },
      documentObj: null,
    });
    assert.deepEqual(await rejectOnlyAdapter.copyInvite('id'), { status: 'failed' });
  });
});

describe('D. createShareAdapter — nativeShare (Web Share API & AbortError)', () => {
  it('memanggil shareFn dengan title, text tanpa URL ganda, dan url kanonis saat dipicu', async () => {
    const received = [];
    const adapter = createShareAdapter({
      shareFn: async (data) => {
        received.push(data);
      },
    });

    assert.equal(received.length, 0);

    const resId = await adapter.nativeShare('id');
    assert.deepEqual(resId, { status: 'shared' });
    assert.equal(received.length, 1);
    assert.deepEqual(Object.keys(received[0]).sort(), ['text', 'title', 'url']);
    assert.equal(received[0].title, buildSharePayload('id').title);
    assert.equal(received[0].text, buildSharePayload('id').text);
    assert.equal(received[0].url, CANONICAL_APP_URL);
    assert.equal(received[0].text.includes(CANONICAL_APP_URL), false);

    const resEn = await adapter.nativeShare('en');
    assert.deepEqual(resEn, { status: 'shared' });
    assert.equal(received.length, 2);
    assert.equal(received[1].title, buildSharePayload('en').title);
    assert.equal(received[1].text, buildSharePayload('en').text);
    assert.equal(received[1].url, CANONICAL_APP_URL);
    assert.equal(received[1].text.includes(CANONICAL_APP_URL), false);
  });

  it('mengembalikan unsupported bila shareFn tidak tersedia', async () => {
    const adapter = createShareAdapter({ shareFn: null });
    assert.deepEqual(await adapter.nativeShare('id'), { status: 'unsupported' });
  });

  it('menangani AbortError sebagai cancelled dan error lain sebagai failed tanpa throw', async () => {
    const abortError = new Error('Share canceled by user');
    abortError.name = 'AbortError';

    const cancelAdapter = createShareAdapter({
      shareFn: async () => {
        throw abortError;
      },
    });
    assert.deepEqual(await cancelAdapter.nativeShare('id'), { status: 'cancelled' });

    const failAdapter = createShareAdapter({
      shareFn: async () => {
        throw new TypeError('Invalid share data');
      },
    });
    assert.deepEqual(await failAdapter.nativeShare('en'), { status: 'failed' });
  });
});
