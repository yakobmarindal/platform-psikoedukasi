import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_REFERENCES,
  CAMPUS_COUNSELING_NOTE,
  formatInlineCitations,
  getReferenceById,
  getSupportServicesByCategory,
  resolveReferencesByIds,
  SUPPORT_CATEGORY,
  SUPPORT_CATEGORY_LABELS,
  SUPPORT_SERVICES,
  VERIFICATION_STATUS,
} from '../data/references.js';
import {
  PSYCHOEDUCATION_DIMENSION_PACKAGES,
  PSYCHOEDUCATION_ZONE_CARDS,
} from '../data/psychoeducationCards.js';
import { renderApa7ReferenceHtml, ResourcesView } from '../components/ResourcesView.js';
import { PsychoeducationSection } from '../components/PsychoeducationSection.js';
import { calculateReflectionScore } from './scoring.js';
import { getPsychoeducationRecommendation } from './recommendation.js';

const EXPECTED_REFERENCE_IDS = [
  'albulescu-2022',
  'bakker-2017',
  'lazarus-1984',
  'pascoe-2020',
  'regehr-2013',
  'schaufeli-2002',
];

const EXPECTED_DOIS_BY_ID = {
  'albulescu-2022': 'https://doi.org/10.1371/journal.pone.0272460',
  'bakker-2017': 'https://doi.org/10.1037/ocp0000056',
  'lazarus-1984': null,
  'pascoe-2020': 'https://doi.org/10.1080/02673843.2019.1596823',
  'regehr-2013': 'https://doi.org/10.1016/j.jad.2012.11.026',
  'schaufeli-2002': 'https://doi.org/10.1177/0022022102033005003',
};

const EXPECTED_INLINE_CITATIONS = {
  'albulescu-2022': '(Albulescu et al., 2022)',
  'bakker-2017': '(Bakker & Demerouti, 2017)',
  'lazarus-1984': '(Lazarus & Folkman, 1984)',
  'pascoe-2020': '(Pascoe et al., 2020)',
  'regehr-2013': '(Regehr et al., 2013)',
  'schaufeli-2002': '(Schaufeli et al., 2002)',
};

const EXPECTED_SERVICE_URLS = {
  healing119: ['https://www.healing119.id'],
  puskesmas: [],
  'into-the-light': [
    'https://www.intothelightid.org/tentang-bunuh-diri/layanan-konseling-psikolog-psikiater/',
    'https://www.intothelightid.org/',
  ],
  'find-a-helpline': ['https://findahelpline.com/', 'https://findahelpline.com/i/iasp'],
  'befrienders-worldwide': ['https://www.befrienders.org/'],
};

const VALID_VERIFICATION_STATUSES = new Set(Object.values(VERIFICATION_STATUS));

/**
 * Membangun pemetaan aktual dari konten Fitur #3:
 * referenceId -> daftar kartu zona, paket dimensi, dan strategi yang merujuknya.
 */
function buildFeatureThreeReferenceTraceMap() {
  const traceMap = new Map(EXPECTED_REFERENCE_IDS.map((id) => [id, []]));

  for (const card of PSYCHOEDUCATION_ZONE_CARDS) {
    for (const refId of card.referenceIds || []) {
      if (!traceMap.has(refId)) {
        traceMap.set(refId, []);
      }
      traceMap.get(refId).push(`zone:${card.id}`);
    }
    for (const strategy of card.strategies) {
      for (const refId of strategy.referenceIds || []) {
        if (!traceMap.has(refId)) {
          traceMap.set(refId, []);
        }
        traceMap.get(refId).push(`strategy:${strategy.id}`);
      }
    }
  }

  for (const pkg of PSYCHOEDUCATION_DIMENSION_PACKAGES) {
    for (const refId of pkg.referenceIds || []) {
      if (!traceMap.has(refId)) {
        traceMap.set(refId, []);
      }
      traceMap.get(refId).push(`dimension:${pkg.id}`);
    }
    for (const strategy of pkg.strategies) {
      for (const refId of strategy.referenceIds || []) {
        if (!traceMap.has(refId)) {
          traceMap.set(refId, []);
        }
        traceMap.get(refId).push(`strategy:${strategy.id}`);
      }
    }
  }

  return traceMap;
}

