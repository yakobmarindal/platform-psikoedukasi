import './styles/main.css';
import { HomeView } from './components/HomeView.js';
import { PreviewZoneCard, PsychoeducationSection } from './components/PsychoeducationSection.js';
import { ReflectionView, ScoreSummaryCard } from './components/ReflectionView.js';
import { ResourcesView } from './components/ResourcesView.js';
import { REFLECTION_ITEMS } from './data/reflectionItems.js';
import { getPsychoeducationRecommendation, getZoneCardById } from './logic/recommendation.js';
import { calculateReflectionScore } from './logic/scoring.js';

const appRoot = document.querySelector('#app');

const VIEW_LABELS = Object.freeze({
  home: 'Beranda',
  reflection: 'Refleksi Mandiri',
  resources: 'Rujukan Ilmiah dan Layanan Bantuan',
});

/**
 * State aplikasi hanya disimpan di memori sesi browser selama halaman berjalan
 * (tanpa localStorage, sessionStorage, database, atau pengiriman ke server).
 *
 * Pemisahan state:
 * 1. appState.navigation — tampilan aktif, tampilan asal, dan target sorotan referensi.
 * 2. appState.reflection — jawaban 9 butir, progres, kelengkapan, hasil skor, zona,
 *    rekomendasi psikoedukasi, dan pratinjau zona lain.
 */
const appState = {
  navigation: {
    currentView: 'home',
    previousView: null,
    highlightRefId: null,
  },
  reflection: {
    answers: {},
    answeredCount: 0,
    totalItems: REFLECTION_ITEMS.length,
    isComplete: false,
    result: null,
    zone: null,
    recommendation: null,
    previewZoneId: null,
  },
};

function ensureViewAnnouncer() {
  let announcer = document.querySelector('#view-announcer');
  if (!announcer && document.body) {
    announcer = document.createElement('div');
    announcer.id = 'view-announcer';
    announcer.className = 'sr-only';
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    document.body.appendChild(announcer);
  }
  return announcer;
}

function announceViewChange(message) {
  const announcer = ensureViewAnnouncer();
  if (!announcer) {
    return;
  }
  announcer.textContent = '';
  window.setTimeout(() => {
    announcer.textContent = message;
  }, 30);
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function focusElementSafely(element) {
  if (!element || typeof element.focus !== 'function') {
    return;
  }
  element.focus({ preventScroll: true });
}

function syncReflectionProgressFromAnswers() {
  const status = calculateReflectionScore(appState.reflection.answers);
  appState.reflection.answeredCount = status.answeredCount;
  appState.reflection.totalItems = status.totalItems;
  if (!status.isComplete) {
    appState.reflection.isComplete = false;
  }
  return status;
}

function updateNavigationHistory(nextView) {
  if (appState.navigation.currentView !== nextView) {
    appState.navigation.previousView = appState.navigation.currentView;
  }
  appState.navigation.currentView = nextView;
}

function navigateTo(view, options = {}) {
  if (view === 'home') {
    renderHome({ focusHeading: options.focusHeading !== false, announce: true });
    return;
  }
  if (view === 'reflection') {
    renderReflection({ focusHeading: options.focusHeading !== false, announce: true });
    return;
  }
  if (view === 'resources') {
    renderResources({
      focusHeading: options.focusHeading !== false,
      targetRefId: options.targetRefId || null,
      announce: true,
    });
  }
}

function bindPrimaryNavigation() {
  if (!appRoot) {
    return;
  }

  appRoot.querySelectorAll('[data-nav-view]').forEach((navButton) => {
    navButton.addEventListener('click', () => {
      const targetView = navButton.dataset.navView;
      if (!targetView || targetView === appState.navigation.currentView) {
        return;
      }
      navigateTo(targetView, { focusHeading: true });
    });
  });
}

function renderHome({ focusHeading = false, announce = false } = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('home');
  appState.navigation.highlightRefId = null;
  appRoot.innerHTML = HomeView();

  bindPrimaryNavigation();

  const startButton = appRoot.querySelector('#start-reflection-btn');
  if (startButton) {
    startButton.addEventListener('click', () => {
      navigateTo('reflection', { focusHeading: true });
    });
  }

  const openResourcesBtn = appRoot.querySelector('#open-resources-btn');
  if (openResourcesBtn) {
    openResourcesBtn.addEventListener('click', () => {
      navigateTo('resources', { focusHeading: true });
    });
  }

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#platform-title'));
  }

  if (announce) {
    announceViewChange(`Menampilkan halaman ${VIEW_LABELS.home}.`);
  }
}

function renderResources({ focusHeading = false, targetRefId = null, announce = false } = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('resources');
  appState.navigation.highlightRefId = targetRefId || null;

  appRoot.innerHTML = ResourcesView({
    highlightRefId: targetRefId,
    reflectionProgress: {
      answeredCount: appState.reflection.answeredCount,
      totalItems: appState.reflection.totalItems,
      isComplete: appState.reflection.isComplete,
      zoneLabel: appState.reflection.zone ? appState.reflection.zone.label : null,
    },
  });

  bindPrimaryNavigation();

  const backHomeBtn = appRoot.querySelector('#resources-back-home-btn');
  if (backHomeBtn) {
    backHomeBtn.addEventListener('click', () => {
      navigateTo('home', { focusHeading: true });
    });
  }

  const backReflectionBtn = appRoot.querySelector('#resources-back-reflection-btn');
  if (backReflectionBtn) {
    backReflectionBtn.addEventListener('click', () => {
      navigateTo('reflection', { focusHeading: true });
    });
  }

  if (targetRefId) {
    const targetRefElement = appRoot.querySelector(`#ref-${targetRefId}`);
    if (targetRefElement) {
      targetRefElement.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      });
      focusElementSafely(targetRefElement);
      if (announce) {
        announceViewChange(
          `Menampilkan halaman ${VIEW_LABELS.resources} pada entri referensi yang dipilih.`,
        );
      }
      return;
    }
  }

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#resources-title'));
  }

  if (announce) {
    announceViewChange(`Menampilkan halaman ${VIEW_LABELS.resources}.`);
  }
}

