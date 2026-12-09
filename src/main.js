import './styles/main.css';
import { HomeView } from './components/HomeView.js';
import { ReflectionView, ScoreSummaryCard } from './components/ReflectionView.js';
import { calculateReflectionScore } from './logic/scoring.js';

const appRoot = document.querySelector('#app');

/**
 * State aplikasi hanya disimpan di memori selama halaman berjalan
 * (tanpa localStorage, sessionStorage, atau pengiriman ke server).
 */
const appState = {
  currentView: 'home',
  answers: {},
  lastResult: null,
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
  });

  const form = appRoot.querySelector('#reflection-form');
  const progressText = appRoot.querySelector('#progress-text');
  const progressBar = appRoot.querySelector('#progress-bar');
  const progressBarFill = appRoot.querySelector('#progress-bar-fill');
  const validationFeedback = appRoot.querySelector('#validation-feedback');
  const summarySlot = appRoot.querySelector('#reflection-summary-slot');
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

  function handleResetReflection() {
    appState.answers = {};
    appState.lastResult = null;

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

    if (summarySlot) {
      summarySlot.innerHTML = '';
    }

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

      // Bersihkan ringkasan lama bila pengguna mengubah jawaban agar skor tidak usang
      if (appState.lastResult !== null) {
        appState.lastResult = null;
        if (summarySlot) {
          summarySlot.innerHTML = '';
        }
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
        appState.lastResult = null;
        if (summarySlot) {
          summarySlot.innerHTML = '';
        }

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
      appState.lastResult = result;

      if (summarySlot) {
        summarySlot.innerHTML = ScoreSummaryCard(result);
        bindSummaryActions();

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

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#reflection-title'));
  }
}

renderHome();
