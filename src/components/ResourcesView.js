import {
  ACADEMIC_REFERENCES,
  CAMPUS_COUNSELING_NOTE,
  getSupportServicesByCategory,
  SUPPORT_CATEGORY,
  SUPPORT_CATEGORY_LABELS,
  VERIFICATION_DATE_LABEL,
  VERIFICATION_STATUS,
} from '../data/references.js';

const EXTERNAL_LINK_ICON = `
  <svg
    class="external-link__icon"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M14 5H19V10M19 5L11 13M18 13V18C18 18.55 17.55 19 17 19H6C5.45 19 5 18.55 5 18V7C5 6.45 5.45 6 6 6H11"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
`;

/**
 * Mengembalikan kelas modifier status verifikasi sesuai status aktual.
 *
 * @param {string} status
 * @returns {string}
 */
function getVerificationBadgeModifier(status) {
  if (status === VERIFICATION_STATUS.VERIFIED) {
    return 'verified';
  }
  if (status === VERIFICATION_STATUS.ACCESSIBLE_PARTIAL) {
    return 'partial';
  }
  if (status === VERIFICATION_STATUS.MISMATCH) {
    return 'mismatch';
  }
  return 'unverified';
}

/**
 * Merender satu entri daftar pustaka sesuai format APA 7 menggunakan <em> semantik:
 * - Artikel jurnal: nama jurnal miring, volume miring, nomor terbitan dalam tanda kurung tidak miring,
 *   rentang halaman atau nomor artikel, dan tautan DOI resmi aktif.
 * - Buku: judul buku miring, penerbit tidak miring, tanpa DOI rekaan.
 *
 * @param {object} ref
 * @returns {string}
 */
export function renderApa7ReferenceHtml(ref) {
  if (ref.type === 'book') {
    return `${ref.authors} (${ref.year}). <em>${ref.title}</em>. ${ref.publication}.`;
  }

  const locator = ref.pageRange || ref.articleNumber || '';
  const doiLinkMarkup = ref.doiUrl
    ? ` <a class="apa7-doi-link" href="${ref.doiUrl}" target="_blank" rel="noopener noreferrer">${ref.doiUrl}${EXTERNAL_LINK_ICON}<span class="sr-only"> (membuka situs eksternal di tab baru)</span></a>`
    : '';

  return `${ref.authors} (${ref.year}). ${ref.title}. <em>${ref.publication}</em>, <em>${ref.volume}</em>(${ref.issue}), ${locator}.${doiLinkMarkup}`;
}

/**
 * Merender satu kartu layanan bantuan sesuai data terpusat src/data/references.js.
 *
 * @param {object} service
 * @returns {string}
 */