function renderReflection({ focusHeading = false, announce = false } = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('reflection');
  appState.navigation.highlightRefId = null;

  appRoot.innerHTML = ReflectionView({
    answers: appState.reflection.answers,
    result: appState.reflection.result,
    recommendation: appState.reflection.recommendation,
    previewZoneId: appState.reflection.previewZoneId,
  });

  bindPrimaryNavigation();

  const form = appRoot.querySelector('#reflection-form');
  const progressText = appRoot.querySelector('#progress-text');
  const progressBar = appRoot.querySelector('#progress-bar');
  const progressBarFill = appRoot.querySelector('#progress-bar-fill');
  const validationFeedback = appRoot.querySelector('#validation-feedback');
  const summarySlot = appRoot.querySelector('#reflection-summary-slot');
  const psychoeducationSlot = appRoot.querySelector('#psychoeducation-slot');
  const backHomeBtn = appRoot.querySelector('#back-home-btn');
  const reflectionResourcesBtn = appRoot.querySelector('#reflection-resources-btn');

  function updateProgressUI() {
    const status = syncReflectionProgressFromAnswers();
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
        navigateTo('home', { focusHeading: true });
      });
    }
  }

  function updateOtherZonePreviewUI({ focusPreview = false, returnFocusToPrimary = false } = {}) {
    if (!psychoeducationSlot) {
      return;
    }

    const recommendation = appState.reflection.recommendation;
    if (!recommendation || !recommendation.isAvailable || !recommendation.primaryZone) {
      return;
    }

    const primaryZone = recommendation.primaryZone;
    const previewCard =
      appState.reflection.previewZoneId && appState.reflection.previewZoneId !== primaryZone.id
        ? getZoneCardById(appState.reflection.previewZoneId)
        : null;

    if (!previewCard) {
      appState.reflection.previewZoneId = null;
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
          appState.reflection.previewZoneId = null;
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
        const recommendation = appState.reflection.recommendation;
        if (
          !targetZoneId ||
          !recommendation ||
          !recommendation.isAvailable ||
          !recommendation.primaryZone ||
          targetZoneId === recommendation.primaryZone.id
        ) {
          return;
        }

        const isClosingCurrent = appState.reflection.previewZoneId === targetZoneId;
        appState.reflection.previewZoneId = isClosingCurrent ? null : targetZoneId;
        updateOtherZonePreviewUI({ focusPreview: !isClosingCurrent });
      });
    });

    const closeBtn = psychoeducationSlot.querySelector('#close-preview-zone-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        appState.reflection.previewZoneId = null;
        updateOtherZonePreviewUI({ returnFocusToPrimary: true });
      });
    }
  }

  function clearResultsUI() {
    appState.reflection.isComplete = false;
    appState.reflection.result = null;
    appState.reflection.zone = null;
    appState.reflection.recommendation = null;
    appState.reflection.previewZoneId = null;

    if (summarySlot) {
      summarySlot.innerHTML = '';
    }
    if (psychoeducationSlot) {
      psychoeducationSlot.innerHTML = '';
    }
  }

  function handleResetReflection() {
    appState.reflection.answers = {};
    appState.reflection.answeredCount = 0;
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
      navigateTo('home', { focusHeading: true });
    });
  }

  if (reflectionResourcesBtn) {
    reflectionResourcesBtn.addEventListener('click', () => {
      navigateTo('resources', { focusHeading: true });
    });
  }

  if (psychoeducationSlot) {
    psychoeducationSlot.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) {
        return;
      }

      const referenceLink = target.closest('[data-action="open-reference"]');
      if (referenceLink) {
        event.preventDefault();
        const refId = referenceLink.dataset.refId;
        navigateTo('resources', { focusHeading: false, targetRefId: refId || null });
        return;
      }

      const resourcesButton = target.closest('[data-action="go-resources"]');
      if (resourcesButton) {
        navigateTo('resources', { focusHeading: true });
      }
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
      appState.reflection.answers[itemId] = numericValue;

      const card = target.closest('.question-card');
      if (card) {
        card.querySelectorAll('.option-choice').forEach((choiceLabel) => {
          const radio = choiceLabel.querySelector('input[type="radio"]');
          choiceLabel.classList.toggle('is-selected', Boolean(radio && radio.checked));
        });
      }

      setItemErrorState(itemId, false);

      // Bersihkan ringkasan dan rekomendasi lama bila pengguna mengubah jawaban agar tidak usang
      if (appState.reflection.result !== null || appState.reflection.recommendation !== null) {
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

      const result = calculateReflectionScore(appState.reflection.answers);

      if (!result.isComplete) {
        clearResultsUI();
        syncReflectionProgressFromAnswers();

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
      appState.reflection.answeredCount = result.answeredCount;
      appState.reflection.totalItems = result.totalItems;
      appState.reflection.isComplete = true;
      appState.reflection.result = result;
      appState.reflection.zone = result.zone;
      appState.reflection.recommendation = recommendation;
      appState.reflection.previewZoneId = null;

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

  if (announce) {
    announceViewChange(`Menampilkan halaman ${VIEW_LABELS.reflection}.`);
  }
}

ensureViewAnnouncer();
renderHome();
