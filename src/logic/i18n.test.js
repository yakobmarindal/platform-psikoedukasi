import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { id as idDict } from '../i18n/id.js';
import { en as enDict } from '../i18n/en.js';
import {
  DEFAULT_LANGUAGE,
  getLanguage,
  getTranslations,
  isSupportedLanguage,
  normalizeLanguage,
  setLanguage,
  subscribeLanguageChange,
  SUPPORTED_LANGUAGES,
  syncDocumentMetadata,
  t,
} from '../i18n/i18n.js';
import {
  ANSWER_OPTIONS,
  REFLECTION_DIMENSIONS,
  REFLECTION_ITEMS,
  REFLECTION_ZONES,
} from '../data/reflectionItems.js';
import {
  PSYCHOEDUCATION_DIMENSION_PACKAGES,
  PSYCHOEDUCATION_ZONE_CARDS,
} from '../data/psychoeducationCards.js';
import {
  ACADEMIC_REFERENCES,
  SUPPORT_CATEGORY,
  SUPPORT_SERVICES,
} from '../data/references.js';
import { calculateReflectionScore } from './scoring.js';
import {
  getPsychoeducationRecommendation,
  RECOMMENDATION_STATUS,
} from './recommendation.js';
import { HomeView } from '../components/HomeView.js';
import { ReflectionView } from '../components/ReflectionView.js';
import { ResourcesView } from '../components/ResourcesView.js';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const I18N_DIR = path.resolve(CURRENT_DIR, '../i18n');

afterEach(() => {
  setLanguage(DEFAULT_LANGUAGE);
});

function extractPlaceholders(text) {
  return [...text.matchAll(/\{([a-zA-Z0-9_]+)\}/g)].map((match) => match[1]).sort();
}

function assertRecursiveParityAndCompleteness(nodeId, nodeEn, keyPath = 'root') {
  assert.notEqual(nodeId, undefined, `Nilai undefined pada id (${keyPath})`);
  assert.notEqual(nodeId, null, `Nilai null pada id (${keyPath})`);
  assert.notEqual(nodeEn, undefined, `Nilai undefined pada en (${keyPath})`);
  assert.notEqual(nodeEn, null, `Nilai null pada en (${keyPath})`);

  const isIdArray = Array.isArray(nodeId);
  const isEnArray = Array.isArray(nodeEn);
  assert.equal(isIdArray, isEnArray, `Ketidaksesuaian tipe array pada ${keyPath}`);

  if (isIdArray) {
    assert.equal(
      nodeId.length,
      nodeEn.length,
      `Panjang array berbeda pada ${keyPath}: id=${nodeId.length}, en=${nodeEn.length}`,
    );
    assert.ok(nodeId.length > 0, `Array kosong pada ${keyPath}`);
    for (let i = 0; i < nodeId.length; i += 1) {
      assertRecursiveParityAndCompleteness(nodeId[i], nodeEn[i], `${keyPath}[${i}]`);
    }
    return;
  }

  const isIdObject = typeof nodeId === 'object';
  const isEnObject = typeof nodeEn === 'object';
  assert.equal(isIdObject, isEnObject, `Ketidaksesuaian tipe objek pada ${keyPath}`);

  if (isIdObject) {
    const idKeys = Object.keys(nodeId).sort();
    const enKeys = Object.keys(nodeEn).sort();
    assert.deepEqual(
      idKeys,
      enKeys,
      `Kunci tidak sejajar pada ${keyPath}: id=[${idKeys.join(', ')}] vs en=[${enKeys.join(', ')}]`,
    );
    assert.ok(idKeys.length > 0, `Objek kosong pada ${keyPath}`);

    for (const key of idKeys) {
      assertRecursiveParityAndCompleteness(nodeId[key], nodeEn[key], `${keyPath}.${key}`);
    }
    return;
  }

  assert.equal(typeof nodeId, 'string', `Nilai id bukan string pada ${keyPath}`);
  assert.equal(typeof nodeEn, 'string', `Nilai en bukan string pada ${keyPath}`);
  assert.ok(nodeId.trim().length > 0, `Teks id kosong atau hanya spasi pada ${keyPath}`);
  assert.ok(nodeEn.trim().length > 0, `Teks en kosong atau hanya spasi pada ${keyPath}`);
  assert.deepEqual(
    extractPlaceholders(nodeId),
    extractPlaceholders(nodeEn),
    `Placeholder tidak cocok antara id dan en pada ${keyPath}`,
  );
}

