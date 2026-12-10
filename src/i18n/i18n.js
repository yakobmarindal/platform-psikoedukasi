/**
 * Helper manajemen bahasa in-memory untuk Sistem Dwibahasa ID | EN (Fitur #5).
 *
 * Ketentuan:
 * - Bahasa default adalah 'id'; bahasa yang didukung hanya ['id', 'en'].
 * - Bahasa tidak valid otomatis fallback aman ke 'id'.
 * - Berjalan sepenuhnya di memori sesi tanpa penyimpanan permanen browser,
 *   tanpa dependensi eksternal, dan tanpa efek samping pada state refleksi,
 *   scoring, maupun rekomendasi.
 */

import { id } from './id.js';
import { en } from './en.js';

export const DEFAULT_LANGUAGE = 'id';
export const SUPPORTED_LANGUAGES = Object.freeze(['id', 'en']);

const DICTIONARIES = Object.freeze({
  id,
  en,
});

let currentLanguage = DEFAULT_LANGUAGE;
const listeners = new Set();

/**
 * Memeriksa apakah kode bahasa termasuk daftar bahasa yang didukung.
 *
 * @param {unknown} lang
 * @returns {boolean}
 */
export function isSupportedLanguage(lang) {
  return typeof lang === 'string' && SUPPORTED_LANGUAGES.includes(lang);
}

/**
 * Menormalkan kode bahasa pada satu titik validasi dengan fallback aman ke 'id'.
 *
 * @param {unknown} lang
 * @returns {'id' | 'en'}
 */
export function normalizeLanguage(lang) {
  return isSupportedLanguage(lang) ? lang : DEFAULT_LANGUAGE;
}

/**
 * Mengembalikan kode bahasa aktif saat ini ('id' atau 'en').
 *
 * @returns {'id' | 'en'}
 */
export function getLanguage() {
  return currentLanguage;
}

/**
 * Mengubah bahasa aktif di memori sesi dan memberi tahu seluruh subscriber
 * apabila bahasa benar-benar berubah.
 *
 * @param {unknown} lang
 * @returns {'id' | 'en'}
 */
export function setLanguage(lang) {
  const nextLanguage = normalizeLanguage(lang);
  if (nextLanguage === currentLanguage) {
    return currentLanguage;
  }

  const previousLanguage = currentLanguage;
  currentLanguage = nextLanguage;

  for (const listener of listeners) {
    listener(nextLanguage, previousLanguage);
  }

  return currentLanguage;
}

/**
 * Mengembalikan objek kamus terjemahan lengkap untuk bahasa tertentu
 * (atau bahasa aktif bila parameter dikosongkan).
 *
 * @param {unknown} [lang]
 * @returns {typeof id}
 */
export function getTranslations(...args) {
  const resolvedLang = args.length === 0 ? currentLanguage : normalizeLanguage(args[0]);
  return DICTIONARIES[resolvedLang] || DICTIONARIES[DEFAULT_LANGUAGE];
}

/**
 * Membaca nilai bersarang berdasarkan path kunci bertitik (misal: 'home.title').
 *
 * @param {object} dictionary
 * @param {string} keyPath
 * @returns {unknown}
 */
function lookupKey(dictionary, keyPath) {
  if (!dictionary || typeof keyPath !== 'string' || keyPath.trim() === '') {
    return undefined;
  }

  const segments = keyPath.split('.');
  let cursor = dictionary;

  for (const segment of segments) {
    if (
      cursor === null ||
      cursor === undefined ||
      typeof cursor !== 'object' ||
      !Object.prototype.hasOwnProperty.call(cursor, segment)
    ) {
      return undefined;
    }
    cursor = cursor[segment];
  }

  return cursor;
}

/**
 * Menyisipkan nilai parameter ke placeholder berbentuk `{namaParam}`.
 *
 * @param {string} template
 * @param {Record<string, string | number> | null | undefined} params
 * @returns {string}
 */
function interpolate(template, params) {
  if (!params || typeof params !== 'object') {
    return template;
  }

  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, token) => {
    if (!Object.prototype.hasOwnProperty.call(params, token)) {
      return match;
    }
    const value = params[token];
    return value === null || value === undefined ? match : String(value);
  });
}

/**
 * Mengambil teks terjemahan berdasarkan kunci bertitik dengan fallback aman
 * ke kamus Bahasa Indonesia bila kunci tidak ditemukan pada bahasa aktif.
 *
 * @param {string} key
 * @param {Record<string, string | number> | null} [params]
 * @param {unknown} [lang]
 * @returns {string}
 */
export function t(key, params = null, ...langArgs) {
  const resolvedLang = langArgs.length === 0 ? currentLanguage : normalizeLanguage(langArgs[0]);
  let value = lookupKey(DICTIONARIES[resolvedLang], key);

  if (typeof value !== 'string' || value.trim() === '') {
    value = lookupKey(DICTIONARIES[DEFAULT_LANGUAGE], key);
  }

  if (typeof value !== 'string' || value.trim() === '') {
    return typeof key === 'string' && key.trim() !== '' ? key : DEFAULT_LANGUAGE;
  }

  return interpolate(value, params);
}

/**
 * Mendaftarkan fungsi pendengar ketika bahasa aktif berubah.
 * Mengembalikan fungsi unsubscribe untuk melepas pendengar.
 *
 * @param {(nextLang: 'id' | 'en', prevLang: 'id' | 'en') => void} listener
 * @returns {() => void}
 */
export function subscribeLanguageChange(listener) {
  if (typeof listener !== 'function') {
    return () => {};
  }

  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Menyinkronkan metadata dokumen HTML (<html lang>, document.title, dan meta description)
 * sesuai bahasa aktif dan tampilan yang sedang dibuka.
 * Aman dipanggil pada lingkungan tanpa DOM (misal: unit test Node.js).
 *
 * @param {'home' | 'reflection' | 'resources'} [view='home']
 * @param {unknown} [lang]
 * @returns {{ lang: 'id' | 'en', title: string, description: string }}
 */
export function syncDocumentMetadata(view = 'home', ...langArgs) {
  const resolvedLang = langArgs.length === 0 ? currentLanguage : normalizeLanguage(langArgs[0]);
  const titleKey = ['home', 'reflection', 'resources'].includes(view)
    ? `meta.documentTitle.${view}`
    : 'meta.documentTitle.home';
  const title = t(titleKey, null, resolvedLang);
  const description = t('meta.description', null, resolvedLang);

  if (typeof document !== 'undefined') {
    if (document.documentElement) {
      document.documentElement.lang = resolvedLang;
    }
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }

  return { lang: resolvedLang, title, description };
}