describe('Integritas jumlah dan identitas data references.js', () => {
  it('memuat tepat 6 referensi akademik dan tepat 5 layanan bantuan dengan seluruh ID unik', () => {
    assert.equal(ACADEMIC_REFERENCES.length, 6);
    assert.equal(SUPPORT_SERVICES.length, 5);

    const refIds = ACADEMIC_REFERENCES.map((ref) => ref.id);
    const serviceIds = SUPPORT_SERVICES.map((service) => service.id);

    assert.equal(new Set(refIds).size, 6);
    assert.equal(new Set(serviceIds).size, 5);
    assert.equal(new Set([...refIds, ...serviceIds]).size, 11);
  });

  it('memuat tepat keenam ID referensi wajib dalam urutan alfabetis APA 7', () => {
    const actualIds = ACADEMIC_REFERENCES.map((ref) => ref.id);
    assert.deepEqual(actualIds, EXPECTED_REFERENCE_IDS);

    const expectedAuthorOrder = [
      'Albulescu',
      'Bakker',
      'Lazarus',
      'Pascoe',
      'Regehr',
      'Schaufeli',
    ];

    ACADEMIC_REFERENCES.forEach((ref, index) => {
      assert.ok(
        ref.authors.startsWith(expectedAuthorOrder[index]),
        `Entri ke-${index + 1} harus diawali ${expectedAuthorOrder[index]}`,
      );
      assert.equal(ref.inlineCitation, EXPECTED_INLINE_CITATIONS[ref.id]);
      assert.ok(ref.year && Number.isInteger(ref.year));
      assert.ok(typeof ref.title === 'string' && ref.title.length > 0);
      assert.ok(typeof ref.publication === 'string' && ref.publication.length > 0);
      assert.ok(typeof ref.apa7 === 'string' && ref.apa7.length > 0);
      assert.ok(typeof ref.topicCategory === 'string' && ref.topicCategory.length > 0);
      assert.ok(VALID_VERIFICATION_STATUSES.has(ref.verificationStatus));
      assert.equal(getReferenceById(ref.id), ref);
    });

    assert.equal(getReferenceById('referensi-asing'), null);
  });
});

describe('Validasi DOI pada enam referensi akademik', () => {
  it('lima artikel jurnal memiliki DOI https://doi.org/ persis sesuai daftar dan unik, buku Lazarus tanpa DOI', () => {
    const seenDois = new Set();
    let journalCount = 0;
    let bookCount = 0;

    for (const ref of ACADEMIC_REFERENCES) {
      assert.equal(ref.doiUrl, EXPECTED_DOIS_BY_ID[ref.id]);

      if (ref.id === 'lazarus-1984') {
        bookCount += 1;
        assert.equal(ref.type, 'book');
        assert.equal(ref.doiUrl, null);
        assert.equal(ref.volume, null);
        assert.equal(ref.issue, null);
        assert.equal(ref.pageRange, null);
        assert.equal(ref.articleNumber, null);
        assert.ok(!ref.apa7.includes('doi.org'), 'Buku Lazarus & Folkman tidak boleh diberi DOI');
      } else {
        journalCount += 1;
        assert.equal(ref.type, 'journal-article');
        assert.ok(typeof ref.doiUrl === 'string' && ref.doiUrl.startsWith('https://doi.org/'));
        const parsed = new URL(ref.doiUrl);
        assert.equal(parsed.protocol, 'https:');
        assert.equal(parsed.hostname, 'doi.org');
        assert.ok(!seenDois.has(ref.doiUrl), `DOI duplikat ditemukan: ${ref.doiUrl}`);
        seenDois.add(ref.doiUrl);
        assert.ok(ref.apa7.includes(ref.doiUrl));
      }
    }

    assert.equal(journalCount, 5);
    assert.equal(bookCount, 1);
    assert.equal(seenDois.size, 5);
  });
});