describe('Kesejajaran kunci dan kelengkapan teks kamus id.js & en.js', () => {
  it('seluruh kunci, struktur bersarang, array, dan placeholder sejajar rekursif tanpa teks kosong', () => {
    assertRecursiveParityAndCompleteness(idDict, enDict);
  });

  it('seluruh ID kanonis Fitur #2, #3, dan #4 tersedia pada kedua kamus bahasa', () => {
    for (const dict of [idDict, enDict]) {
      for (const option of ANSWER_OPTIONS) {
        assert.ok(dict.reflection.answerOptions[option.value]);
      }
      for (const dim of REFLECTION_DIMENSIONS) {
        assert.ok(dict.reflection.dimensions[dim.id]?.label);
      }
      for (const item of REFLECTION_ITEMS) {
        assert.ok(dict.reflection.items[item.id]);
      }
      for (const zone of REFLECTION_ZONES) {
        assert.ok(dict.reflection.zones[zone.id]?.label);
        assert.ok(dict.reflection.zones[zone.id]?.description);
      }
      for (const card of PSYCHOEDUCATION_ZONE_CARDS) {
        const entry = dict.psychoeducation.zoneCards[card.zoneId];
        assert.ok(entry);
        assert.equal(Object.keys(entry.strategies).length, card.strategies.length);
        for (const strategy of card.strategies) {
          assert.ok(entry.strategies[strategy.id]);
          assert.equal(
            entry.strategies[strategy.id].practicalSteps.length,
            strategy.practicalSteps.length,
          );
        }
      }
      for (const pkg of PSYCHOEDUCATION_DIMENSION_PACKAGES) {
        const entry = dict.psychoeducation.dimensionPackages[pkg.dimensionId];
        assert.ok(entry);
        assert.equal(Object.keys(entry.strategies).length, pkg.strategies.length);
        for (const strategy of pkg.strategies) {
          assert.ok(entry.strategies[strategy.id]);
          assert.equal(
            entry.strategies[strategy.id].practicalSteps.length,
            strategy.practicalSteps.length,
          );
        }
      }
      for (const ref of ACADEMIC_REFERENCES) {
        assert.ok(dict.resources.bibliography.entries[ref.id]?.topicCategory);
        assert.ok(dict.resources.bibliography.entries[ref.id]?.verificationNote);
      }
      for (const service of SUPPORT_SERVICES) {
        const entry = dict.resources.support.services[service.id];
        assert.ok(entry?.description);
        assert.ok(entry?.coverageNote);
        assert.ok(entry?.verificationNote);
        if (service.urls.length > 0) {
          assert.equal(entry.linkLabels.length, service.urls.length);
        }
      }
      assert.ok(dict.resources.support.categories[SUPPORT_CATEGORY.INDONESIA]?.label);
      assert.ok(dict.resources.support.categories[SUPPORT_CATEGORY.GLOBAL]?.label);

      const unavailableCodes = Object.values(RECOMMENDATION_STATUS).filter(
        (code) => !code.startsWith('READY_'),
      );
      for (const code of unavailableCodes) {
        assert.ok(dict.psychoeducation.unavailable.reasons[code]);
      }
    }
  });
});

