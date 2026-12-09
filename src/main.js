import './styles/main.css';
import { HomeView } from './components/HomeView.js';
import { PreviewZoneCard, PsychoeducationSection } from './components/PsychoeducationSection.js';
import { ReflectionView, ScoreSummaryCard } from './components/ReflectionView.js';
import { getPsychoeducationRecommendation, getZoneCardById } from './logic/recommendation.js';
import { calculateReflectionScore } from './logic/scoring.js';

const appRoot = document.querySelector('#app');

/**
 * State aplikasi hanya disimpan di memori selama halaman berjalan
 * (tanpa localStorage, sessionStorage, atau pengiriman ke server).
 * State peninjauan zona lain (previewZoneId) dipisahkan dari hasil refleksi asli.
 */
const appState = {
  currentView: 'home',
  answers: {},
  lastResult: null,
  lastRecommendation: null,
  previewZoneId: null,
};

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function focusElementSafely(element) {
  if (!element || typeof element.focus !== 'function') {
    return;
  }
  element.focus({ preventScroll: true });
}

function renderHome({ focusHeading = false } = {}) {
  if (!appRoot) {
    return;
  }

  appState.currentView = 'home';
  appRoot.innerHTML = HomeView();

  const startButton = appRoot.querySelector('#start-reflection-btn');
  if (startButton) {
    startButton.addEventListener('click', () => {
      renderReflection({ focusHeading: true });
    });
  }

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#platform-title'));
  }
}

