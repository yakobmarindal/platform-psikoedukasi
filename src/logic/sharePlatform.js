/**
 * Modul kanonis berbagi undangan dwibahasa zero-tracking untuk
 * Platform Asesmen Mandiri & Psikoedukasi Interaktif.
 *
 * Prinsip arsitektur & privasi:
 * - Pure payload builder: buildSharePayload(language) deterministik, beku (Object.freeze),
 *   dan sepenuhnya terisolasi dari modul asesmen, refleksi, skor, maupun state sesi.
 * - URL kanonis tunggal: tidak pernah membaca URL dari input pengguna atau state aplikasi.
 * - Dependency injection murni: modul ini tidak mengakses global navigator/document/window
 *   saat import maupun inisialisasi adapter.
 * - Efek samping (Clipboard API, fallback textarea, Web Share API) hanya berjalan ketika
 *   metode adapter dipanggil langsung dari tindakan eksplisit pengguna.
 */

export const CANONICAL_APP_URL = 'https://platform-psikoedukasi.netlify.app';

const INVITATION_TEMPLATES = Object.freeze({
  id: Object.freeze({
    title: 'Platform Asesmen Mandiri & Psikoedukasi Interaktif',
    text: [
      'Sedang merasa lelah secara akademik, kewalahan oleh tugas, atau ingin menata ulang ritme belajar?',
      '',
      'Coba *Platform Asesmen Mandiri & Psikoedukasi Interaktif* — panduan refleksi mandiri edukatif non-diagnostik berbasis literatur psikologi (APA 7):',
      '• Asesmen refleksi mandiri stres akademik & burnout (non-diagnostik)',
      '• Materi psikoedukasi interaktif berbasis bukti ilmiah (6 referensi APA 7)',
      '• Ringkasan hasil refleksi siap cetak PDF A4 (2 halaman)',
      '',
      '100% gratis, tanpa login, dan tanpa pelacakan data pribadi (seluruh proses berjalan di perangkat Anda).',
      '',
      'Coba langsung di sini:',
    ].join('\n'),
  }),
  en: Object.freeze({
    title: 'Interactive Self-Assessment & Psychoeducation Platform',
    text: [
      'Feeling academically drained, overwhelmed by coursework, or looking to reset your study routine?',
      '',
      'Try the *Interactive Self-Assessment & Psychoeducation Platform* — a free, non-diagnostic educational web tool grounded in psychology literature (APA 7):',
      '• Guided non-diagnostic self-reflection for academic stress & burnout',
      '• Evidence-based psychoeducation modules (6 canonical APA 7 references)',
      '• Print-optimized 2-page A4 PDF reflection summary',
      '',
      '100% free, no sign-up required, and zero-tracking (runs entirely on your device).',
      '',
      'Try it here:',
    ].join('\n'),
  }),
});

/**
 * Menormalkan kode bahasa undangan secara deterministik dengan fallback aman ke 'id'.
 *
 * @param {unknown} language
 * @returns {'id' | 'en'}
 */
function resolveShareLanguage(language) {
  return language === 'en' ? 'en' : 'id';
}

/**
 * Membentuk payload undangan dwibahasa yang deterministik, beku, dan bebas data sesi.
 *
 * @param {unknown} language Kode bahasa ('id' atau 'en'; selain itu fallback ke 'id').
 * @returns {Readonly<{ title: string, text: string, url: string, clipboardText: string }>}
 */
export function buildSharePayload(language) {
  const resolvedLanguage = resolveShareLanguage(language);
  const template = INVITATION_TEMPLATES[resolvedLanguage];
  const title = template.title;
  const text = template.text;
  const url = CANONICAL_APP_URL;
  const clipboardText = `${text}\n${url}`;

  return Object.freeze({
    title,
    text,
    url,
    clipboardText,
  });
}

/**
 * Memeriksa apakah fallback penyalinan lokal berbasis textarea dan execCommand tersedia.
 *
 * @param {unknown} documentObj
 * @returns {boolean}
 */
function hasTextareaFallbackSupport(documentObj) {
  return Boolean(
    documentObj &&
      typeof documentObj.createElement === 'function' &&
      documentObj.body &&
      typeof documentObj.body.appendChild === 'function' &&
      typeof documentObj.execCommand === 'function',
  );
}

/**
 * Mencoba menyalin teks melalui textarea sementara + execCommand('copy').
 * Selalu membersihkan elemen sementara di blok finally dan memulihkan fokus sebelumnya.
 *
 * @param {Document} documentObj
 * @param {string} clipboardText
 * @returns {boolean}
 */
