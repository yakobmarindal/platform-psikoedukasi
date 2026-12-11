import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { DEFAULT_LANGUAGE, setLanguage } from '../i18n/i18n.js';
import { DimensionChart } from '../components/DimensionChart.js';
import { ScoreSummaryCard } from '../components/ReflectionView.js';
import { renderApa7ReferenceHtml, ResourcesView } from '../components/ResourcesView.js';
import { MicroBreakTimer } from '../components/MicroBreakTimer.js';
import { ActionPlanBuilder } from '../components/ActionPlanBuilder.js';
import { PreviewZoneCard } from '../components/PsychoeducationSection.js';
import { HomeView } from '../components/HomeView.js';
import { ReflectionView } from '../components/ReflectionView.js';
import {
  CREATOR_GITHUB_URL,
  CreatorSignature,
  SiteFooter,
  SiteHeader,
} from '../components/SiteChrome.js';
import { calculateReflectionScore } from './scoring.js';
import { getPsychoeducationRecommendation } from './recommendation.js';

const CURRENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(CURRENT_DIR, '../..');
const SRC_ROOT = path.resolve(CURRENT_DIR, '..');

afterEach(() => {
  setLanguage(DEFAULT_LANGUAGE);
});

describe('Audit Pra-Rilis — Keamanan XSS & Validasi URL Komponen', () => {
  it('renderApa7ReferenceHtml menolak skema URL berbahaya (javascript:) dan menetralkan tag HTML', () => {
    const maliciousRef = {
      id: 'test-ref',
      type: 'journal-article',
      authors: 'Author <script>alert(1)</script>',
      year: 2024,
      title: 'Title <img src=x onerror=alert(1)>',
      publication: 'Journal <b>X</b>',
      volume: '1',
      issue: '2',
      pageRange: '1-5',
      doiUrl: 'javascript:alert(1)',
    };

    const html = renderApa7ReferenceHtml(maliciousRef);
    assert.equal(html.includes('<script>'), false);
    assert.equal(html.includes('<img'), false);
    assert.equal(html.includes('javascript:'), false);
    assert.equal(html.includes('<a '), false);
    assert.ok(html.includes('&lt;script&gt;'));
  });

  it('ResourcesView menetralkan payload HTML pada reflectionProgress.zoneLabel', () => {
    const html = ResourcesView({
      reflectionProgress: {
        answeredCount: 9,
        totalItems: 9,
        isComplete: true,
        zoneId: null,
        zoneLabel: '<img src=x onerror=alert(1)>',
      },
    });

    assert.equal(html.includes('<img src=x'), false);
    assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  });

  it('ScoreSummaryCard menetralkan zone.id, totalScore, dan rangeLabel tidak tepercaya', () => {
    const craftedResult = {
      isComplete: true,
      totalScore: '<script>alert(1)</script>',
      dimensionScores: { academic: 3, energy: 3, focus: 3 },
      zone: {
        id: '"><img src=x onerror=alert(1)>',
        label: '<b>Palsu</b>',
        description: '<svg onload=alert(1)>',
        rangeLabel: '0–9<script>x</script>',
      },
    };

    const html = ScoreSummaryCard(craftedResult);
    assert.equal(html.includes('<script>'), false);
    assert.equal(html.includes('<img src=x'), false);
    assert.equal(html.includes('<svg onload='), false);
    assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  });

  it('MicroBreakTimer membatasi status ke daftar valid dan menetralkan formattedTime', () => {
    const html = MicroBreakTimer({
      status: '"><img src=x onerror=alert(1)>',
      remainingSeconds: 45,
      elapsedSeconds: 45,
      formattedTime: '<script>alert(1)</script>',
      phaseIndex: 1,
      phaseNumber: 2,
      dashOffset: 100,
    });

    assert.equal(html.includes('<script>'), false);
    assert.equal(html.includes('<img src=x'), false);
    assert.ok(html.includes('micro-break__status-badge--idle'));
    assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  });

  it('ActionPlanBuilder dan PreviewZoneCard menetralkan tag HTML dan kutipan atribut', () => {
    const baseResult = calculateReflectionScore({
      'academic-1': 2,
      'academic-2': 2,
      'academic-3': 2,
      'energy-1': 1,
      'energy-2': 1,
      'energy-3': 1,
      'focus-1': 1,
      'focus-2': 1,
      'focus-3': 1,
    });
    const baseRec = getPsychoeducationRecommendation(baseResult);
    const craftedRec = {
      ...baseRec,
      primaryZoneCard: {
        ...baseRec.primaryZoneCard,
        strategies: [
          {
            id: 'custom" onclick="alert(1)',
            title: 'Judul "Berbahaya" <script>x</script>',
            explanation: 'Penjelasan <img src=x onerror=alert(1)>',
            practicalSteps: ['Langkah <b>uji</b>'],
            referenceIds: [],
          },
        ],
      },
      dimensionTips: [],
    };

    const planHtml = ActionPlanBuilder({
      recommendation: craftedRec,
      selectedIds: ['custom" onclick="alert(1)'],
      feedbackCode: null,
    });
    assert.equal(planHtml.includes('<script>'), false);
    assert.equal(planHtml.includes('<img src=x'), false);
    assert.equal(planHtml.includes('onclick="alert(1)"'), false);

    const previewHtml = PreviewZoneCard({
      previewCard: {
        ...baseRec.primaryZoneCard,
        zoneId: 'invalid" onclick="alert(1)',
        title: '<script>alert(1)</script>',
      },
      primaryZone: {
        id: 'attention',
        rangeLabel: '10–18<img src=x>',
      },
    });
    assert.equal(previewHtml.includes('<script>'), false);
    assert.equal(previewHtml.includes('<img src=x>'), false);
    assert.equal(previewHtml.includes('onclick="alert(1)"'), false);
  });
});