describe('Integritas pemetaan referenceIds pada Fitur #3 (psychoeducationCards.js)', () => {
  it('seluruh kartu zona, paket dimensi, dan strategi substantif memiliki referenceIds valid tanpa ID asing', () => {
    const validIdSet = new Set(EXPECTED_REFERENCE_IDS);

    function assertValidReferenceList(referenceIds, contextLabel) {
      assert.ok(
        Array.isArray(referenceIds) && referenceIds.length > 0,
        `${contextLabel} harus memiliki setidaknya satu referenceId`,
      );
      assert.equal(
        new Set(referenceIds).size,
        referenceIds.length,
        `${contextLabel} tidak boleh memuat referenceId duplikat`,
      );
      for (const id of referenceIds) {
        assert.ok(validIdSet.has(id), `${contextLabel} memuat ID asing: ${id}`);
      }
    }

    for (const card of PSYCHOEDUCATION_ZONE_CARDS) {
      assertValidReferenceList(card.referenceIds, `Kartu zona ${card.id}`);
      for (const strategy of card.strategies) {
        assertValidReferenceList(strategy.referenceIds, `Strategi zona ${strategy.id}`);
      }
    }

    for (const pkg of PSYCHOEDUCATION_DIMENSION_PACKAGES) {
      assertValidReferenceList(pkg.referenceIds, `Paket dimensi ${pkg.id}`);
      for (const strategy of pkg.strategies) {
        assertValidReferenceList(strategy.referenceIds, `Strategi dimensi ${strategy.id}`);
      }
    }
  });

  it('seluruh enam referensi dapat ditelusuri ke konten Fitur #3 tanpa referensi menganggur atau asing', () => {
    const traceMap = buildFeatureThreeReferenceTraceMap();

    assert.deepEqual([...traceMap.keys()].sort(), [...EXPECTED_REFERENCE_IDS].sort());

    for (const refId of EXPECTED_REFERENCE_IDS) {
      const targets = traceMap.get(refId);
      assert.ok(
        Array.isArray(targets) && targets.length >= 1,
        `Referensi ${refId} wajib digunakan minimal satu kali pada Fitur #3`,
      );
    }
  });

  it('helper formatInlineCitations() dan resolveReferencesByIds() menghasilkan format APA 7 konsisten', () => {
    assert.equal(formatInlineCitations(['albulescu-2022']), '(Albulescu et al., 2022)');
    assert.equal(
      formatInlineCitations(['schaufeli-2002', 'bakker-2017']),
      '(Bakker & Demerouti, 2017; Schaufeli et al., 2002)',
    );
    assert.equal(formatInlineCitations(['lazarus-1984', 'lazarus-1984']), '(Lazarus & Folkman, 1984)');
    assert.equal(formatInlineCitations([]), '');
    assert.deepEqual(resolveReferencesByIds(['tidak-ada']), []);
  });
});

describe('Integritas data lima layanan bantuan dan catatan unit konseling kampus', () => {
  it('memuat tepat 3 Layanan dan Direktori Indonesia dan 2 Direktori Bantuan Global dengan ID unik tanpa duplikasi atau tumpang tindih', () => {
    const indonesia = getSupportServicesByCategory(SUPPORT_CATEGORY.INDONESIA);
    const global = getSupportServicesByCategory(SUPPORT_CATEGORY.GLOBAL);

    assert.equal(SUPPORT_SERVICES.length, 5);
    assert.equal(indonesia.length, 3);
    assert.equal(global.length, 2);
    assert.equal(indonesia.length + global.length, 5);

    const indonesiaIds = indonesia.map((s) => s.id);
    const globalIds = global.map((s) => s.id);
    const allServiceIds = SUPPORT_SERVICES.map((s) => s.id);

    assert.deepEqual(indonesiaIds, ['healing119', 'puskesmas', 'into-the-light']);
    assert.deepEqual(globalIds, ['find-a-helpline', 'befrienders-worldwide']);

    assert.deepEqual(
      indonesia.map((s) => s.name),
      [
        'Healing119.id',
        'Puskesmas & Fasilitas Kesehatan Terdekat',
        'Into The Light Indonesia',
      ],
    );
    assert.deepEqual(
      global.map((s) => s.name),
      ['Find A Helpline', 'Befrienders Worldwide'],
    );

    const indonesiaIdSet = new Set(indonesiaIds);
    const globalIdSet = new Set(globalIds);
    const overlap = indonesiaIds.filter((id) => globalIdSet.has(id));
    assert.deepEqual(overlap, []);

    const unionIds = new Set([...indonesiaIdSet, ...globalIdSet]);
    assert.equal(unionIds.size, 5);
    assert.equal(new Set(allServiceIds).size, 5);
    assert.deepEqual([...unionIds].sort(), [...allServiceIds].sort());

    assert.equal(
      SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.INDONESIA],
      'Layanan dan Direktori Indonesia',
    );
    assert.equal(SUPPORT_CATEGORY_LABELS[SUPPORT_CATEGORY.GLOBAL], 'Direktori Bantuan Global');

    for (const service of indonesia) {
      assert.equal(service.categoryLabel, 'Layanan dan Direktori Indonesia');
    }
    for (const service of global) {
      assert.equal(service.categoryLabel, 'Direktori Bantuan Global');
    }
  });

  it('tidak memuat nomor telepon tambahan, URL tidak resmi, atau kontak fiktif pada Puskesmas', () => {
    for (const service of SUPPORT_SERVICES) {
      assert.ok(VALID_VERIFICATION_STATUSES.has(service.verificationStatus));
      assert.ok(typeof service.description === 'string' && service.description.length > 0);
      assert.ok(Array.isArray(service.urls));

      const expectedUrls = EXPECTED_SERVICE_URLS[service.id];
      assert.deepEqual(
        service.urls.map((item) => item.url),
        expectedUrls,
      );

      for (const link of service.urls) {
        assert.ok(typeof link.label === 'string' && link.label.length > 0);
        const parsed = new URL(link.url);
        assert.equal(parsed.protocol, 'https:');
      }

      if (service.id === 'healing119') {
        assert.equal(service.contactText, 'Telepon 119 ekstensi 8');
        assert.equal(service.organization, 'Kementerian Kesehatan Republik Indonesia');
      } else {
        assert.equal(
          service.contactText,
          null,
          `Layanan ${service.id} tidak boleh memiliki nomor telepon tambahan`,
        );
      }

      if (service.id === 'puskesmas') {
        assert.equal(service.urls.length, 0);
        assert.equal(service.contactText, null);
        assert.equal(service.organization, null);
      }
    }
  });

  it('catatan umum unit konseling kampus terpisah dari daftar 5 layanan bantuan', () => {
    assert.equal(
      CAMPUS_COUNSELING_NOTE,
      'Mahasiswa juga dapat menghubungi unit layanan konseling atau pusat dukungan mahasiswa di perguruan tinggi masing-masing untuk mencari informasi bantuan yang sesuai.',
    );
    assert.equal(
      SUPPORT_SERVICES.some((s) => s.name.toLowerCase().includes('kampus')),
      false,
    );
  });
});