describe('Validasi helper manajemen bahasa src/i18n/i18n.js', () => {
  it('bahasa default adalah id dan bahasa yang didukung hanya id dan en', () => {
    assert.equal(DEFAULT_LANGUAGE, 'id');
    assert.deepEqual([...SUPPORTED_LANGUAGES], ['id', 'en']);
    assert.equal(getLanguage(), 'id');
    assert.equal(isSupportedLanguage('id'), true);
    assert.equal(isSupportedLanguage('en'), true);
    assert.equal(isSupportedLanguage('fr'), false);
    assert.equal(isSupportedLanguage('EN'), false);
    assert.equal(isSupportedLanguage(null), false);
  });

  it('beralih antara id dan en tanpa reload serta memberi tahu subscriber dengan tepat', () => {
    const events = [];
    const unsubscribe = subscribeLanguageChange((nextLang, prevLang) => {
      events.push({ nextLang, prevLang });
    });

    assert.equal(setLanguage('en'), 'en');
    assert.equal(getLanguage(), 'en');
    assert.equal(getTranslations(), enDict);

    // Mengatur ke bahasa yang sama tidak memicu notifikasi duplikat
    assert.equal(setLanguage('en'), 'en');
    assert.equal(events.length, 1);

    assert.equal(setLanguage('id'), 'id');
    assert.equal(getLanguage(), 'id');
    assert.equal(getTranslations(), idDict);

    unsubscribe();

    setLanguage('en');
    assert.deepEqual(events, [
      { nextLang: 'en', prevLang: 'id' },
      { nextLang: 'id', prevLang: 'en' },
    ]);
  });

  it('bahasa tidak valid selalu menghasilkan fallback aman ke id', () => {
    setLanguage('en');
    assert.equal(getLanguage(), 'en');

    for (const invalidLang of ['fr', 'de', 'EN', 'ID', '', null, undefined, 123, {}]) {
      assert.equal(normalizeLanguage(invalidLang), 'id');
      assert.equal(getTranslations(invalidLang), idDict);
    }

    assert.equal(setLanguage('invalid-locale'), 'id');
    assert.equal(getLanguage(), 'id');
  });

  it('fungsi t() mengambil teks bersarang, melakukan interpolasi, dan memiliki fallback aman', () => {
    assert.equal(t('home.title'), idDict.home.title);
    assert.equal(t('home.title', null, 'en'), enDict.home.title);
    assert.equal(
      t('reflection.progress.countText', { answered: 4, total: 9 }, 'id'),
      '4 dari 9 butir terjawab',
    );
    assert.equal(
      t('reflection.progress.countText', { answered: 4, total: 9 }, 'en'),
      '4 of 9 items answered',
    );
    assert.equal(t('kunci.tidak.ada', null, 'en'), 'kunci.tidak.ada');
    assert.ok(t('', null, 'en').length > 0);
  });

  it('syncDocumentMetadata() menghasilkan lang dan title akurat untuk ketiga tampilan di ID dan EN', () => {
    for (const view of ['home', 'reflection', 'resources']) {
      const idMeta = syncDocumentMetadata(view, 'id');
      const enMeta = syncDocumentMetadata(view, 'en');
      assert.equal(idMeta.lang, 'id');
      assert.equal(enMeta.lang, 'en');
      assert.equal(idMeta.title, idDict.meta.documentTitle[view]);
      assert.equal(enMeta.title, enDict.meta.documentTitle[view]);
      assert.notEqual(idMeta.title, enMeta.title);
    }
  });
});

describe('Larangan browser storage pada modul src/i18n/', () => {
  it('id.js, en.js, dan i18n.js tidak menggunakan localStorage maupun sessionStorage', () => {
    const filesToCheck = ['id.js', 'en.js', 'i18n.js'];
    for (const fileName of filesToCheck) {
      const filePath = path.join(I18N_DIR, fileName);
      const sourceCode = readFileSync(filePath, 'utf8');
      assert.equal(
        /localStorage/i.test(sourceCode),
        false,
        `${fileName} tidak boleh mengandung localStorage`,
      );
      assert.equal(
        /sessionStorage/i.test(sourceCode),
        false,
        `${fileName} tidak boleh mengandung sessionStorage`,
      );
    }
  });
});

