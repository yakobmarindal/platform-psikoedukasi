/**
 * Utilitas Bagikan Tautan Platform yang aman privasi.
 *
 * Ketentuan:
 * - Hanya membentuk URL publik bersih tanpa query string maupun hash fragment.
 * - Tidak pernah menyertakan skor, sub-skor, zona hasil, jawaban refleksi,
 *   atau pilihan strategi pribadi dalam teks yang dibagikan.
 * - Menggunakan Clipboard API jika tersedia, dengan fallback aman dan tanpa klaim
 *   keberhasilan palsu jika penyalinan otomatis gagal.
 */

/**
 * Membentuk URL platform yang bersih dari query string, fragment, atau kredensial.
 *
 * @param {string} rawHref
 * @returns {string}
 */
export function buildSafePlatformUrl(rawHref) {
  if (typeof rawHref !== 'string' || rawHref.trim() === '') {
    return '';
  }

  try {
    const parsed = new URL(rawHref);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return '';
  }
}

/**
 * Membentuk teks ajakan umum yang hanya berisi pesan pengantar netral dan URL publik.
 *
 * @param {{ url: string, inviteMessage: string }} options
 * @returns {string}
 */
export function buildSafeShareText({ url, inviteMessage }) {
  const safeUrl = buildSafePlatformUrl(url);
  const cleanInvite = typeof inviteMessage === 'string' ? inviteMessage.trim() : '';

  if (!safeUrl) {
    return cleanInvite;
  }

  if (!cleanInvite) {
    return safeUrl;
  }

  return `${cleanInvite} ${safeUrl}`;
}

/**
 * Menyalin teks bagikan menggunakan Clipboard API, atau fallback textarea + execCommand
 * jika Clipboard API tidak tersedia/ditolak. Mengembalikan `ok: false` apabila kedua cara gagal.
 *
 * @param {{
 *   text: string,
 *   navigatorObj?: { clipboard?: { writeText?: (text: string) => Promise<void> } } | null,
 *   documentObj?: Document | null
 * }} options
 * @returns {Promise<{ ok: boolean, method: 'clipboard' | 'execCommand' | 'manual', text: string }>}
 */
export async function copySharePayload({
  text,
  navigatorObj = typeof navigator !== 'undefined' ? navigator : null,
  documentObj = typeof document !== 'undefined' ? document : null,
} = {}) {
  const payload = typeof text === 'string' ? text : '';
  if (!payload) {
    return { ok: false, method: 'manual', text: '' };
  }

  if (
    navigatorObj &&
    navigatorObj.clipboard &&
    typeof navigatorObj.clipboard.writeText === 'function'
  ) {
    try {
      await navigatorObj.clipboard.writeText(payload);
      return { ok: true, method: 'clipboard', text: payload };
    } catch {
      // Lanjut ke fallback aman bila izin clipboard ditolak
    }
  }

  if (
    documentObj &&
    typeof documentObj.createElement === 'function' &&
    documentObj.body &&
    typeof documentObj.execCommand === 'function'
  ) {
    let textarea = null;
    try {
      textarea = documentObj.createElement('textarea');
      textarea.value = payload;
      textarea.setAttribute('readonly', '');
      if (textarea.style) {
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '0';
        textarea.style.opacity = '0';
      }
      documentObj.body.appendChild(textarea);
      if (typeof textarea.focus === 'function') {
        textarea.focus();
      }
      if (typeof textarea.select === 'function') {
        textarea.select();
      }
      const copied = documentObj.execCommand('copy') === true;
      if (copied) {
        return { ok: true, method: 'execCommand', text: payload };
      }
    } catch {
      // Fallback gagal; laporkan secara jujur untuk salin manual
    } finally {
      if (textarea && textarea.parentNode && typeof textarea.parentNode.removeChild === 'function') {
        textarea.parentNode.removeChild(textarea);
      }
    }
  }

  return { ok: false, method: 'manual', text: payload };
}
