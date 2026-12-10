import './styles/main.css';
import { ActionPlanBuilder, PrintReportAppendix } from './components/ActionPlanBuilder.js';
import { HomeView } from './components/HomeView.js';
import {
  createMicroBreakTimerController,
  MICRO_BREAK_DURATION_SECONDS,
  MicroBreakTimer,
} from './components/MicroBreakTimer.js';
import { PreviewZoneCard, PsychoeducationSection } from './components/PsychoeducationSection.js';
import {
  formatValidationMissingMessage,
  ReflectionView,
  ScoreSummaryCard,
} from './components/ReflectionView.js';
import { ResourcesView } from './components/ResourcesView.js';
import { REFLECTION_ITEMS } from './data/reflectionItems.js';
import {
  getTranslations,
  setLanguage,
  subscribeLanguageChange,
  syncDocumentMetadata,
  t,
} from './i18n/i18n.js';
import {
  createInitialActionPlanState,
  getAvailableStrategiesFromRecommendation,
  removeStrategyFromActionPlan,
  resetActionPlanState,
  toggleStrategyInActionPlan,
} from './logic/actionPlan.js';
import { getPsychoeducationRecommendation, getZoneCardById } from './logic/recommendation.js';
import { calculateReflectionScore } from './logic/scoring.js';
import { buildSafePlatformUrl, buildSafeShareText, copySharePayload } from './logic/share.js';
import {
  isSoundEnabled,
  playResultChord,
  playSelectTone,
  playTimerCompleteTone,
  toggleSound,
} from './logic/sound.js';

const appRoot = document.querySelector('#app');