describe('Integritas data Fitur #4 (6 referensi & 5 layanan) pada kedua bahasa', () => {
  it('ResourcesView di ID dan EN tetap menampilkan 6 referensi APA 7 dan 5 layanan yang identik', () => {
    const expectedDois = [
      'https://doi.org/10.1371/journal.pone.0272460',
      'https://doi.org/10.1037/ocp0000056',
      'https://doi.org/10.1080/02673843.2019.1596823',
      'https://doi.org/10.1016/j.jad.2012.11.026',
      'https://doi.org/10.1177/0022022102033005003',
    ];
    const expectedServiceUrls = [
      'https://www.healing119.id',
      'https://www.intothelightid.org/tentang-bunuh-diri/layanan-konseling-psikolog-psikiater/',
      'https://www.intothelightid.org/',
      'https://findahelpline.com/',
      'https://findahelpline.com/i/iasp',
      'https://www.befrienders.org/',
    ];

    for (const lang of ['id', 'en']) {
      setLanguage(lang);
      const html = ResourcesView();

      const serviceCards = html.match(/data-service-id="/g) || [];
      const refItems = html.match(/id="ref-[a-z]+-\d{4}"/g) || [];
      assert.equal(serviceCards.length, 5);
      assert.equal(refItems.length, 6);

      // Pastikan seluruh judul publikasi APA 7 dan DOI tidak diterjemahkan atau diubah
      for (const ref of ACADEMIC_REFERENCES) {
        assert.ok(html.includes(ref.title), `Judul publikasi ${ref.id} hilang pada bahasa ${lang}`);
        assert.ok(html.includes(ref.authors), `Penulis ${ref.id} hilang pada bahasa ${lang}`);
        assert.ok(
          html.includes(ref.publication),
          `Publikasi ${ref.id} hilang pada bahasa ${lang}`,
        );
      }
      for (const doi of expectedDois) {
        assert.ok(html.includes(`href="${doi}"`), `DOI ${doi} hilang pada bahasa ${lang}`);
      }

      // Pastikan nama resmi layanan, URL, dan nomor kontak 119 ekstensi 8 tetap utuh
      for (const service of SUPPORT_SERVICES) {
        assert.ok(
          html.includes(`>${service.name}</h4>`),
          `Nama resmi layanan ${service.name} berubah pada bahasa ${lang}`,
        );
      }
      for (const url of expectedServiceUrls) {
        assert.ok(html.includes(`href="${url}"`), `URL layanan ${url} hilang pada bahasa ${lang}`);
      }
      assert.ok(html.includes('119') && html.includes('8'));

      // Pastikan tepat 11 tautan eksternal aman di konten utama & 1 tautan GitHub pasif di footer pada kedua bahasa
      const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/);
      const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/);
      assert.ok(mainMatch);
      assert.ok(footerMatch);

      const mainExternalAnchors = [
        ...mainMatch[0].matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
      ].map((match) => match[0]);
      assert.equal(mainExternalAnchors.length, 11);

      const footerExternalAnchors = [
        ...footerMatch[0].matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
      ].map((match) => match[0]);
      assert.equal(footerExternalAnchors.length, 1);
      assert.ok(footerExternalAnchors[0].includes('href="https://github.com/yakobmarindal"'));
      assert.ok(footerExternalAnchors[0].includes('target="_blank"'));
      assert.ok(footerExternalAnchors[0].includes('rel="noopener noreferrer"'));

      const externalAnchors = [
        ...html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g),
      ].map((match) => match[0]);
      assert.equal(externalAnchors.length, 12);
      for (const anchor of externalAnchors) {
        assert.ok(anchor.includes('target="_blank"'));
        assert.ok(anchor.includes('rel="noopener noreferrer"'));
      }
    }

    // Pastikan teks antarmuka benar-benar berubah antarbahasa
    setLanguage('id');
    const idHtml = ResourcesView();
    setLanguage('en');
    const enHtml = ResourcesView();
    assert.ok(idHtml.includes('Daftar Pustaka (APA 7)'));
    assert.ok(enHtml.includes('Reference List (APA 7)'));
    assert.ok(idHtml.includes('Layanan dan Direktori Indonesia'));
    assert.ok(enHtml.includes('Indonesian Services & Directories'));
    assert.ok(idHtml.includes('Dikembangkan oleh Yakob Yenbiser Marindal'));
    assert.ok(enHtml.includes('Developed by Yakob Yenbiser Marindal'));
  });
});