function attemptTextareaCopyFallback(documentObj, clipboardText) {
  const previousActiveElement =
    documentObj.activeElement && typeof documentObj.activeElement.focus === 'function'
      ? documentObj.activeElement
      : null;

  let textarea = null;

  try {
    textarea = documentObj.createElement('textarea');
    textarea.value = clipboardText;
    textarea.readOnly = true;

    if (typeof textarea.setAttribute === 'function') {
      textarea.setAttribute('readonly', '');
      textarea.setAttribute('aria-hidden', 'true');
      textarea.setAttribute('tabindex', '-1');
    }

    if (textarea.style) {
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
    }

    documentObj.body.appendChild(textarea);

    if (typeof textarea.focus === 'function') {
      textarea.focus({ preventScroll: true });
    }
    if (typeof textarea.select === 'function') {
      textarea.select();
    }
    if (typeof textarea.setSelectionRange === 'function') {
      textarea.setSelectionRange(0, clipboardText.length);
    }

    return documentObj.execCommand('copy') === true;
  } catch {
    return false;
  } finally {
    if (textarea) {
      try {
        if (typeof textarea.remove === 'function') {
          textarea.remove();
        } else if (textarea.parentNode && typeof textarea.parentNode.removeChild === 'function') {
          textarea.parentNode.removeChild(textarea);
        } else if (documentObj.body && typeof documentObj.body.removeChild === 'function') {
          documentObj.body.removeChild(textarea);
        }
      } catch {
        // Abaikan error pembersihan DOM mock yang terbatas
      }
    }

    if (previousActiveElement && previousActiveElement !== textarea) {
      try {
        previousActiveElement.focus({ preventScroll: true });
      } catch {
        // Abaikan kegagalan pemulihan fokus bila elemen sudah terlepas dari DOM
      }
    }
  }
}

/**
 * Membuat adapter efek samping berbagi melalui dependency injection murni.
 * Pembuatan adapter bersifat pasif tanpa efek samping apa pun.
 *
 * @param {{
 *   clipboard?: { writeText?: (text: string) => Promise<void> } | null,
 *   shareFn?: ((data: { title: string, text: string, url: string }) => Promise<void>) | null,
 *   documentObj?: Document | null
 * }} [dependencies]
 * @returns {Readonly<{
 *   copyInvite: (language?: unknown) => Promise<Readonly<{ status: 'copied' | 'unsupported' | 'failed', method?: 'clipboard' | 'fallback' }>>,
 *   nativeShare: (language?: unknown) => Promise<Readonly<{ status: 'shared' | 'cancelled' | 'unsupported' | 'failed' }>>
 * }>}
 */
export function createShareAdapter({
  clipboard = null,
  shareFn = null,
  documentObj = null,
} = {}) {
  /**
   * Menyalin pesan undangan lengkap dan URL kanonis ke papan klip.
   * Memprioritaskan Clipboard API lalu fallback textarea lokal bila tersedia.
   *
   * @param {unknown} language
   * @returns {Promise<Readonly<{ status: 'copied' | 'unsupported' | 'failed', method?: 'clipboard' | 'fallback' }>>}
   */
  async function copyInvite(language) {
    const payload = buildSharePayload(language);
    const hasClipboardApi = Boolean(clipboard && typeof clipboard.writeText === 'function');
    const hasFallback = hasTextareaFallbackSupport(documentObj);

    if (hasClipboardApi) {
      try {
        await clipboard.writeText(payload.clipboardText);
        return Object.freeze({
          status: 'copied',
          method: 'clipboard',
        });
      } catch {
        // Lanjut ke fallback lokal bila Clipboard API menolak operasi
      }
    }

    if (hasFallback) {
      const copiedByFallback = attemptTextareaCopyFallback(documentObj, payload.clipboardText);
      if (copiedByFallback) {
        return Object.freeze({
          status: 'copied',
          method: 'fallback',
        });
      }
      return Object.freeze({ status: 'failed' });
    }

    if (hasClipboardApi) {
      return Object.freeze({ status: 'failed' });
    }

    return Object.freeze({ status: 'unsupported' });
  }

  /**
   * Memicu native sharing perangkat melalui shareFn yang disuntikkan.
   * Memisahkan title, text (tanpa URL akhir), dan url kanonis untuk mencegah URL ganda.
   *
   * @param {unknown} language
   * @returns {Promise<Readonly<{ status: 'shared' | 'cancelled' | 'unsupported' | 'failed' }>>}
   */
  async function nativeShare(language) {
    if (typeof shareFn !== 'function') {
      return Object.freeze({ status: 'unsupported' });
    }

    const payload = buildSharePayload(language);

    try {
      await shareFn({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
      return Object.freeze({ status: 'shared' });
    } catch (error) {
      if (error && error.name === 'AbortError') {
        return Object.freeze({ status: 'cancelled' });
      }
      return Object.freeze({ status: 'failed' });
    }
  }

  return Object.freeze({
    copyInvite,
    nativeShare,
  });
}