function renderReflection({ focusHeading = false } = {}) {
  if (!appRoot) {
    return;
  }

  appState.currentView = 'reflection';
  appRoot.innerHTML = ReflectionView({
    answers: appState.answers,
    result: appState.lastResult,
    recommendation: appState.lastRecommendation,
    previewZoneId: appState.previewZoneId,
  });

  const form = appRoot.querySelector('#reflection-form');
  const progressText = appRoot.querySelector('#progress-text');
  const progressBar = appRoot.querySelector('#progress-bar');
  const progressBarFill = appRoot.querySelector('#progress-bar-fill');
  const validationFeedback = appRoot.querySelector('#validation-feedback');
  const summarySlot = appRoot.querySelector('#reflection-summary-slot');
  const psychoeducationSlot = appRoot.querySelector('#psychoeducation-slot');
  const backHomeBtn = appRoot.querySelector('#back-home-btn');

  function updateProgressUI() {
    const status = calculateReflectionScore(appState.answers);
    const labelText = `${status.answeredCount} dari ${status.totalItems} butir terjawab`;
    const widthPercent = Math.round((status.answeredCount / status.totalItems) * 100);

    if (progressText) {
      progressText.textContent = labelText;
    }

    if (progressBar) {
      progressBar.setAttribute('aria-valuenow', String(status.answeredCount));
      progressBar.setAttribute('aria-valuetext', labelText);
    }

    if (progressBarFill) {
      progressBarFill.style.width = `${widthPercent}%`;
    }

    return status;
  }

  function clearValidationNotice() {
    if (!validationFeedback) {
      return;
    }
    validationFeedback.textContent = '';
    validationFeedback.classList.remove('is-visible', 'is-reannounced');
  }

  function showValidationNotice(message) {
    if (!validationFeedback) {
      return;
    }
    validationFeedback.textContent = message;
    validationFeedback.classList.add('is-visible');
    validationFeedback.classList.remove('is-reannounced');
    void validationFeedback.offsetWidth;
    validationFeedback.classList.add('is-reannounced');
  }

  function setItemErrorState(itemId, isError) {
    if (!form) {
      return;
    }
    const card = form.querySelector(`#question-${itemId}`);
    const errorEl = form.querySelector(`#error-${itemId}`);
    if (card) {
      card.classList.toggle('is-unanswered', isError);
    }
    if (errorEl) {
      errorEl.setAttribute('aria-hidden', isError ? 'false' : 'true');
    }
  }

  function clearAllItemErrors() {
    if (!form) {
      return;
    }
    form.querySelectorAll('.question-card.is-unanswered').forEach((card) => {
      card.classList.remove('is-unanswered');
    });
    form.querySelectorAll('.question-card__error').forEach((errorEl) => {
      errorEl.setAttribute('aria-hidden', 'true');
    });
  }

  function bindSummaryActions() {
    if (!summarySlot) {
      return;
    }

    const resetBtn = summarySlot.querySelector('#reset-reflection-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', handleResetReflection);
    }

    const summaryHomeBtn = summarySlot.querySelector('#summary-home-btn');
    if (summaryHomeBtn) {
      summaryHomeBtn.addEventListener('click', () => {
        renderHome({ focusHeading: true });
      });
    }
  }

  function updateOtherZonePreviewUI({ focusPreview = false, returnFocusToPrimary = false } = {}) {
    if (!psychoeducationSlot) {
      return;
    }

    const recommendation = appState.lastRecommendation;
    if (!recommendation || !recommendation.isAvailable || !recommendation.primaryZone) {
      return;
    }

    const primaryZone = recommendation.primaryZone;
    const previewCard =
      appState.previewZoneId && appState.previewZoneId !== primaryZone.id
        ? getZoneCardById(appState.previewZoneId)
        : null;

    if (!previewCard) {
      appState.previewZoneId = null;
    }

    const previewPanel = psychoeducationSlot.querySelector('#other-zones-preview-panel');
    const previewStatus = psychoeducationSlot.querySelector('#preview-zone-status');
    const previewButtons = psychoeducationSlot.querySelectorAll('[data-action="preview-zone"]');

    previewButtons.forEach((button) => {
      const buttonZoneId = button.dataset.zoneId;
      const isSelected = Boolean(previewCard && buttonZoneId === previewCard.zoneId);
      button.classList.toggle('is-active', isSelected);
      button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

      const metaEl = button.querySelector('.zone-preview-btn__meta');
      const zoneCard = getZoneCardById(buttonZoneId);
      if (metaEl && zoneCard) {
        metaEl.textContent = `Skor ${zoneCard.scoreRange} · ${isSelected ? 'Sedang Dibuka' : 'Buka Bahan Bacaan'}`;
      }
    });

    if (previewPanel) {
      previewPanel.innerHTML = PreviewZoneCard({ previewCard, primaryZone });
      const closeBtn = previewPanel.querySelector('#close-preview-zone-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          appState.previewZoneId = null;
          updateOtherZonePreviewUI({ returnFocusToPrimary: true });
        });
      }
    }

    if (previewStatus) {
      previewStatus.textContent = previewCard
        ? `Menampilkan bahan bacaan zona lain: ${previewCard.zoneLabel}. Hasil refleksi Anda tetap ${primaryZone.label}.`
        : `Bahan bacaan zona lain ditutup. Kembali ke kartu zona Anda: ${primaryZone.label}.`;
    }

    if (focusPreview && previewCard && previewPanel) {
      const previewHeading = previewPanel.querySelector('#preview-zone-heading');
      const previewCardEl = previewPanel.querySelector('#preview-zone-card');
      if (previewCardEl) {
        previewCardEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }
      focusElementSafely(previewHeading);
    }

    if (returnFocusToPrimary) {
      const primaryCardEl = psychoeducationSlot.querySelector('#primary-zone-card');
      const primaryHeading = psychoeducationSlot.querySelector('#primary-zone-card-heading');
      if (primaryCardEl) {
        primaryCardEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      focusElementSafely(primaryHeading);
    }
  }

  function bindPsychoeducationActions() {
    if (!psychoeducationSlot) {
      return;
    }

    const previewButtons = psychoeducationSlot.querySelectorAll('[data-action="preview-zone"]');
    previewButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const targetZoneId = button.dataset.zoneId;
        const recommendation = appState.lastRecommendation;
        if (
          !targetZoneId ||
          !recommendation ||
          !recommendation.isAvailable ||
          !recommendation.primaryZone ||
          targetZoneId === recommendation.primaryZone.id
        ) {
          return;
        }

        const isClosingCurrent = appState.previewZoneId === targetZoneId;
        appState.previewZoneId = isClosingCurrent ? null : targetZoneId;
        updateOtherZonePreviewUI({ focusPreview: !isClosingCurrent });
      });
    });

    const closeBtn = psychoeducationSlot.querySelector('#close-preview-zone-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        appState.previewZoneId = null;
        updateOtherZonePreviewUI({ returnFocusToPrimary: true });
      });
    }
  }

  function clearResultsUI() {
    appState.lastResult = null;
    appState.lastRecommendation = null;
    appState.previewZoneId = null;

    if (summarySlot) {
      summarySlot.innerHTML = '';
    }
    if (psychoeducationSlot) {
      psychoeducationSlot.innerHTML = '';
    }
  }

  function handleResetReflection() {
    appState.answers = {};
    clearResultsUI();

    if (form) {
      form.reset();
      form.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.checked = false;
      });
      form.querySelectorAll('.option-choice.is-selected').forEach((label) => {
        label.classList.remove('is-selected');
      });
    }

    clearAllItemErrors();
    clearValidationNotice();
    updateProgressUI();

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    focusElementSafely(appRoot.querySelector('#reflection-title'));
  }

  if (backHomeBtn) {
    backHomeBtn.addEventListener('click', () => {
      renderHome({ focusHeading: true });
    });
  }

  if (form) {
    form.addEventListener('change', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target.type !== 'radio') {
        return;
      }

      const itemId = target.name;
      // Konversi nilai HTML ke angka dilakukan di batas antarmuka sebelum dikirim ke fungsi scoring
      const numericValue = Number(target.value);
      appState.answers[itemId] = numericValue;

      const card = target.closest('.question-card');
      if (card) {
        card.querySelectorAll('.option-choice').forEach((choiceLabel) => {
          const radio = choiceLabel.querySelector('input[type="radio"]');
          choiceLabel.classList.toggle('is-selected', Boolean(radio && radio.checked));
        });
      }

      setItemErrorState(itemId, false);

      // Bersihkan ringkasan dan rekomendasi lama bila pengguna mengubah jawaban agar tidak usang
      if (appState.lastResult !== null || appState.lastRecommendation !== null) {
        clearResultsUI();
      }

      const status = updateProgressUI();

      if (validationFeedback && validationFeedback.classList.contains('is-visible')) {
        const remainingCount = status.missingItemIds.length + status.invalidItemIds.length;
        if (remainingCount === 0) {
          clearValidationNotice();
        } else {
          validationFeedback.textContent = `Masih ada ${remainingCount} pernyataan yang belum dijawab. Lengkapi terlebih dahulu untuk melihat ringkasan refleksi.`;
        }
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const result = calculateReflectionScore(appState.answers);

      if (!result.isComplete) {
        clearResultsUI();

        const incompleteIds = [...result.missingItemIds, ...result.invalidItemIds];
        clearAllItemErrors();
        incompleteIds.forEach((itemId) => setItemErrorState(itemId, true));

        const missingCount = incompleteIds.length;
        showValidationNotice(
          `Masih ada ${missingCount} pernyataan yang belum dijawab. Lengkapi terlebih dahulu untuk melihat ringkasan refleksi.`,
        );

        const firstIncompleteId = incompleteIds[0];
        if (firstIncompleteId) {
          const firstCard = form.querySelector(`#question-${firstIncompleteId}`);
          const firstRadio = firstCard ? firstCard.querySelector('input[type="radio"]') : null;

          if (firstCard) {
            firstCard.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'center',
            });
          }

          focusElementSafely(firstRadio || firstCard);
        }
        return;
      }

      clearAllItemErrors();
      clearValidationNotice();
      const recommendation = getPsychoeducationRecommendation(result);
      appState.lastResult = result;
      appState.lastRecommendation = recommendation;
      appState.previewZoneId = null;

      if (summarySlot) {
        summarySlot.innerHTML = ScoreSummaryCard(result);
        bindSummaryActions();
      }

      if (psychoeducationSlot) {
        psychoeducationSlot.innerHTML = PsychoeducationSection({
          recommendation,
          previewZoneId: null,
        });
        bindPsychoeducationActions();
      }

      if (summarySlot) {
        const summarySection = summarySlot.querySelector('#reflection-summary');
        const summaryHeading = summarySlot.querySelector('#summary-heading');
        if (summarySection) {
          summarySection.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
        focusElementSafely(summaryHeading);
      }
    });
  }

  bindSummaryActions();
  bindPsychoeducationActions();

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#reflection-title'));
  }
}

renderHome();