function renderSupportServiceCard(service) {
  const badgeModifier = getVerificationBadgeModifier(service.verificationStatus);

  const organizationMarkup = service.organization
    ? `<p class="support-card__org"><strong>Pengelola:</strong> ${service.organization}</p>`
    : '';

  const contactMarkup = service.contactText
    ? `<p class="support-card__contact"><strong>Kontak:</strong> <span>${service.contactText}</span></p>`
    : '';

  const linksMarkup =
    Array.isArray(service.urls) && service.urls.length > 0
      ? `
        <div class="support-card__links">
          <p class="support-card__links-label">Tautan resmi (membuka situs eksternal):</p>
          <ul class="external-link-list">
            ${service.urls
              .map(
                (entry) => `
                  <li class="external-link-list__item">
                    <a
                      class="external-link"
                      href="${entry.url}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="external-link__label">${entry.label}</span>
                      ${EXTERNAL_LINK_ICON}
                      <span class="sr-only">(membuka situs eksternal di tab baru)</span>
                    </a>
                    <span class="external-link__url">${entry.url}</span>
                  </li>
                `,
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

  return `
    <article
      class="support-card"
      data-service-id="${service.id}"
      aria-labelledby="service-heading-${service.id}"
    >
      <div class="support-card__top">
        <span class="support-card__category">${service.categoryLabel}</span>
        <span class="verification-badge verification-badge--${badgeModifier}">
          ${service.verificationStatus}
        </span>
      </div>

      <h4 id="service-heading-${service.id}" class="support-card__title">${service.name}</h4>
      ${organizationMarkup}
      <p class="support-card__desc">${service.description}</p>
      ${contactMarkup}
      ${linksMarkup}

      <p class="support-card__coverage">
        <strong>Cakupan &amp; Batas Akses:</strong> ${service.coverageNote}
      </p>
      <p class="support-card__verification-meta">
        Diperiksa pada ${VERIFICATION_DATE_LABEL}: ${service.verificationNote}
      </p>
    </article>
  `;
}

/**
 * Merender halaman Rujukan Ilmiah & Layanan Bantuan (Fitur Inti #4).
 *
 * @param {{
 *   highlightRefId?: string | null,
 *   reflectionProgress?: {
 *     answeredCount: number,
 *     totalItems: number,
 *     isComplete: boolean,
 *     zoneLabel?: string | null
 *   } | null
 * }} [options]
 * @returns {string}
 */
export function ResourcesView({ highlightRefId = null, reflectionProgress = null } = {}) {
  const indonesiaServices = getSupportServicesByCategory(SUPPORT_CATEGORY.INDONESIA);
  const globalServices = getSupportServicesByCategory(SUPPORT_CATEGORY.GLOBAL);

  const hasSavedProgress =
    reflectionProgress && typeof reflectionProgress.answeredCount === 'number' && reflectionProgress.answeredCount > 0;

  const stateNoticeMarkup = hasSavedProgress
    ? `
      <div id="resources-state-notice" class="resources-state-notice" role="status">
        <p class="resources-state-notice__text">
          ${
            reflectionProgress.isComplete && reflectionProgress.zoneLabel
              ? `Hasil refleksi Anda (${reflectionProgress.answeredCount} dari ${reflectionProgress.totalItems} butir · zona <strong>${reflectionProgress.zoneLabel}</strong>) tetap tersimpan di memori selama sesi ini.`
              : `Progres refleksi Anda (${reflectionProgress.answeredCount} dari ${reflectionProgress.totalItems} butir terjawab) tetap tersimpan di memori selama sesi ini.`
          }
          Tekan <strong>Kembali ke Refleksi Mandiri</strong> untuk melanjutkan tanpa kehilangan jawaban.
        </p>
      </div>
    `
    : '';

  const bibliographyItemsMarkup = ACADEMIC_REFERENCES.map((ref) => {
    const isHighlighted = highlightRefId === ref.id;
    const badgeModifier = getVerificationBadgeModifier(ref.verificationStatus);
    const noDoiNote =
      ref.doiUrl === null
        ? '<span class="apa7-meta-tag">DOI tidak tersedia pada data sumber</span>'
        : '';

    return `
      <li
        id="ref-${ref.id}"
        class="apa7-item ${isHighlighted ? 'is-highlighted' : ''}"
        data-ref-id="${ref.id}"
        tabindex="-1"
      >
        <p class="apa7-item__entry">${renderApa7ReferenceHtml(ref)}</p>
        <div class="apa7-item__meta">
          <span class="apa7-meta-tag">Sitasi inline: ${ref.inlineCitation}</span>
          <span class="apa7-meta-tag">Topik: ${ref.topicCategory}</span>
          ${noDoiNote}
          <span class="verification-badge verification-badge--${badgeModifier}">
            ${ref.verificationStatus} &middot; ${VERIFICATION_DATE_LABEL}
          </span>
        </div>
        <p class="apa7-item__note">${ref.verificationNote}</p>
      </li>
    `;
  }).join('');

  return `
    <div class="page-shell">
      <a class="skip-link" href="#main-content">Langsung ke konten utama</a>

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
              <span class="brand-mark__name">Platform Psikoedukasi Mahasiswa</span>
              <span class="brand-mark__sub">Stres &amp; Burnout Akademik</span>
            </div>
          </div>

          <nav class="site-nav" aria-label="Navigasi utama">
            <button type="button" class="site-nav__btn" data-nav-view="home">
              Beranda
            </button>
            <button type="button" class="site-nav__btn" data-nav-view="reflection">
              Refleksi Mandiri
            </button>
            <button
              type="button"
              class="site-nav__btn is-active"
              data-nav-view="resources"
              aria-current="page"
            >
              Rujukan &amp; Bantuan
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" class="home-main resources-main">
        <div class="container reflection-stack">
          <nav class="reflection-nav" aria-label="Navigasi kembali">
            <button type="button" id="resources-back-home-btn" class="btn-ghost" data-action="go-home">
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
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>Kembali ke Beranda</span>
            </button>

            <button
              type="button"
              id="resources-back-reflection-btn"
              class="btn-secondary reflection-nav__secondary"
              data-action="go-reflection"
            >
              Kembali ke Refleksi Mandiri
            </button>
          </nav>

          ${stateNoticeMarkup}

          <section class="reflection-intro" aria-labelledby="resources-title">
            <p class="hero-card__eyebrow">Literatur Ilmiah APA 7 &amp; Informasi Bantuan</p>
            <h1 id="resources-title" class="reflection-intro__title" tabindex="-1">
              Rujukan Ilmiah &amp; Layanan Bantuan
            </h1>
            <p class="reflection-intro__lead">
              Halaman ini menyajikan informasi layanan dan direktori bantuan di Indonesia serta
              direktori global, penjelasan Transparansi Metodologis antara materi edukasi dan
              refleksi mandiri, serta enam daftar pustaka ilmiah dalam format APA 7.
            </p>

            <nav class="resources-quick-nav" aria-label="Lompat ke bagian halaman">
              <a class="quick-nav-link" href="#support-services-section">Kotak Layanan Bantuan</a>
              <a class="quick-nav-link" href="#methodological-transparency-section">
                Transparansi Metodologis
              </a>
              <a class="quick-nav-link" href="#bibliography-section">Daftar Pustaka APA 7</a>
            </nav>
          </section>

          <section
            id="support-services-section"
            class="resources-section"
            aria-labelledby="support-services-heading"
          >
            <div class="resources-section__header">
              <span class="hero-card__eyebrow">Dukungan Kesehatan Mental</span>
              <h2 id="support-services-heading" class="resources-section__title">
                Kotak Layanan Bantuan
              </h2>
              <p class="resources-section__lead">
                Apabila tekanan akademik, kelelahan emosional, atau rasa kewalahan berlangsung
                lama, mengganggu aktivitas harian, atau terasa sulit ditangani sendiri,
                pertimbangkan untuk menghubungi layanan resmi atau tenaga profesional kesehatan
                mental. Tautan eksternal pada bagian ini akan dibuka pada tab baru.
              </p>
            </div>

            <div class="support-group" id="support-group-indonesia" aria-labelledby="group-indonesia-heading">
              <div class="support-group__header">
                <h3 id="group-indonesia-heading" class="support-group__title">
                  ${SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.INDONESIA]}
                </h3>
                <p class="support-group__subtitle">
                  Layanan resmi pemerintah, fasilitas kesehatan, serta panduan direktori pencarian
                  layanan kesehatan jiwa di Indonesia.
                </p>
              </div>
              <div class="support-grid">
                ${indonesiaServices.map(renderSupportServiceCard).join('')}
              </div>
            </div>

            <div class="support-group" id="support-group-global" aria-labelledby="group-global-heading">
              <div class="support-group__header">
                <h3 id="group-global-heading" class="support-group__title">
                  ${SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.GLOBAL]}
                </h3>
                <p class="support-group__subtitle">
                  Direktori panduan dan pencarian layanan lintas wilayah.
                </p>
                <div class="global-caution-banner" role="note">
                  <p class="global-caution-banner__text">
                    <strong>Catatan Cakupan Direktori:</strong> Direktori global bukan nomor
                    darurat lokal dan tidak seluruh layanan di dalamnya tersedia di Indonesia.
                    Periksa negara/wilayah layanan serta konfirmasi ketersediaan langsung kepada
                    penyedia terkait.
                  </p>
                </div>
              </div>
              <div class="support-grid">
                ${globalServices.map(renderSupportServiceCard).join('')}
              </div>
            </div>

            <aside
              id="campus-counseling-note"
              class="campus-note"
              aria-labelledby="campus-counseling-heading"
            >
              <h3 id="campus-counseling-heading" class="campus-note__title">
                Catatan Umum: Unit Konseling Kampus
              </h3>
              <p class="campus-note__text">${CAMPUS_COUNSELING_NOTE}</p>
            </aside>
          </section>

          <section
            id="methodological-transparency-section"
            class="transparency-card"
            aria-labelledby="transparency-heading"
          >
            <div class="transparency-card__header">
              <span class="disclaimer-card__badge">Pemisahan Etis &amp; Ilmiah</span>
              <h2 id="transparency-heading" class="transparency-card__title">
                Transparansi Metodologis
              </h2>
            </div>

            <div class="transparency-grid">
              <article class="transparency-block" aria-labelledby="transparency-edu-heading">
                <h3 id="transparency-edu-heading" class="transparency-block__title">
                  1. Dasar Ilmiah Materi Edukasi (Fitur #3)
                </h3>
                <ul class="transparency-list">
                  <li class="transparency-list__item">
                    Konsep teori dan strategi coping pada kartu psikoedukasi didukung oleh enam
                    referensi akademik terverifikasi.
                  </li>
                  <li class="transparency-list__item">
                    Sitasi inline APA 7 pada Fitur #3 menghubungkan penjelasan dan strategi secara
                    langsung dengan sumber pada Daftar Pustaka di bawah.
                  </li>
                  <li class="transparency-list__item">
                    Daftar pustaka menyediakan rincian bibliografis lengkap beserta tautan DOI
                    resmi bagi artikel jurnal yang memilikinya.
                  </li>
                  <li class="transparency-list__item">
                    Referensi ilmiah mendukung materi edukasi umum, bukan menjamin bahwa setiap
                    strategi pasti berhasil atau cocok untuk semua mahasiswa.
                  </li>
                </ul>
              </article>

              <article class="transparency-block" aria-labelledby="transparency-reflection-heading">
                <h3 id="transparency-reflection-heading" class="transparency-block__title">
                  2. Sifat Refleksi Mandiri (Opsi 2 — Edukatif, Non-Diagnosis)
                </h3>
                <ul class="transparency-list">
                  <li class="transparency-list__item">
                    Sembilan butir refleksi pada Fitur #2 digunakan untuk membantu pengguna
                    mengenali pengalaman stres dan kelelahan akademiknya secara terstruktur.
                  </li>
                  <li class="transparency-list__item">
                    Sistem skor total (0–27), sub-skor dimensi (0–9), dan tiga zona refleksi
                    bersifat edukatif deskriptif.
                  </li>
                  <li class="transparency-list__item">
                    Instrumen ini bukan alat diagnosis psikologis dan bukan instrumen psikometri
                    terstandar.
                  </li>
                  <li class="transparency-list__item">
                    Tidak ada klaim bahwa instrumen refleksi telah tervalidasi secara psikometrik
                    atau memiliki norma populasi.
                  </li>
                  <li class="transparency-list__item">
                    Hasil refleksi tidak menggantikan pemeriksaan, asesmen klinis, maupun
                    konsultasi dengan tenaga profesional.
                  </li>
                </ul>
              </article>
            </div>

            <div class="transparency-callout" role="note">
              <p class="transparency-callout__text">
                <strong>Penegasan Penting:</strong> Keberadaan referensi ilmiah pada materi
                psikoedukasi tidak berarti sembilan butir refleksi telah tervalidasi secara
                psikometrik.
              </p>
            </div>
          </section>

          <section
            id="bibliography-section"
            class="bibliography-card"
            aria-labelledby="bibliography-heading"
          >
            <div class="bibliography-card__header">
              <span class="hero-card__eyebrow">6 Referensi Akademik</span>
              <h2 id="bibliography-heading" class="bibliography-card__title">
                Daftar Pustaka (APA 7)
              </h2>
              <p class="bibliography-card__lead">
                Seluruh rujukan disusun menurut urutan alfabetis nama belakang penulis pertama
                berdasarkan gaya APA Edisi ke-7. Lima artikel jurnal telah diperiksa melalui
                resolusi DOI resmi (<code>https://doi.org/</code>) dan metadata Crossref pada
                ${VERIFICATION_DATE_LABEL}; satu buku cetak (Lazarus &amp; Folkman, 1984)
                diverifikasi metadata bibliografisnya tanpa menambahkan DOI rekaan.
              </p>
            </div>

            <ol id="apa7-bibliography-list" class="apa7-list">
              ${bibliographyItemsMarkup}
            </ol>
          </section>
        </div>
      </main>

      <footer class="site-footer">
        <div class="container">
          <p class="site-footer__text">
            Platform Asesmen Mandiri &amp; Psikoedukasi Interaktif &middot; Fokus Awal: Stres dan
            Burnout Akademik Mahasiswa
          </p>
        </div>
      </footer>
    </div>
  `;
}
