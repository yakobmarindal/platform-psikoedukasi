import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(CURRENT_DIR, '../..');
const SRC_ROOT = path.resolve(CURRENT_DIR, '..');

function collectRuntimeFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectRuntimeFiles(fullPath));
    } else if (
      (entry.endsWith('.js') || entry.endsWith('.css')) &&
      !entry.endsWith('.test.js')
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

function stripJsComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}

describe('Audit Privasi Zero-Tracking — Penyimpanan, Jaringan, Resource Eksternal, & Widget Pihak Ketiga', () => {
  it('seluruh kode sumber runtime dan index.html bebas storage persisten, network API, analytics, dan widget pihak ketiga', () => {
    const runtimeFiles = collectRuntimeFiles(SRC_ROOT);
    const indexHtmlPath = path.join(PROJECT_ROOT, 'index.html');
    const allTargets = [...runtimeFiles, indexHtmlPath];

    const forbiddenPatterns = [
      { name: 'localStorage', regex: /\blocalStorage\b/i },
      { name: 'sessionStorage', regex: /\bsessionStorage\b/i },
      { name: 'document.cookie', regex: /\bdocument\.cookie\b/i },
      { name: 'IndexedDB', regex: /\bindexedDB\b/i },
      { name: 'Cache API', regex: /\bcaches\.(?:open|match|keys|delete)\b/i },
      { name: 'fetch()', regex: /\bfetch\s*\(/i },
      { name: 'XMLHttpRequest', regex: /\bXMLHttpRequest\b/i },
      { name: 'WebSocket', regex: /\bWebSocket\b/i },
      { name: 'EventSource', regex: /\bEventSource\b/i },
      { name: 'navigator.sendBeacon', regex: /\bsendBeacon\b/i },
      {
        name: 'Analytics / Tracking SDK',
        regex: /\b(?:gtag|google-analytics|googletagmanager|plausible|mixpanel|amplitude|hotjar|fbq|matomo|posthog)\b/i,
      },
      {
        name: 'Third-party sharing widget / intent URL',
        regex: /(?:addthis|sharethis|addtoany|api\.whatsapp\.com|wa\.me|twitter\.com\/intent|facebook\.com\/sharer)/i,
      },
      { name: 'External script tag', regex: /<script\b[^>]*\bsrc\s*=\s*["']https?:/i },
      { name: 'External image tag', regex: /<img\b[^>]*\bsrc\s*=\s*["']https?:/i },
      { name: 'External audio tag', regex: /<audio\b[^>]*\bsrc\s*=\s*["']https?:/i },
      { name: 'External iframe tag', regex: /<iframe\b/i },
      { name: 'External CSS url() / @font-face font', regex: /url\(\s*['"]?https?:/i },
      { name: 'External @import', regex: /@import\s+(?:url\()?\s*['"]?https?:/i },
    ];

    for (const filePath of allTargets) {
      const raw = readFileSync(filePath, 'utf8');
      const inspected = filePath.endsWith('.js') ? stripJsComments(raw) : raw;
      const relPath = path.relative(PROJECT_ROOT, filePath);

      for (const rule of forbiddenPatterns) {
        assert.equal(
          rule.regex.test(inspected),
          false,
          `Pelanggaran privasi (${rule.name}) ditemukan pada ${relPath}`,
        );
      }
    }
  });

  it('tidak ada jalur fitur Share lama (src/logic/share.js atau handler lama) yang tersisa', () => {
    assert.equal(
      existsSync(path.join(SRC_ROOT, 'logic/share.js')),
      false,
      'Berkas lama src/logic/share.js harus dihapus setelah digantikan sharePlatform.js',
    );
    assert.equal(
      existsSync(path.join(SRC_ROOT, 'logic/sharePlatform.js')),
      true,
      'Berkas kanonis src/logic/sharePlatform.js wajib ada',
    );

    const mainJs = stripJsComments(readFileSync(path.join(SRC_ROOT, 'main.js'), 'utf8'));
    assert.equal(mainJs.includes('./logic/share.js'), false);
    assert.equal(mainJs.includes('bindShareButtons'), false);
    assert.equal(mainJs.includes('buildSafeShareText'), false);
    assert.equal(mainJs.includes('copySharePayload'), false);
  });
});

describe('Audit Jalur Fitur Share — Larangan innerHTML & Batas Penggunaan Clipboard/Web Share API', () => {
  it('jalur fitur Share (sharePlatform.js & mountHeaderShareControl) tidak memakai innerHTML maupun insertAdjacentHTML', () => {
    const sharePlatformCode = stripJsComments(
      readFileSync(path.join(SRC_ROOT, 'logic/sharePlatform.js'), 'utf8'),
    );
    assert.equal(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/i.test(sharePlatformCode), false);

    const siteChromeRaw = readFileSync(path.join(SRC_ROOT, 'components/SiteChrome.js'), 'utf8');
    const mountStart = siteChromeRaw.indexOf('export function mountHeaderShareControl');
    const creatorStart = siteChromeRaw.indexOf('export function CreatorSignature');
    assert.ok(mountStart > 0 && creatorStart > mountStart);

    const shareUiCode = stripJsComments(siteChromeRaw.slice(mountStart, creatorStart));
    assert.equal(
      /innerHTML|outerHTML|insertAdjacentHTML|document\.write/i.test(shareUiCode),
      false,
      'mountHeaderShareControl tidak boleh menggunakan innerHTML atau insertAdjacentHTML',
    );

    const mainJsRaw = readFileSync(path.join(SRC_ROOT, 'main.js'), 'utf8');
    const mountShareStart = mainJsRaw.indexOf('function mountShareControlInHeader');
    const mountShareEnd = mainJsRaw.indexOf('function bindPrintButtons');
    assert.ok(mountShareStart > 0 && mountShareEnd > mountShareStart);
    const mainShareSection = stripJsComments(mainJsRaw.slice(mountShareStart, mountShareEnd));
    assert.equal(
      /innerHTML|outerHTML|insertAdjacentHTML/i.test(mainShareSection),
      false,
      'Jalur integrasi Share di main.js tidak boleh menggunakan innerHTML',
    );
  });

  it('navigator.clipboard dan navigator.share hanya dideteksi di main.js tanpa dipanggil otomatis saat modul dimuat', () => {
    const sharePlatformCode = stripJsComments(
      readFileSync(path.join(SRC_ROOT, 'logic/sharePlatform.js'), 'utf8'),
    );
    // Modul logika menerima dependency via DI, tidak mengakses global navigator/document
    assert.equal(/\bnavigator\b/.test(sharePlatformCode), false);
    assert.equal(/\bdocument\b/.test(sharePlatformCode), false);

    const mainJsCode = stripJsComments(readFileSync(path.join(SRC_ROOT, 'main.js'), 'utf8'));
    // Deteksi dukungan Web Share API memakai typeof navigator.share === 'function'
    assert.match(mainJsCode, /typeof\s+navigator\.share\s*===\s*['"]function['"]/);
    // Tidak memanggil writeText atau navigator.share() langsung di main.js (hanya via adapter)
    assert.equal(/navigator\.clipboard\.writeText\s*\(/.test(mainJsCode), false);
    assert.equal(/navigator\.share\s*\(/.test(mainJsCode), false);
  });
});