describe('Format APA 7, tautan eksternal aman, dan integrasi tampilan Fitur #3 & #4', () => {
  it('renderApa7ReferenceHtml() memformat miring jurnal, volume, dan buku secara semantik tanpa memiringkan nomor terbitan', () => {
    const albulescu = getReferenceById('albulescu-2022');
    const albulescuHtml = renderApa7ReferenceHtml(albulescu);
    assert.ok(albulescuHtml.includes('<em>PLOS ONE</em>, <em>17</em>(8), e0272460.'));
    assert.ok(
      albulescuHtml.includes(
        'href="https://doi.org/10.1371/journal.pone.0272460" target="_blank" rel="noopener noreferrer"',
      ),
    );

    const bakker = getReferenceById('bakker-2017');
    const bakkerHtml = renderApa7ReferenceHtml(bakker);
    assert.ok(
      bakkerHtml.includes(
        '<em>Journal of Occupational Health Psychology</em>, <em>22</em>(3), 273–285.',
      ),
    );

    const lazarus = getReferenceById('lazarus-1984');
    const lazarusHtml = renderApa7ReferenceHtml(lazarus);
    assert.equal(
      lazarusHtml,
      'Lazarus, R. S., & Folkman, S. (1984). <em>Stress, appraisal, and coping</em>. Springer Publishing Company.',
    );
    assert.ok(!lazarusHtml.includes('doi.org'));
    assert.ok(!lazarusHtml.includes('<a '));
  });

  it('ResourcesView() merender tepat 5 kartu layanan, 6 entri daftar pustaka, transparansi metodologis, dan seluruh tautan eksternal aman', () => {
    const html = ResourcesView();

    const serviceCardMatches = html.match(/data-service-id="/g) || [];
    const bibliographyMatches = html.match(/id="ref-[a-z]+-\d{4}"/g) || [];
    assert.equal(serviceCardMatches.length, 5);
    assert.equal(bibliographyMatches.length, 6);

    const normalizedHtml = html.replace(/\s+/g, ' ');
    assert.ok(
      normalizedHtml.includes(
        '<h3 id="group-indonesia-heading" class="support-group__title"> Layanan dan Direktori Indonesia </h3>',
      ),
    );
    assert.ok(
      normalizedHtml.includes(
        '<h3 id="group-global-heading" class="support-group__title"> Direktori Bantuan Global </h3>',
      ),
    );
    assert.ok(!normalizedHtml.includes('Layanan Resmi Indonesia'));

    const indonesiaSectionMatch = html.match(
      /id="support-group-indonesia"[\s\S]*?(?=<div class="support-group" id="support-group-global")/,
    );
    const globalSectionMatch = html.match(
      /id="support-group-global"[\s\S]*?(?=<aside[\s\S]*?id="campus-counseling-note")/,
    );
    assert.ok(indonesiaSectionMatch);
    assert.ok(globalSectionMatch);

    const renderedIndonesiaIds = [
      ...indonesiaSectionMatch[0].matchAll(/data-service-id="([^"]+)"/g),
    ].map((m) => m[1]);
    const renderedGlobalIds = [
      ...globalSectionMatch[0].matchAll(/data-service-id="([^"]+)"/g),
    ].map((m) => m[1]);
    assert.deepEqual(renderedIndonesiaIds, ['healing119', 'puskesmas', 'into-the-light']);
    assert.deepEqual(renderedGlobalIds, ['find-a-helpline', 'befrienders-worldwide']);

    assert.ok(
      html.includes(
        'Keberadaan referensi ilmiah pada materi\n                psikoedukasi tidak berarti sembilan butir refleksi telah tervalidasi secara\n                psikometrik.',
      ) ||
        html
          .replace(/\s+/g, ' ')
          .includes(
            'Keberadaan referensi ilmiah pada materi psikoedukasi tidak berarti sembilan butir refleksi telah tervalidasi secara psikometrik.',
          ),
    );
    assert.ok(html.includes(CAMPUS_COUNSELING_NOTE));

    const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/);
    const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/);
    assert.ok(mainMatch, 'Elemen <main> harus tersedia pada ResourcesView()');
    assert.ok(footerMatch, 'Elemen <footer> harus tersedia pada ResourcesView()');

    const mainExternalAnchors = [
      ...mainMatch[0].matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
    ].map((match) => match[0]);
    // 6 URL layanan (1 + 0 + 2 + 2 + 1) + 5 DOI artikel jurnal = 11 tautan eksternal konten utama
    assert.equal(mainExternalAnchors.length, 11);

    const footerExternalAnchors = [
      ...footerMatch[0].matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
    ].map((match) => match[0]);
    // 1 tautan pasif profil GitHub kreator pada footer global
    assert.equal(footerExternalAnchors.length, 1);
    assert.ok(footerExternalAnchors[0].includes('href="https://github.com/yakobmarindal"'));
    assert.ok(footerExternalAnchors[0].includes('target="_blank"'));
    assert.ok(footerExternalAnchors[0].includes('rel="noopener noreferrer"'));

    const externalAnchors = [...html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g)].map(
      (match) => match[0],
    );
    assert.equal(externalAnchors.length, 12);

    for (const anchorTag of externalAnchors) {
      assert.ok(anchorTag.includes('target="_blank"'), `Tautan eksternal tanpa target="_blank": ${anchorTag}`);
      assert.ok(
        anchorTag.includes('rel="noopener noreferrer"'),
        `Tautan eksternal tanpa rel="noopener noreferrer": ${anchorTag}`,
      );
    }
  });

  it('PsychoeducationSection() merender sitasi inline APA 7 dengan tautan internal menuju entri referensi', () => {
    const scoringResult = calculateReflectionScore({
      'academic-1': 2,
      'academic-2': 2,
      'academic-3': 2,
      'energy-1': 2,
      'energy-2': 2,
      'energy-3': 2,
      'focus-1': 2,
      'focus-2': 2,
      'focus-3': 2,
    });
    const recommendation = getPsychoeducationRecommendation(scoringResult);
    const html = PsychoeducationSection({ recommendation, previewZoneId: null });

    assert.ok(html.includes('data-action="open-reference"'));
    assert.ok(html.includes('href="#ref-albulescu-2022"'));
    assert.ok(html.includes('href="#ref-bakker-2017"'));
    assert.ok(html.includes('href="#ref-lazarus-1984"'));
    assert.ok(html.includes('href="#ref-pascoe-2020"'));
    assert.ok(html.includes('href="#ref-regehr-2013"'));
    assert.ok(html.includes('href="#ref-schaufeli-2002"'));
    assert.ok(html.includes('data-action="go-resources"'));
  });
});