/**
 * State aplikasi hanya disimpan di memori sesi browser selama halaman berjalan
 * (tanpa localStorage, sessionStorage, database, atau pengiriman ke server).
 *
 * Pemisahan state:
 * 1. appState.navigation — tampilan aktif, tampilan asal, dan target sorotan referensi.
 * 2. appState.reflection — jawaban 9 butir, progres, kelengkapan, hasil skor, zona,
 *    rekomendasi psikoedukasi, pratinjau zona lain, dan penanda validasi aktif.
 * 3. appState.actionPlan — pilihan 1–3 strategi kanonis rencana pemulihan 72 jam.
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
    unansweredErrorIds: [],
  },
  actionPlan: createInitialActionPlanState(),
};

const microBreakTimer = createMicroBreakTimerController();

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

function cleanupReflectionLifecycle(nextView) {
  if (appState.navigation.currentView === 'reflection' && nextView !== 'reflection') {
    microBreakTimer.pauseForUnmount();
    microBreakTimer.setHandlers({});
  }
}

function navigateTo(view, options = {}) {
  cleanupReflectionLifecycle(view);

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

function bindLanguageSwitcher() {
  if (!appRoot) {
    return;
  }

  appRoot.querySelectorAll('[data-lang-switch]').forEach((langButton) => {
    langButton.addEventListener('click', () => {
      const targetLang = langButton.dataset.langSwitch;
      if (!targetLang) {
        return;
      }
      setLanguage(targetLang);
    });
  });
}

function updateSoundToggleButtonUI(button, isEnabled) {
  if (!button) {
    return;
  }

  button.classList.toggle('is-active', isEnabled);
  button.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
  button.setAttribute(
    'aria-label',
    t(isEnabled ? 'common.soundToggle.ariaOn' : 'common.soundToggle.ariaOff'),
  );

  const labelEl = button.querySelector('.sound-toggle__label');
  if (labelEl) {
    labelEl.textContent = t(isEnabled ? 'common.soundToggle.labelOn' : 'common.soundToggle.labelOff');
  }

  const iconEl = button.querySelector('.sound-toggle__icon');
  if (iconEl) {
    iconEl.innerHTML = isEnabled
      ? '<path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M15.5 8.5C16.5 9.5 17 10.7 17 12C17 13.3 16.5 14.5 15.5 15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /><path d="M18.5 6C20.1 7.6 21 9.7 21 12C21 14.3 20.1 16.4 18.5 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />'
      : '<path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16 9L21 15M21 9L16 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />';
  }
}

function bindSoundToggle() {
  if (!appRoot) {
    return;
  }

  const soundButton = appRoot.querySelector('#sound-toggle-btn');
  if (!soundButton) {
    return;
  }

  soundButton.addEventListener('click', () => {
    const result = toggleSound();
    updateSoundToggleButtonUI(soundButton, result.enabled);

    if (!result.supported) {
      announceViewChange(t('common.soundToggle.unsupported'));
      return;
    }

    if (result.enabled) {
      playSelectTone();
      announceViewChange(t('common.soundToggle.announcedOn'));
    } else {
      announceViewChange(t('common.soundToggle.announcedOff'));
    }
  });
}

function bindShareButtons(container = appRoot) {
  if (!container) {
    return;
  }

  container.querySelectorAll('[data-action="share-platform"]').forEach((shareBtn) => {
    shareBtn.addEventListener('click', async () => {
      const scope = shareBtn.dataset.shareScope === 'summary' ? 'summary' : 'footer';
      const feedbackEl = appRoot ? appRoot.querySelector(`#${scope}-share-feedback`) : null;
      const manualBox = appRoot ? appRoot.querySelector(`#${scope}-share-manual`) : null;
      const manualInput = appRoot ? appRoot.querySelector(`#${scope}-share-input`) : null;

      const safeUrl = buildSafePlatformUrl(window.location.href);
      const shareText = buildSafeShareText({
        url: safeUrl,
        inviteMessage: t('common.share.inviteText'),
      });

      const copyResult = await copySharePayload({ text: shareText });

      if (copyResult.ok) {
        if (manualBox) {
          manualBox.hidden = true;
        }
        if (feedbackEl) {
          feedbackEl.textContent = t('common.share.copiedSuccess');
          feedbackEl.classList.add('is-visible');
          feedbackEl.classList.remove('is-fallback');
        }
      } else {
        if (feedbackEl) {
          feedbackEl.textContent = t('common.share.copyFallback');
          feedbackEl.classList.add('is-visible', 'is-fallback');
        }
        if (manualBox && manualInput) {
          manualInput.value = shareText;
          manualBox.hidden = false;
          focusElementSafely(manualInput);
          if (typeof manualInput.select === 'function') {
            manualInput.select();
          }
        }
      }
    });
  });
}

function bindPrintButtons(container = appRoot) {
  if (!container) {
    return;
  }

  container.querySelectorAll('[data-action="print-report"]').forEach((printBtn) => {
    printBtn.addEventListener('click', () => {
      if (typeof window.print === 'function') {
        window.print();
      }
    });
  });
}

function renderHome({ focusHeading = false, announce = false } = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('home');
  appState.navigation.highlightRefId = null;
  syncDocumentMetadata('home');
  appRoot.innerHTML = HomeView({ soundEnabled: isSoundEnabled() });

  bindPrimaryNavigation();
  bindLanguageSwitcher();
  bindSoundToggle();
  bindShareButtons();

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
    announceViewChange(
      t('common.announcements.viewChanged', { view: t('common.viewNames.home') }),
    );
  }
}

function renderResources({
  focusHeading = false,
  targetRefId = null,
  announce = false,
  scrollToTarget = true,
} = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('resources');
  appState.navigation.highlightRefId = targetRefId || null;
  syncDocumentMetadata('resources');

  appRoot.innerHTML = ResourcesView({
    highlightRefId: targetRefId,
    reflectionProgress: {
      answeredCount: appState.reflection.answeredCount,
      totalItems: appState.reflection.totalItems,
      isComplete: appState.reflection.isComplete,
      zoneId: appState.reflection.zone ? appState.reflection.zone.id : null,
      zoneLabel: appState.reflection.zone ? appState.reflection.zone.label : null,
    },
    soundEnabled: isSoundEnabled(),
  });

  bindPrimaryNavigation();
  bindLanguageSwitcher();
  bindSoundToggle();
  bindShareButtons();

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

  if (targetRefId && scrollToTarget) {
    const targetRefElement = appRoot.querySelector(`#ref-${targetRefId}`);
    if (targetRefElement) {
      targetRefElement.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      });
      focusElementSafely(targetRefElement);
      if (announce) {
        announceViewChange(
          t('common.announcements.viewChangedWithReference', {
            view: t('common.viewNames.resources'),
          }),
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
    announceViewChange(
      t('common.announcements.viewChanged', { view: t('common.viewNames.resources') }),
    );
  }
}

function renderReflection({ focusHeading = false, announce = false } = {}) {
  if (!appRoot) {
    return;
  }

  updateNavigationHistory('reflection');
  appState.navigation.highlightRefId = null;
  syncDocumentMetadata('reflection');

  appRoot.innerHTML = ReflectionView({
    answers: appState.reflection.answers,
    result: appState.reflection.result,
    recommendation: appState.reflection.recommendation,
    previewZoneId: appState.reflection.previewZoneId,
    unansweredErrorIds: appState.reflection.unansweredErrorIds,
    soundEnabled: isSoundEnabled(),
    timerSnapshot: microBreakTimer.getSnapshot(),
    actionPlanState: appState.actionPlan,
  });

  bindPrimaryNavigation();
  bindLanguageSwitcher();
  bindSoundToggle();
  bindShareButtons();

  const form = appRoot.querySelector('#reflection-form');
  const progressText = appRoot.querySelector('#progress-text');
  const progressBar = appRoot.querySelector('#progress-bar');
  const progressBarFill = appRoot.querySelector('#progress-bar-fill');
  const validationFeedback = appRoot.querySelector('#validation-feedback');
  const summarySlot = appRoot.querySelector('#reflection-summary-slot');
  const microBreakSlot = appRoot.querySelector('#micro-break-slot');
  const psychoeducationSlot = appRoot.querySelector('#psychoeducation-slot');
  const actionPlanSlot = appRoot.querySelector('#action-plan-slot');
  const backHomeBtn = appRoot.querySelector('#back-home-btn');
  const reflectionResourcesBtn = appRoot.querySelector('#reflection-resources-btn');

  function updateProgressUI() {
    const status = syncReflectionProgressFromAnswers();
    const labelText = t('reflection.progress.countText', {
      answered: status.answeredCount,
      total: status.totalItems,
    });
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
    appState.reflection.unansweredErrorIds = [];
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
    appState.reflection.unansweredErrorIds = [];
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

    bindPrintButtons(summarySlot);
    bindShareButtons(summarySlot);
  }

  function announceMicroBreak(message) {
    if (!microBreakSlot) {
      return;
    }
    const liveEl = microBreakSlot.querySelector('#micro-break-live');
    if (!liveEl) {
      return;
    }
    liveEl.textContent = '';
    window.setTimeout(() => {
      liveEl.textContent = message;
    }, 20);
  }

  function syncMicroBreakDOM(snapshot) {
    if (!microBreakSlot) {
      return;
    }

    const section = microBreakSlot.querySelector('#micro-break-section');
    if (!section) {
      return;
    }

    const isRunning = snapshot.status === 'running';
    const isPaused = snapshot.status === 'paused';
    const isCompleted = snapshot.status === 'completed';

    section.classList.toggle('is-running', isRunning);
    section.classList.toggle('is-completed', isCompleted);

    const timeEl = section.querySelector('#micro-break-time');
    if (timeEl) {
      timeEl.textContent = snapshot.formattedTime;
    }

    const ringEl = section.querySelector('#micro-break-ring-progress');
    if (ringEl) {
      ringEl.setAttribute('stroke-dashoffset', String(snapshot.dashOffset));
    }

    const statusBadge = section.querySelector('#micro-break-status');
    if (statusBadge) {
      statusBadge.textContent = t(`reflection.microBreak.status.${snapshot.status}`);
      statusBadge.className = `micro-break__status-badge micro-break__status-badge--${snapshot.status}`;
    }

    const progressEl = section.querySelector('#micro-break-progressbar');
    if (progressEl) {
      progressEl.setAttribute('aria-valuenow', String(snapshot.elapsedSeconds));
    }

    const barFillEl = section.querySelector('#micro-break-bar-fill');
    if (barFillEl) {
      const percent = Math.round((snapshot.elapsedSeconds / MICRO_BREAK_DURATION_SECONDS) * 100);
      barFillEl.style.width = `${percent}%`;
    }

    const phases = getTranslations().reflection.microBreak.phases;
    const activePhase = phases[snapshot.phaseIndex] || phases[0];

    const phaseBadge = section.querySelector('#micro-break-phase-badge');
    if (phaseBadge) {
      phaseBadge.textContent = t('reflection.microBreak.phaseBadge', {
        number: snapshot.phaseNumber,
        range: activePhase.range,
      });
    }

    const phaseGuidance = section.querySelector('#micro-break-phase-guidance');
    if (phaseGuidance) {
      phaseGuidance.textContent = activePhase.guidance;
    }

    section.querySelectorAll('.micro-break__phase-item').forEach((item, index) => {
      const isCurrent = index === snapshot.phaseIndex && !isCompleted;
      const isDone = isCompleted || index < snapshot.phaseIndex;
      item.classList.toggle('is-active', isCurrent);
      item.classList.toggle('is-done', isDone);

      const meta = item.querySelector('.micro-break__phase-meta');
      if (!meta) {
        return;
      }
      const existingTag = meta.querySelector('.micro-break__phase-tag');
      if (isCurrent && !existingTag) {
        const tag = document.createElement('span');
        tag.className = 'micro-break__phase-tag';
        tag.textContent = t('reflection.microBreak.activeMarker');
        meta.appendChild(tag);
      } else if (!isCurrent && existingTag) {
        existingTag.remove();
      }
    });

    const completeBanner = section.querySelector('#micro-break-complete-msg');
    if (completeBanner) {
      completeBanner.hidden = !isCompleted;
      completeBanner.classList.toggle('is-visible', isCompleted);
    }

    const startBtn = section.querySelector('#micro-break-start-btn');
    const pauseBtn = section.querySelector('#micro-break-pause-btn');
    if (startBtn) {
      startBtn.disabled = isRunning;
      startBtn.textContent = isPaused
        ? t('reflection.microBreak.resumeButton')
        : isCompleted
          ? t('reflection.microBreak.restartButton')
          : t('reflection.microBreak.startButton');
    }
    if (pauseBtn) {
      pauseBtn.disabled = !isRunning;
    }
  }

  function bindMicroBreakTimer() {
    if (!microBreakSlot) {
      return;
    }

    const section = microBreakSlot.querySelector('#micro-break-section');
    if (!section) {
      microBreakTimer.setHandlers({});
      return;
    }

    microBreakTimer.setHandlers({
      onUpdate: (snapshot) => {
        syncMicroBreakDOM(snapshot);
      },
      onPhaseChange: (snapshot) => {
        const phases = getTranslations().reflection.microBreak.phases;
        const currentPhase = phases[snapshot.phaseIndex] || phases[0];
        announceMicroBreak(
          t('reflection.microBreak.announcements.phaseChanged', {
            number: snapshot.phaseNumber,
            guidance: currentPhase.guidance,
          }),
        );
      },
      onComplete: (snapshot) => {
        syncMicroBreakDOM(snapshot);
        announceMicroBreak(t('reflection.microBreak.announcements.completed'));
        playTimerCompleteTone();
      },
    });

    const startBtn = section.querySelector('#micro-break-start-btn');
    const pauseBtn = section.querySelector('#micro-break-pause-btn');
    const resetBtn = section.querySelector('#micro-break-reset-btn');

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const prevStatus = microBreakTimer.getSnapshot().status;
        microBreakTimer.start();
        announceMicroBreak(
          prevStatus === 'paused'
            ? t('reflection.microBreak.announcements.resumed')
            : t('reflection.microBreak.announcements.started'),
        );
      });
    }

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        const snapshot = microBreakTimer.pause();
        announceMicroBreak(
          t('reflection.microBreak.announcements.paused', { time: snapshot.formattedTime }),
        );
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        microBreakTimer.reset();
        announceMicroBreak(t('reflection.microBreak.announcements.reset'));
      });
    }

    section.querySelectorAll('[data-action="open-reference"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const refId = link.dataset.refId;
        navigateTo('resources', { focusHeading: false, targetRefId: refId || null });
      });
    });
  }

  function renderAndBindActionPlan({ focusStrategyId = null, focusHeading = false } = {}) {
    if (!actionPlanSlot) {
      return;
    }

    const recommendation = appState.reflection.recommendation;
    if (!recommendation || !recommendation.isAvailable) {
      actionPlanSlot.innerHTML = '';
      return;
    }

    actionPlanSlot.innerHTML = `${ActionPlanBuilder({
      recommendation,
      selectedIds: appState.actionPlan.selectedIds,
      feedbackCode: appState.actionPlan.feedbackCode,
    })}${PrintReportAppendix({
      recommendation,
      selectedIds: appState.actionPlan.selectedIds,
    })}`;

    bindActionPlan();

    if (focusStrategyId) {
      const targetBtn = actionPlanSlot.querySelector(
        `[data-action="toggle-plan-strategy"][data-strategy-id="${focusStrategyId}"]`,
      );
      focusElementSafely(targetBtn);
    } else if (focusHeading) {
      focusElementSafely(actionPlanSlot.querySelector('#action-plan-heading'));
    }
  }

  function bindActionPlan() {
    if (!actionPlanSlot) {
      return;
    }

    const recommendation = appState.reflection.recommendation;
    if (!recommendation || !recommendation.isAvailable) {
      return;
    }

    const availableStrategies = getAvailableStrategiesFromRecommendation(recommendation);

    actionPlanSlot.querySelectorAll('[data-action="toggle-plan-strategy"]').forEach((button) => {
      button.addEventListener('click', () => {
        const strategyId = button.dataset.strategyId;
        if (!strategyId) {
          return;
        }
        const outcome = toggleStrategyInActionPlan(
          appState.actionPlan.selectedIds,
          strategyId,
          availableStrategies,
        );
        appState.actionPlan = {
          selectedIds: outcome.selectedIds,
          feedbackCode: outcome.status,
        };
        if (outcome.changed) {
          playSelectTone();
        }
        renderAndBindActionPlan({ focusStrategyId: strategyId });
      });
    });

    actionPlanSlot.querySelectorAll('[data-action="remove-plan-strategy"]').forEach((button) => {
      button.addEventListener('click', () => {
        const strategyId = button.dataset.strategyId;
        if (!strategyId) {
          return;
        }
        const outcome = removeStrategyFromActionPlan(appState.actionPlan.selectedIds, strategyId);
        appState.actionPlan = {
          selectedIds: outcome.selectedIds,
          feedbackCode: outcome.status,
        };
        if (outcome.changed) {
          playSelectTone();
        }
        renderAndBindActionPlan({ focusStrategyId: strategyId });
      });
    });

    const clearBtn = actionPlanSlot.querySelector('#clear-plan-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        appState.actionPlan = {
          selectedIds: [],
          feedbackCode: 'CLEARED',
        };
        playSelectTone();
        renderAndBindActionPlan({ focusHeading: true });
      });
    }

    bindPrintButtons(actionPlanSlot);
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
    const primaryZoneLabel = t(`reflection.zones.${primaryZone.id}.label`);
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
        metaEl.textContent = t(
          isSelected
            ? 'psychoeducation.otherZones.metaOpen'
            : 'psychoeducation.otherZones.metaClosed',
          { range: zoneCard.scoreRange },
        );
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
        ? t('psychoeducation.otherZones.statusOpened', {
            previewZone: t(`reflection.zones.${previewCard.zoneId}.label`),
            primaryZone: primaryZoneLabel,
          })
        : t('psychoeducation.otherZones.statusClosed', {
            primaryZone: primaryZoneLabel,
          });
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
    appState.actionPlan = resetActionPlanState();
    microBreakTimer.setHandlers({});
    microBreakTimer.reset();

    if (summarySlot) {
      summarySlot.innerHTML = '';
    }
    if (microBreakSlot) {
      microBreakSlot.innerHTML = '';
    }
    if (psychoeducationSlot) {
      psychoeducationSlot.innerHTML = '';
    }
    if (actionPlanSlot) {
      actionPlanSlot.innerHTML = '';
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
      appState.reflection.unansweredErrorIds = appState.reflection.unansweredErrorIds.filter(
        (id) => id !== itemId,
      );

      const card = target.closest('.question-card');
      if (card) {
        card.querySelectorAll('.option-choice').forEach((choiceLabel) => {
          const radio = choiceLabel.querySelector('input[type="radio"]');
          choiceLabel.classList.toggle('is-selected', Boolean(radio && radio.checked));
        });
      }

      setItemErrorState(itemId, false);
      playSelectTone();

      // Bersihkan ringkasan dan rekomendasi lama bila pengguna mengubah jawaban agar tidak usang
      if (appState.reflection.result !== null || appState.reflection.recommendation !== null) {
        clearResultsUI();
      }

      const status = updateProgressUI();

      if (validationFeedback && validationFeedback.classList.contains('is-visible')) {
        const remainingIds = [...status.missingItemIds, ...status.invalidItemIds];
        appState.reflection.unansweredErrorIds = remainingIds;
        if (remainingIds.length === 0) {
          clearValidationNotice();
        } else {
          validationFeedback.textContent = formatValidationMissingMessage(remainingIds.length);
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
        appState.reflection.unansweredErrorIds = incompleteIds;
        incompleteIds.forEach((itemId) => setItemErrorState(itemId, true));

        showValidationNotice(formatValidationMissingMessage(incompleteIds.length));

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
      appState.actionPlan = resetActionPlanState();
      microBreakTimer.reset();

      if (summarySlot) {
        summarySlot.innerHTML = ScoreSummaryCard(result);
        bindSummaryActions();
      }

      if (microBreakSlot) {
        microBreakSlot.innerHTML = MicroBreakTimer(microBreakTimer.getSnapshot());
        bindMicroBreakTimer();
      }

      if (psychoeducationSlot) {
        psychoeducationSlot.innerHTML = PsychoeducationSection({
          recommendation,
          previewZoneId: null,
        });
        bindPsychoeducationActions();
      }

      if (actionPlanSlot) {
        renderAndBindActionPlan();
      }

      playResultChord();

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
  bindMicroBreakTimer();
  bindPsychoeducationActions();
  bindActionPlan();

  if (focusHeading) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusElementSafely(appRoot.querySelector('#reflection-title'));
  }

  if (announce) {
    announceViewChange(
      t('common.announcements.viewChanged', { view: t('common.viewNames.reflection') }),
    );
  }
}

/**
 * Menangani pergantian bahasa ID | EN tanpa mengubah state refleksi, skor,
 * zona, rekomendasi, maupun status panel pratinjau zona lain.
 */
subscribeLanguageChange((nextLang) => {
  const savedScrollX = window.scrollX;
  const savedScrollY = window.scrollY;
  const currentView = appState.navigation.currentView;

  if (currentView === 'reflection') {
    renderReflection({ focusHeading: false, announce: false });
  } else if (currentView === 'resources') {
    renderResources({
      focusHeading: false,
      targetRefId: appState.navigation.highlightRefId,
      announce: false,
      scrollToTarget: false,
    });
  } else {
    renderHome({ focusHeading: false, announce: false });
  }

  window.scrollTo({ left: savedScrollX, top: savedScrollY, behavior: 'auto' });
  focusElementSafely(appRoot ? appRoot.querySelector(`#lang-btn-${nextLang}`) : null);
  announceViewChange(t('common.announcements.languageChanged'));
});

ensureViewAnnouncer();
renderHome();