describe('Audit Pra-Rilis — Metadata Global index.html & Ruang Bawah Grafik SVG Cetak', () => {
  it('index.html memuat metadata global wajib tanpa domain fiktif dan tanpa duplikasi', () => {
    const html = readFileSync(path.join(PROJECT_ROOT, 'index.html'), 'utf8');

    assert.equal((html.match(/<meta\b[^>]*name="theme-color"/gi) || []).length, 1);
    assert.ok(html.includes('<meta name="theme-color" content="#2c5e56" />'));

    assert.equal((html.match(/<meta\b[^>]*name="author"/gi) || []).length, 1);
    assert.ok(html.includes('<meta name="author" content="Yakob Yenbiser Marindal" />'));

    assert.equal((html.match(/<meta\b[^>]*property="og:title"/gi) || []).length, 1);
    assert.equal((html.match(/<meta\b[^>]*property="og:description"/gi) || []).length, 1);
    assert.equal((html.match(/<meta\b[^>]*property="og:type"/gi) || []).length, 1);
    assert.ok(html.includes('<meta property="og:type" content="website" />'));

    assert.equal((html.match(/<meta\b[^>]*property="og:locale"/gi) || []).length, 1);
    assert.ok(html.includes('<meta property="og:locale" content="id_ID" />'));

    assert.equal((html.match(/<meta\b[^>]*property="og:locale:alternate"/gi) || []).length, 1);
    assert.ok(html.includes('<meta property="og:locale:alternate" content="en_US" />'));

    assert.equal((html.match(/<meta\b[^>]*name="twitter:card"/gi) || []).length, 1);
    assert.ok(html.includes('<meta name="twitter:card" content="summary" />'));

    // Tepat satu canonical dan satu og:url dengan URL resmi; tanpa domain fiktif
    const OFFICIAL_URL = 'https://platform-psikoedukasi.netlify.app/';
    assert.equal((html.match(/<link\b[^>]*rel="canonical"/gi) || []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${OFFICIAL_URL}" />`));
    assert.equal((html.match(/<meta\b[^>]*property="og:url"/gi) || []).length, 1);
    assert.ok(html.includes(`<meta property="og:url" content="${OFFICIAL_URL}" />`));
    const netlifyHosts = html.match(/[a-z0-9-]+\.netlify\.app/gi) || [];
    assert.equal(netlifyHosts.length, 2);
    assert.ok(netlifyHosts.every((host) => host === 'platform-psikoedukasi.netlify.app'));
    assert.equal(/github\.com/i.test(html), false);

    // Deskripsi menegaskan non-diagnosis
    assert.match(html, /bukan alat diagnosis klinis/i);
  });

  it('DimensionChart & main.css menyediakan ruang bawah proporsional untuk grafik SVG cetak di ID dan EN', () => {
    const result = calculateReflectionScore({
      'academic-1': 3,
      'academic-2': 2,
      'academic-3': 2,
      'energy-1': 2,
      'energy-2': 2,
      'energy-3': 2,
      'focus-1': 1,
      'focus-2': 1,
      'focus-3': 1,
    });

    setLanguage('id');
    const idHtml = DimensionChart(result);
    assert.ok(idHtml.includes('viewBox="0 0 380 256"'));
    assert.ok(idHtml.includes('Skala sub-skor per dimensi (0 hingga 9)'));
    assert.ok(idHtml.includes('Fokus &amp; Motivasi Belajar'));

    setLanguage('en');
    const enHtml = DimensionChart(result);
    assert.ok(enHtml.includes('viewBox="0 0 380 256"'));
    assert.ok(enHtml.includes('Sub-score scale per dimension (0 to 9)'));

    const mainCss = readFileSync(path.join(SRC_ROOT, 'styles/main.css'), 'utf8');
    const printCss = mainCss.slice(mainCss.indexOf('@media print'));
    assert.ok(printCss.includes('padding: 8pt 10pt 12pt;'));
    assert.ok(printCss.includes('overflow: visible;'));
    assert.ok(printCss.includes('padding-bottom: 2pt;'));
  });
});

describe('Audit Creator Signature — Monogram SVG YM, Atribusi Dwibahasa, Tautan Pasif & Cetak A4', () => {
  it('monogram YM adalah inline SVG 24x24 px dekoratif, hadir di footer seluruh tampilan, dan tidak hadir di header', () => {
    const signatureHtml = CreatorSignature();
    assert.ok(signatureHtml.includes('id="creator-monogram-svg"'));
    assert.ok(signatureHtml.includes('<svg'));
    assert.ok(signatureHtml.includes('width="24"'));
    assert.ok(signatureHtml.includes('height="24"'));
    assert.ok(signatureHtml.includes('aria-hidden="true"'));
    assert.ok(signatureHtml.includes('focusable="false"'));
    assert.ok(signatureHtml.includes('>YM</text>'));
    assert.equal(/<img\b|<iframe\b|<script\b/i.test(signatureHtml), false);

    const headerHtml = SiteHeader({ activeView: 'home' });
    assert.equal(headerHtml.includes('creator-signature'), false);
    assert.equal(headerHtml.includes('creator-monogram-svg'), false);

    for (const viewHtml of [HomeView(), ReflectionView(), ResourcesView()]) {
      assert.ok(viewHtml.includes('id="creator-signature"'));
      assert.ok(viewHtml.includes('id="creator-monogram-svg"'));
    }
  });

  it('teks atribusi berubah sesuai bahasa aktif ID dan EN serta menampilkan hak cipta dan lisensi MIT', () => {
    setLanguage('id');
    const footerId = SiteFooter();
    assert.ok(footerId.includes('Dikembangkan oleh Yakob Yenbiser Marindal'));
    assert.equal(footerId.includes('Developed by Yakob Yenbiser Marindal'), false);
    assert.ok(footerId.includes('© 2026 · MIT License'));

    setLanguage('en');
    const footerEn = SiteFooter();
    assert.ok(footerEn.includes('Developed by Yakob Yenbiser Marindal'));
    assert.equal(footerEn.includes('Dikembangkan oleh Yakob Yenbiser Marindal'), false);
    assert.ok(footerEn.includes('© 2026 · MIT License'));
  });

  it('tautan GitHub adalah elemen <a> pasif tanpa handler JS pada komponen maupun main.js', () => {
    assert.equal(CREATOR_GITHUB_URL, 'https://github.com/yakobmarindal');
    const signatureHtml = CreatorSignature();
    const linkMatch = signatureHtml.match(/<a\b[^>]*id="creator-github-link"[^>]*>[\s\S]*?<\/a>/);
    assert.ok(linkMatch);
    const linkTag = linkMatch[0];

    assert.ok(linkTag.includes('href="https://github.com/yakobmarindal"'));
    assert.ok(linkTag.includes('target="_blank"'));
    assert.ok(linkTag.includes('rel="noopener noreferrer"'));
    assert.ok(linkTag.includes('>GitHub<'));
    assert.equal(/\bonclick\s*=|\bdata-action\s*=/i.test(linkTag), false);

    const mainJs = readFileSync(path.join(SRC_ROOT, 'main.js'), 'utf8');
    assert.equal(mainJs.includes('creator-github-link'), false);
    assert.equal(/github\.com/i.test(mainJs), false);
  });

  it('@media print menyembunyikan .creator-signature bersama .site-footer tanpa mengubah @page A4 portrait', () => {
    const mainCss = readFileSync(path.join(SRC_ROOT, 'styles/main.css'), 'utf8');
    const printBlockStart = mainCss.indexOf('@media print');
    assert.ok(printBlockStart > 0);
    const printCss = mainCss.slice(printBlockStart);

    assert.ok(mainCss.includes('size: A4 portrait;'));
    assert.ok(mainCss.includes('margin: 12mm 14mm;'));
    assert.match(printCss, /\.site-footer,\s*\.creator-signature\b[\s\S]*?display:\s*none\s*!important;/);
  });
});