describe('Integrasi pengalih bahasa ID | EN dan preservasi state refleksi lintas bahasa', () => {
  it('ketiga tampilan menyertakan pengalih bahasa ID | EN aksesibel dengan role="group" dan aria-pressed akurat', () => {
    const views = [
      () => HomeView(),
      () => ReflectionView(),
      () => ResourcesView(),
    ];

    for (const lang of ['id', 'en']) {
      setLanguage(lang);
      const idPressed = lang === 'id' ? 'true' : 'false';
      const enPressed = lang === 'en' ? 'true' : 'false';

      for (const renderView of views) {
        const html = renderView();
        assert.ok(html.includes('class="lang-switcher"'));
        assert.ok(html.includes('role="group"'));
        assert.match(
          html,
          new RegExp(`data-lang-switch="id"[^>]*aria-pressed="${idPressed}"`),
        );
        assert.match(
          html,
          new RegExp(`data-lang-switch="en"[^>]*aria-pressed="${enPressed}"`),
        );
      }
    }
  });

  it('pergantian bahasa mempertahankan jawaban parsial, skor, zona, rekomendasi, dan panel zona lain tanpa mengubah logika inti', () => {
    // 1. Jawaban parsial
    const partialAnswers = {
      'academic-1': 2,
      'academic-2': 1,
      'energy-1': 3,
      'focus-2': 0,
    };

    setLanguage('id');
    const partialIdHtml = ReflectionView({ answers: partialAnswers });
    setLanguage('en');
    const partialEnHtml = ReflectionView({ answers: partialAnswers });

    assert.ok(partialIdHtml.includes('4 dari 9 butir terjawab'));
    assert.ok(partialEnHtml.includes('4 of 9 items answered'));
    assert.equal((partialIdHtml.match(/\bchecked\b/g) || []).length, 4);
    assert.equal((partialEnHtml.match(/\bchecked\b/g) || []).length, 4);

    // 2. Jawaban lengkap + hasil skor + rekomendasi + panel Bahan Bacaan Zona Lain terbuka
    const fullAnswers = {
      'academic-1': 2,
      'academic-2': 2,
      'academic-3': 2,
      'energy-1': 1,
      'energy-2': 2,
      'energy-3': 1,
      'focus-1': 1,
      'focus-2': 1,
      'focus-3': 1,
    };
    const result = calculateReflectionScore(fullAnswers);
    const recommendation = getPsychoeducationRecommendation(result);

    assert.equal(result.totalScore, 13);
    assert.equal(result.zone.id, 'attention');
    assert.deepEqual(
      recommendation.dominantDimensions.map((d) => d.id),
      ['academic'],
    );

    setLanguage('id');
    const completeIdHtml = ReflectionView({
      answers: fullAnswers,
      result,
      recommendation,
      previewZoneId: 'high-load',
    });

    setLanguage('en');
    const completeEnHtml = ReflectionView({
      answers: fullAnswers,
      result,
      recommendation,
      previewZoneId: 'high-load',
    });

    // Skor, 9 jawaban, dimensi dominan, dan pratinjau zona lain tetap utuh di kedua bahasa
    assert.equal((completeIdHtml.match(/\bchecked\b/g) || []).length, 9);
    assert.equal((completeEnHtml.match(/\bchecked\b/g) || []).length, 9);
    assert.ok(completeIdHtml.includes('<span class="summary-metric__number">13</span>'));
    assert.ok(completeEnHtml.includes('<span class="summary-metric__number">13</span>'));
    assert.ok(completeIdHtml.includes('Perlu Perhatian & Jeda'));
    assert.ok(completeEnHtml.includes('Needs Attention & Pause'));
    assert.ok(completeIdHtml.includes('id="preview-zone-card"'));
    assert.ok(completeEnHtml.includes('id="preview-zone-card"'));
    assert.ok(completeIdHtml.includes('psycho-zone-card--high-load'));
    assert.ok(completeEnHtml.includes('psycho-zone-card--high-load'));
    assert.ok(completeIdHtml.includes('data-dimension-id="academic"'));
    assert.ok(completeEnHtml.includes('data-dimension-id="academic"'));
  });
});
