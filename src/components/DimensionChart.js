/**
 * Komponen Grafik Profil Tiga Dimensi SVG murni (Fitur #6 — Kelompok 1).
 *
 * Ketentuan:
 * - Mengambil nilai sub-skor 0–9 langsung dari hasil scoring.js tanpa menghitung ulang.
 * - Menggunakan inline SVG murni tanpa library eksternal dan tanpa gambar eksternal.
 * - Aksesibel (role="img", aria-label ID/EN, <title>, <desc>, serta daftar teks sr-only).
 * - Membedakan dimensi melalui label, posisi, bentuk penanda, nilai angka, dan warna.
 */

import { REFLECTION_DIMENSIONS } from '../data/reflectionItems.js';
import { t } from '../i18n/i18n.js';

const CHART_STYLE_TOKENS = Object.freeze({
  academic: { fill: '#2c5e56', shape: 'circle' },
  energy: { fill: '#945d18', shape: 'square' },
  focus: { fill: '#355c7d', shape: 'diamond' },
});

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Menyusun data terstruktur untuk Grafik Profil Tiga Dimensi dari hasil scoring kanonis.
 *
 * @param {object | null} result Keluaran lengkap dari calculateReflectionScore().
 * @returns {Array<{ id: string, label: string, score: number, maxScore: number, ratio: number, fill: string, shape: string }>}
 */
export function buildDimensionChartData(result) {
  if (!result || !result.isComplete || !result.dimensionScores) {
    return [];
  }

  return REFLECTION_DIMENSIONS.map((dimension) => {
    const rawScore = result.dimensionScores[dimension.id];
    const safeScore =
      typeof rawScore === 'number' && Number.isFinite(rawScore)
        ? Math.max(0, Math.min(dimension.maxScore, rawScore))
        : 0;
    const style = CHART_STYLE_TOKENS[dimension.id] || { fill: '#2c5e56', shape: 'circle' };

    return {
      id: dimension.id,
      label: t(`reflection.dimensions.${dimension.id}.label`),
      score: safeScore,
      maxScore: dimension.maxScore,
      ratio: dimension.maxScore > 0 ? safeScore / dimension.maxScore : 0,
      fill: style.fill,
      shape: style.shape,
    };
  });
}

function renderShapeMarker(shape, x, y, fill) {
  if (shape === 'square') {
    return `<rect x="${x - 4.5}" y="${y - 4.5}" width="9" height="9" rx="2" fill="${fill}" />`;
  }
  if (shape === 'diamond') {
    return `<polygon points="${x},${y - 5.5} ${x + 5.5},${y} ${x},${y + 5.5} ${x - 5.5},${y}" fill="${fill}" />`;
  }
  return `<circle cx="${x}" cy="${y}" r="4.8" fill="${fill}" />`;
}

/**
 * Merender Grafik Profil Tiga Dimensi berbasis inline SVG yang responsif mulai 320px.
 *
 * @param {object | null} result
 * @returns {string}
 */
export function DimensionChart(result) {
  const rows = buildDimensionChartData(result);
  if (rows.length === 0) {
    return '';
  }

  const academicRow = rows[0];
  const energyRow = rows[1];
  const focusRow = rows[2];
  const maxDim = academicRow.maxScore;

  const ariaSummary = t('reflection.chart.ariaSummary', {
    academicLabel: academicRow.label,
    academicScore: academicRow.score,
    energyLabel: energyRow.label,
    energyScore: energyRow.score,
    focusLabel: focusRow.label,
    focusScore: focusRow.score,
    max: maxDim,
  });

  const trackLeft = 12;
  const trackWidth = 356;
  const rowStartY = 26;
  const rowStepY = 66;
  const barYOffset = 18;
  const barHeight = 20;
  const gridTop = 24;
  const gridBottom = 212;
  const ticks = [0, 3, 6, 9];

  const gridMarkup = ticks
    .map((tickValue) => {
      const x = trackLeft + (tickValue / maxDim) * trackWidth;
      const anchor = tickValue === 0 ? 'start' : tickValue === maxDim ? 'end' : 'middle';
      return `
        <line
          x1="${x.toFixed(1)}"
          y1="${gridTop}"
          x2="${x.toFixed(1)}"
          y2="${gridBottom}"
          stroke="#d9e1dd"
          stroke-width="1"
          stroke-dasharray="${tickValue === 0 || tickValue === maxDim ? 'none' : '3 3'}"
        />
        <text
          x="${x.toFixed(1)}"
          y="${gridBottom + 16}"
          text-anchor="${anchor}"
          fill="#586762"
          font-size="11.5"
          font-weight="600"
          font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        >${tickValue}</text>
      `;
    })
    .join('');

  const barsMarkup = rows
    .map((row, index) => {
      const rowY = rowStartY + index * rowStepY;
      const barY = rowY + barYOffset;
      const fillWidth = row.ratio > 0 ? Math.max(6, row.ratio * trackWidth) : 0;
      const scoreText = t('reflection.chart.scoreShort', { score: row.score, max: row.maxScore });

      return `
        <g data-chart-dimension="${row.id}">
          ${renderShapeMarker(row.shape, trackLeft + 5, rowY - 4, row.fill)}
          <text
            x="${trackLeft + 16}"
            y="${rowY}"
            fill="#1c2825"
            font-size="13.5"
            font-weight="700"
            font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
          >${escapeXml(row.label)}</text>
          <text
            x="${trackLeft + trackWidth}"
            y="${rowY}"
            text-anchor="end"
            fill="#1c443d"
            font-size="13.5"
            font-weight="700"
            font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
          >${escapeXml(scoreText)}</text>

          <rect
            x="${trackLeft}"
            y="${barY}"
            width="${trackWidth}"
            height="${barHeight}"
            rx="10"
            fill="#eff3f1"
            stroke="#d9e1dd"
            stroke-width="1"
          />
          ${
            fillWidth > 0
              ? `<rect
                  class="dimension-chart__bar"
                  x="${trackLeft}"
                  y="${barY}"
                  width="${fillWidth.toFixed(1)}"
                  height="${barHeight}"
                  rx="10"
                  fill="${row.fill}"
                />`
              : ''
          }
        </g>
      `;
    })
    .join('');

  const srListMarkup = rows
    .map(
      (row) => `
        <li>
          ${escapeXml(row.label)}: ${escapeXml(t('reflection.summary.dimensionValue', { score: row.score, max: row.maxScore }))}
        </li>
      `,
    )
    .join('');

  return `
    <figure
      id="dimension-chart-figure"
      class="dimension-chart"
      aria-labelledby="dimension-chart-heading"
    >
      <div class="dimension-chart__header">
        <h3 id="dimension-chart-heading" class="summary-dimensions__title">
          ${t('reflection.chart.heading')}
        </h3>
        <p class="summary-dimensions__hint">${t('reflection.chart.subtitle')}</p>
      </div>

      <div class="dimension-chart__canvas">
        <svg
          id="dimension-profile-svg"
          class="dimension-chart__svg"
          viewBox="0 0 380 256"
          width="100%"
          role="img"
          aria-label="${escapeXml(ariaSummary)}"
        >
          <title>${escapeXml(t('reflection.chart.heading'))}</title>
          <desc>${escapeXml(ariaSummary)}</desc>
          ${gridMarkup}
          ${barsMarkup}
        </svg>
      </div>

      <figcaption class="dimension-chart__caption">
        ${t('reflection.chart.scaleLabel')}
      </figcaption>

      <ul class="sr-only" id="summary-dimension-scores">
        ${srListMarkup}
      </ul>
    </figure>
  `;
}
