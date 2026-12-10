export const REFLECTION_PREP_MESSAGE =
  'Modul refleksi mandiri sedang disiapkan untuk tahap pengembangan berikutnya.';

/**
 * Merender halaman Beranda & Disclaimer Etis (Fitur Inti #1).
 * @returns {string} Markup HTML5 semantik untuk halaman beranda.
 */
export function HomeView() {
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
            <button
              type="button"
              class="site-nav__btn is-active"
              data-nav-view="home"
              aria-current="page"
            >
              Beranda
            </button>
            <button type="button" class="site-nav__btn" data-nav-view="reflection">
              Refleksi Mandiri
            </button>
            <button type="button" class="site-nav__btn" data-nav-view="resources">
              Rujukan &amp; Bantuan
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" class="home-main">
        <div class="container home-stack">
          <section class="hero-card" aria-labelledby="platform-title">
            <p class="hero-card__eyebrow">Refleksi Mandiri &amp; Psikoedukasi</p>
            <h1 id="platform-title" class="hero-card__title" tabindex="-1">
              Platform Asesmen Mandiri &amp; Psikoedukasi Interaktif
            </h1>
            <p class="hero-card__lead">
              Platform ini dikembangkan sebagai sarana refleksi mandiri dan psikoedukasi bagi
              mahasiswa untuk mengenali pengalaman stres serta burnout akademik secara lebih
              terstruktur, tenang, dan mudah dipahami.
            </p>

            <div class="scope-grid">
              <div class="scope-item">
                <h2 class="scope-item__title">Fokus Topik</h2>
                <p class="scope-item__text">
                  Mengenalkan ruang lingkup stres akademik dan kelelahan belajar (burnout akademik)
                  yang dapat dihadapi mahasiswa dalam menjalani tuntutan perkuliahan.
                </p>
              </div>
              <div class="scope-item">
                <h2 class="scope-item__title">Tujuan Penggunaan</h2>
                <p class="scope-item__text">
                  Menjadi ruang refleksi awal yang bersifat edukatif untuk membantu mahasiswa
                  memahami pengalaman belajarnya sebelum mempertimbangkan langkah lanjutan.
                </p>
              </div>
            </div>
          </section>

          <section class="disclaimer-card" aria-labelledby="disclaimer-heading">
            <div class="disclaimer-card__header">
              <span class="disclaimer-card__badge">Penting Dibaca</span>
              <h2 id="disclaimer-heading" class="disclaimer-card__title">Disclaimer Etis</h2>
            </div>
            <p class="disclaimer-card__intro">
              Sebelum menggunakan platform ini, harap pahami batasan penggunaan berikut:
            </p>
            <ul class="disclaimer-list">
              <li class="disclaimer-list__item">
                Platform ini ditujukan semata-mata untuk keperluan edukasi dan refleksi mandiri.
              </li>
              <li class="disclaimer-list__item">
                Platform ini bukan alat diagnosis psikologis dan tidak digunakan untuk menentukan
                kondisi klinis seseorang.
              </li>
              <li class="disclaimer-list__item">
                Informasi di dalamnya tidak menggantikan pemeriksaan, asesmen, maupun konsultasi
                dengan tenaga profesional.
              </li>
              <li class="disclaimer-list__item">
                Pengguna tidak boleh menganggap informasi atau hasil refleksi pada platform ini
                sebagai penetapan diagnosis.
              </li>
            </ul>
          </section>

          <section class="action-card" aria-labelledby="action-heading">
            <h2 id="action-heading" class="action-card__title">Langkah Awal Refleksi</h2>
            <p class="action-card__description">
              Setelah membaca pengantar dan Disclaimer Etis di atas, Anda dapat menekan tombol di
              bawah ini untuk membuka modul refleksi mandiri.
            </p>
            <div class="action-card__controls">
              <button type="button" id="start-reflection-btn" class="btn-primary">
                Mulai Refleksi Mandiri
              </button>
              <button
                type="button"
                id="open-resources-btn"
                class="btn-secondary"
                data-action="go-resources"
              >
                Rujukan Ilmiah &amp; Layanan Bantuan
              </button>
            </div>
            <div
              id="reflection-status"
              class="status-notice"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            ></div>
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
