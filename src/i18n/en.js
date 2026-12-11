/**
 * English translation dictionary (paired strictly with src/i18n/id.js).
 *
 * Conventions:
 * - All keys, nesting depth, and array lengths mirror src/i18n/id.js.
 * - Uses accurate academic psychology terminology while preserving educational,
 *   non-diagnostic framing.
 * - Canonical data (IDs, scores, APA 7 citations, DOIs, official service names, URLs)
 *   remains sourced from src/data/reflectionItems.js, src/data/psychoeducationCards.js,
 *   and src/data/references.js.
 * - Runs solely in session memory with no persistent browser storage.
 */

export const en = {
  meta: {
    languageName: 'English',
    shortCode: 'EN',
    documentTitle: {
      home: 'Interactive Self-Assessment & Psychoeducation Platform',
      reflection: 'Self-Reflection — Interactive Self-Assessment & Psychoeducation Platform',
      resources:
        'Scientific References & Support Services — Interactive Self-Assessment & Psychoeducation Platform',
    },
    description:
      'An educational self-reflection and psychoeducation resource on academic stress and academic burnout for university students.',
  },

  common: {
    skipToMain: 'Skip to main content',
    brandName: 'Student Psychoeducation Platform',
    brandSub: 'Academic Stress & Burnout',
    primaryNavLabel: 'Primary navigation',
    pageNavLabel: 'Page navigation',
    returnNavLabel: 'Return navigation',
    nav: {
      home: 'Home',
      reflection: 'Self-Reflection',
      resources: 'References & Support',
    },
    viewNames: {
      home: 'Home',
      reflection: 'Self-Reflection',
      resources: 'Scientific References and Support Services',
    },
    languageSwitcher: {
      groupLabel: 'Interface language selection',
      idLabel: 'ID — Switch to Indonesian',
      enLabel: 'EN — Switch to English',
    },
    announcements: {
      viewChanged: 'Showing the {view} page.',
      viewChangedWithReference: 'Showing the {view} page at the selected reference entry.',
      languageChanged: 'Display language changed to English.',
    },
    actions: {
      backToHome: 'Back to Home',
      backToReflection: 'Back to Self-Reflection',
      openResources: 'Open References & Support',
      resourcesShort: 'References & Support',
    },
    externalLinkSrOnly: '(opens external site in a new tab)',
    footerText:
      'Interactive Self-Assessment & Psychoeducation Platform · Initial Focus: Academic Stress and Burnout in University Students',
    creator: {
      attribution: 'Developed by Yakob Yenbiser Marindal',
      copyrightLicense: '© 2026 · MIT License',
      githubLabel: 'GitHub',
    },
    soundToggle: {
      labelOn: 'Sound: On',
      labelOff: 'Sound: Off',
      ariaOn: 'Soft sound effects are on. Press to mute.',
      ariaOff: 'Soft sound effects are off. Press to enable.',
      announcedOn: 'Soft sound effects enabled.',
      announcedOff: 'Soft sound effects muted.',
      unsupported: 'This browser does not support the Web Audio API, so sound effects remain off.',
    },
    privacy: {
      badgeTitle: '100% Processed on Your Device — No Tracking',
      badgeScopeNote:
        'Reflection answers, scores, and your 72-hour plan are processed in browser session memory with no analytics code, trackers, app cookies, or server submission. Note: standard hosting-level access logs are outside application code.',
      shortScope: 'Processed in browser session memory with no app trackers.',
    },
    share: {
      toggleLabel: 'Share',
      panelTitle: 'Share this platform',
      privacyNote: 'Your assessment answers and private reflection notes are not included.',
      previewLabel: 'Invitation message preview',
      copyButton: 'Copy Invite & Link',
      nativeShareButton: 'Share via Device',
      closeButton: 'Close',
      copiedSuccess: 'Copied! Ready to paste into WhatsApp or another messaging app.',
      copyUnsupported:
        'Automatic copying is unavailable. Copy the message from the preview.',
      copyFailed:
        'Automatic copying failed. Copy the message directly from the preview.',
      nativeShareSuccess: 'Invitation is ready to share via your chosen app.',
      nativeShareFailed:
        'Device sharing could not be completed. Copy the message from the preview.',
    },
    print: {
      buttonLabel: 'Print / Save PDF',
      buttonAria:
        'Open the browser print dialog to print or save the reflection report as PDF',
      dialogHint:
        'Opens your browser print dialog (you can choose Save as PDF if available).',
      reportTitle: 'Self-Reflection Summary & 72-Hour Recovery Action Plan',
      reportSubtitle:
        'Interactive Self-Assessment & Psychoeducation Platform · Non-Diagnostic Educational Document',
      disclaimerHeading: 'Non-Diagnostic Disclaimer',
      disclaimerBody:
        'This document is a personal self-reflection summary and educational action plan—not a clinical evaluation, not a standardized psychometric scale, not a psychological diagnosis, and not a substitute for consultation with a qualified mental health professional.',
      bibliographyHeading: 'Relevant References (APA 7)',
      bibliographyNote:
        'The list below includes the canonical APA 7 references relevant to the reflection zone and strategies in this document.',
    },
  },

  home: {
    eyebrow: 'Self-Reflection & Psychoeducation',
    title: 'Interactive Self-Assessment & Psychoeducation Platform',
    lead: 'This platform is developed as a self-reflection and psychoeducation resource for university students to recognize experiences of academic stress and academic burnout in a structured, calm, and accessible way.',
    scope: {
      topicTitle: 'Topic Focus',
      topicText:
        'Introduces the scope of academic stress and academic burnout that university students may experience while managing coursework demands.',
      purposeTitle: 'Intended Purpose',
      purposeText:
        'Serves as an educational space for initial self-reflection to help students understand their learning experiences before considering further steps.',
    },
    disclaimer: {
      badge: 'Important Notice',
      title: 'Ethical Disclaimer',
      intro: 'Before using this platform, please understand the following limitations:',
      items: [
        'This platform is intended solely for educational purposes and self-reflection.',
        'This platform is not a psychological diagnostic tool and is not used to determine a clinical condition.',
        'The information provided does not replace evaluation, clinical assessment, or consultation with a qualified professional.',
        'Users must not interpret the information or reflection results on this platform as a clinical diagnosis.',
      ],
    },
    action: {
      title: 'Begin Your Self-Reflection',
      description:
        'After reading the introduction and Ethical Disclaimer above, select the button below to open the self-reflection module.',
      startButton: 'Start Self-Reflection',
      resourcesButton: 'Scientific References & Support Services',
    },
  },

  reflection: {
    eyebrow: 'Educational Reflection · Non-Diagnostic',
    title: 'Self-Reflection',
    lead: 'Take a moment to reflect on your experiences with academic demands over the past two weeks.',
    noticePrefix: 'Non-Diagnostic Notice:',
    noticeText:
      'This module is an educational self-reflection tool—not a psychological diagnostic instrument, not a standardized psychometric scale, and not a substitute for evaluation by a qualified professional.',
    timeframeInstruction:
      'Over the past two weeks, how often have you experienced the following?',
    methodologyNote:
      'Score ranges and zone labels are educational reflection categories defined for this application—not clinical cut-offs, not population norms, not psychometric validity or reliability findings, and not a basis for psychological diagnosis.',
    progress: {
      sectionLabel: 'Reflection completion progress',
      title: 'Completion Progress',
      barLabel: 'Self-reflection completion progress',
      countText: '{answered} of {total} items answered',
    },
    dimensionTag: 'Dimension {index}',
    dimensionItemCount: '{count} statements',
    itemError: 'Please select an answer for this statement.',
    submitButton: 'View Score Summary',
    validation: {
      missingSingle:
        'There is still {count} unanswered statement. Please complete it first to view your reflection summary.',
      missingPlural:
        'There are still {count} unanswered statements. Please complete them first to view your reflection summary.',
    },
    answerOptions: {
      0: 'Never',
      1: 'Occasionally',
      2: 'Fairly Often',
      3: 'Nearly Every Day',
    },
    dimensions: {
      academic: {
        label: 'Academic Workload',
      },
      energy: {
        label: 'Energy & Emotional Exhaustion',
      },
      focus: {
        label: 'Learning Focus & Motivation',
      },
    },
    items: {
      'academic-1':
        'I feel that the volume of assignments and coursework demands is difficult to manage.',
      'academic-2': 'I feel pressured by academic deadlines or schedules.',
      'academic-3':
        'I find it difficult to balance academic activities with my personal needs.',
      'energy-1': 'I feel drained of energy after engaging in academic activities.',
      'energy-2': 'Academic matters leave me feeling emotionally exhausted.',
      'energy-3':
        'After finishing academic activities, I need longer than usual to recover my energy.',
      'focus-1':
        'I find it difficult to maintain concentration while studying or working on assignments.',
      'focus-2': 'My drive to start or complete academic tasks has decreased.',
      'focus-3': 'I put off academic tasks because I feel overwhelmed.',
    },
    zones: {
      controlled: {
        label: 'Manageable Load',
        description:
          'Your responses over the past two weeks reflect a relatively low frequency of academic strain within this reflection framework. This label is descriptive and educational, and does not indicate being stress-free or constitute a diagnosis.',
      },
      attention: {
        label: 'Needs Attention & Pause',
        description:
          'Your responses over the past two weeks reflect noticeable experiences of academic pressure, exhaustion, or difficulty focusing. This label is an educational reflection prompt to review your study pace and rest routines, not a clinical diagnosis.',
      },
      'high-load': {
        label: 'High Academic Load',
        description:
          'Your responses over the past two weeks reflect a high frequency of academic workload strain, energy/emotional exhaustion, or reduced focus within this reflection framework. This label is educational and non-diagnostic; if the strain feels heavy or prolonged, consider consulting a qualified professional.',
      },
    },
    summary: {
      eyebrow: 'Educational Summary · Non-Diagnostic',
      heading: 'Reflection Score Summary',
      totalScoreLabel: 'Total Score',
      ofMax: 'of {max}',
      zoneLabel: 'Reflection Zone',
      zoneRange: 'Score range {range}',
      dimensionsHeading: 'Dimension Sub-scores',
      dimensionsHint: 'Each dimension ranges from 0–9 (non-clinical descriptive sum).',
      dimensionValue: '{score} of {max}',
      resetButton: 'Reset Reflection',
    },
    chart: {
      heading: 'Three-Dimension Reflection Profile',
      subtitle:
        'Visual comparison of sub-scores across three dimensions on a descriptive 0–9 scale (non-clinical).',
      ariaSummary:
        'Horizontal bar chart of the three-dimension reflection profile: {academicLabel} {academicScore} of {max}, {energyLabel} {energyScore} of {max}, {focusLabel} {focusScore} of {max}.',
      scaleLabel: 'Sub-score scale per dimension (0 to 9)',
      scoreShort: '{score} / {max}',
    },
    microBreak: {
      eyebrow: 'Brief Practice · Non-Clinical Educational',
      heading: '90-Second Micro-Break',
      lead: 'Take 90 seconds to pause briefly before reviewing psychoeducational material or continuing academic tasks.',
      timeAria: 'Micro-break remaining time',
      progressLabel: '90-second micro-break progress',
      controlsLabel: '90-second micro-break timer controls',
      startButton: 'Start',
      resumeButton: 'Resume',
      restartButton: 'Start Again',
      pauseButton: 'Pause',
      resetButton: 'Reset',
      status: {
        idle: 'Ready to begin',
        running: 'In progress',
        paused: 'Paused',
        completed: 'Completed',
      },
      phaseBadge: 'Phase {number} of 3 · Seconds {range}',
      activeMarker: 'Active',
      phases: [
        {
          range: '00–30',
          title: 'Notice Your Surroundings',
          guidance: 'Pause briefly and bring your attention to your immediate surroundings.',
        },
        {
          range: '30–60',
          title: 'Ease Tension Comfortably',
          guidance:
            'Release tension from academic activity comfortably without forcing any specific movement or breathing pattern.',
        },
        {
          range: '60–90',
          title: 'Choose One Small Step',
          guidance: 'Choose one small, realistic next step to continue with.',
        },
      ],
      completionMessage:
        'Your 90-second micro-break is complete. You can ease back into your activities gradually at a comfortable pace.',
      announcements: {
        started: '90-second micro-break started. Phase 1 of 3.',
        resumed: 'Micro-break resumed.',
        paused: 'Micro-break paused at {time}.',
        reset: 'Micro-break reset to 01:30.',
        phaseChanged: 'Entering phase {number} of 3: {guidance}',
        completed: '90-second micro-break complete.',
      },
      referenceNoteBefore:
        'This activity is an educational reflection and pause practice, not clinical therapy or medical treatment. The general rationale for brief micro-breaks and student stress-management approaches draws on broader literature ',
      referenceNoteAfter:
        '; this 90-second guide is an educational app adaptation rather than a specific protocol directly tested by those two studies.',
    },
    actionPlan: {
      eyebrow: 'Self-Directed Action Plan · 72 Hours',
      heading: '72-Hour Recovery Action Plan Builder',
      lead: 'Select 1 to 3 coping strategies from the psychoeducation cards shown in your reflection results to build a personal plan for the next 72 hours.',
      counterText: '{count}/{max} strategies selected',
      rangeHint:
        'Minimum {min}, maximum {max} strategies. Selections are kept only in current session memory.',
      pickerGroupLabel: 'Select 1 to 3 strategies for your 72-hour plan',
      sourceZoneTag: 'Your Zone Strategy',
      sourceDimensionTag: 'Dimension · {dimension}',
      selectAction: 'Select',
      selectedAction: 'Selected',
      removeButton: 'Remove',
      removeButtonAria: 'Remove strategy {title} from your 72-hour plan',
      clearButton: 'Clear Selections',
      feedback: {
        added: 'Strategy added ({count}/{max} strategies selected).',
        removed: 'Strategy removed ({count}/{max} strategies selected).',
        limitReached:
          'Maximum limit of 3 strategies reached. Remove one selection first to choose another strategy.',
        invalidStrategy: 'This strategy is not available in your current reflection results.',
        cleared: 'All 72-hour action plan selections cleared.',
      },
      card: {
        title: '72-Hour Recovery Action Plan Card',
        timeframeBadge: 'Timeframe: Next 72 Hours',
        disclaimer:
          'This card is a self-directed educational action plan—not a medical therapy plan, and it does not guarantee recovery from any psychological condition.',
        emptyTitle: 'No strategies selected yet',
        emptyText:
          'Select at least 1 and at most 3 strategies from the list above to display them on your 72-Hour Recovery Action Plan Card.',
        emptyPrintNote: 'No strategies had been selected when this document was printed.',
        guideHeading: 'Quick Guide for Using This Plan',
        guideItems: [
          'Start with one smallest feasible step within the first 24 hours based on your current energy.',
          'Adjust steps flexibly if your academic schedule shifts, without self-blame.',
          'If strain feels heavy or prolonged, consider contacting campus counseling or official support services.',
        ],
      },
    },
  },

  psychoeducation: {
    eyebrow: 'Educational Material · Non-Clinical',
    heading: 'Psychoeducation & Coping Strategies',
    nonClinicalNote:
      'The material below is general educational information to support self-reflection and everyday self-management. It is not a psychological diagnosis, not clinical therapy, and not a substitute for consultation with a qualified professional.',
    inlineCitationAria: 'View reference {citation} in the Reference List',
    primaryZoneBadge: 'Your Zone',
    scoreRange: 'Score range {range}',
    primaryStrategiesLabel: 'Practical Coping Strategies to Try',
    previewStrategiesLabel: 'Practical Strategies (3 Options)',
    practicalStepsLabel: 'Steps you can try:',
    unavailable: {
      eyebrow: 'Psychoeducation & Coping Strategies',
      heading: 'Psychoeducation Recommendations Unavailable',
      defaultMessage:
        'Psychoeducation recommendations are not yet available for this reflection result.',
      reasons: {
        INVALID_INPUT:
          'The reflection result format is invalid, so psychoeducation recommendations cannot be displayed.',
        INCOMPLETE_SCORING:
          'Psychoeducation recommendations can only be displayed once all reflection statements have complete and valid answers.',
        INVALID_SCORING_STATE:
          'The answer completion state is invalid, so recommendations cannot be displayed.',
        INVALID_TOTAL_SCORE:
          'The total score is outside the 0–27 range or not a valid integer, so recommendations are unavailable.',
        INVALID_DIMENSION_SCORES:
          'Dimension sub-score data is not in a valid format, so recommendations cannot be displayed.',
        INCOMPLETE_DIMENSIONS:
          'Sub-score data for all three reflection dimensions is incomplete, so recommendations cannot be displayed.',
        INVALID_DIMENSION_SCORE_RANGE:
          'A dimension sub-score is outside the 0–9 range or invalid, so recommendations are unavailable.',
        SCORE_SUM_MISMATCH:
          'The total score does not match the sum of the three dimension sub-scores, so recommendations cannot be displayed.',
        INVALID_ZONE:
          'Reflection zone information is invalid, so recommendations cannot be displayed.',
        UNKNOWN_ZONE:
          'The reflection zone is unrecognized, so a psychoeducation card cannot be determined.',
        ZONE_SCORE_MISMATCH:
          'The reflection zone does not match the total score, so recommendations cannot be displayed.',
        MISSING_ZONE_CARD:
          'Psychoeducation card content for this reflection zone is not yet available.',
        MISSING_DIMENSION_PACKAGE:
          'The strategy package for one of the reflection dimensions could not be found in the data source.',
      },
    },
    dimensionsSection: {
      heading: 'Strategies by Reflection Dimension',
      allZeroBadge: 'All Sub-scores Are 0',
      allZeroMessage:
        'No dimension has a higher score in this reflection. You can still read the general strategies on your primary zone card if you find them helpful.',
      fallbackBadge: 'Highest Sub-score Dimension',
      singleBadge: 'Highest Sub-score · {dimension} ({score} of {max})',
      twoWayTieBadge: 'Tied Score · 2 Highest Dimensions ({score} of {max})',
      threeWayTieBadge: 'Tied Score · All 3 Dimensions Equal ({score} of {max})',
      singleMessage:
        'The {dimension} dimension received the highest sub-score ({score} of {max}) in this reflection. You may review the strategy package below as initial self-management ideas.',
      twoWayTieMessage:
        'Two dimensions tied for the highest sub-score ({score} of {max}): {first} and {second}. Both strategy packages are displayed equally in reflection order.',
      threeWayTieMessage:
        'All three dimensions received the same highest sub-score ({score} of {max}). No single dimension is prioritized arbitrarily; all strategy packages are displayed equally in reflection order.',
      subScoreTag: 'Sub-score {score} of {max}',
    },
    otherZones: {
      badge: 'Additional Reading',
      heading: 'Reading Material for Other Zones',
      introBefore:
        'You can read summaries of the other two reflection zones as additional educational material. Opening a card below does not change your score or original zone (',
      introAfter: ').',
      controlsLabel: 'Select reading material for another zone',
      metaOpen: 'Score {range} · Currently Open',
      metaClosed: 'Score {range} · Open Reading Material',
      statusOpened:
        'Showing reading material for another zone: {previewZone}. Your reflection result remains {primaryZone}.',
      statusClosed:
        'Other zone reading material closed. Returning to your zone card: {primaryZone}.',
      previewBadge: 'Other Zone Reading Material',
      notYourResultBadge: 'Not Your Reflection Result',
      previewNoteBefore: 'Your reflection result remains in the ',
      previewNoteMiddle:
        ' zone (score range {range}). The card below is displayed solely as additional educational reading material.',
      closeButton: 'Return to Your Zone Card',
    },
    resourcesCallout: {
      eyebrow: 'Scientific References & Support',
      heading: 'Explore APA 7 References & Support Services',
      text: 'You can read the complete list of six scientific references supporting the educational content above, review Methodological Transparency, or view Indonesian support services and global directories. Your reflection answers and results remain preserved during this session.',
      button: 'Open References & Support',
    },
    zoneCards: {
      controlled: {
        title: 'Maintaining Study Rhythm and Recovery Space',
        introduction:
          'Your reflection score falls within the 0–9 range (Manageable Load). This provides a constructive space to maintain helpful study habits while protecting your daily balance.',
        description:
          'Even though the frequency of academic stress you experienced over the past two weeks is relatively low in this reflection, academic workload can shift with assignment and exam schedules. Keeping a sustainable pace and noticing early signs of fatigue helps you stay prepared for busier periods. Adapt each idea below to fit your own circumstances and needs.',
        closingNote:
          'You do not need to apply every strategy at once. Choose one small habit that best fits your current academic rhythm.',
        strategies: {
          'controlled-strategy-1': {
            title: 'Maintain Effective Academic Management Habits',
            explanation:
              'Study routines that already feel comfortable serve as a valuable foundation during busier academic weeks.',
            practicalSteps: [
              'Note one or two habits that have consistently helped you complete coursework calmly.',
              'Set aside a brief moment at the start of each week to review assignments, class schedules, and upcoming deadlines.',
              'Keep daily targets realistic so your study rhythm remains steady without overextending yourself.',
            ],
          },
          'controlled-strategy-2': {
            title: 'Protect Balance Between Coursework and Energy Recovery',
            explanation:
              'Rest is not merely a reward after finishing work, but a regular necessity to sustain physical and mental energy.',
            practicalSteps: [
              'Set an evening stopping time for studying so you have adequate room for rest and sleep.',
              'Schedule simple non-academic activities you enjoy, such as taking a relaxed walk, talking with friends, or spending time on a hobby.',
              'Include brief breaks between study sessions even when you feel able to keep pushing through.',
            ],
          },
          'controlled-strategy-3': {
            title: 'Recognize Early Signs When Academic Load Builds Up',
            explanation:
              'Noticing subtle shifts early makes it easier to adjust your pace before demands begin to pile up.',
            practicalSteps: [
              'Spend five minutes at the end of the week checking in on your energy levels, sleep quality, and comfort while studying.',
              'Watch for early signals such as increasing procrastination, tiring more quickly, or struggling to concentrate.',
              'When your schedule gets denser, try reprioritizing earlier before deadlines cluster together.',
            ],
          },
        },
      },
      attention: {
        title: 'Reorganizing Priorities and Creating Breathing Room',
        introduction:
          'Your reflection score falls within the 10–18 range (Needs Attention & Pause). Your responses reflect noticeable academic pressure, exhaustion, or concentration hurdles over the past two weeks.',
        description:
          'This range can serve as a gentle reminder to pause and review the workload you are currently carrying. Feeling strained when coursework demands accumulate is understandable and does not signify personal failure. You may try the simple steps below gradually according to your current capacity.',
        closingNote:
          'Start with the step that feels most feasible today. It is completely fine if one approach does not immediately fit—you can adjust it to suit your needs.',
        strategies: {
          'attention-strategy-1': {
            title: 'Identify Pressure Sources and Reset Priorities',
            explanation:
              'Putting your demands in writing often reduces mental overload and clarifies what truly needs attention first.',
            practicalSteps: [
              'Write down all assignments, exams, and commitments for the week in one simple list.',
              'Select at most two or three items with the nearest deadlines or highest impact as your main focus.',
              'Consider postponing or scaling back optional activities that are not urgent this week.',
            ],
          },
          'attention-strategy-2': {
            title: 'Break Large Assignments into Small Steps',
            explanation:
              'Demanding tasks often feel more approachable once divided into manageable parts that can be completed in shorter blocks.',
            practicalSteps: [
              'Split one major assignment into 3–4 small sub-tasks, such as reading the prompt, drafting an outline, and writing the opening section.',
              'Begin with a step you can realistically do in 15–20 minutes without expecting perfection right away.',
              'Check off each small step as you complete it so your progress stays visible.',
            ],
          },
          'attention-strategy-3': {
            title: 'Make Room for Recovery and Seek Reasonable Support',
            explanation:
              'Forcing continuous study when energy is depleted can make learning feel increasingly heavy.',
            practicalSteps: [
              'Take a 10–15 minute break after a study block to step away from screens, hydrate, or stretch.',
              'Protect daily fundamentals like sleep and regular meals so your body can restore energy.',
              'If course materials or assignment instructions feel unclear, consider asking classmates, teaching assistants, or lecturers for clarification.',
            ],
          },
        },
      },
      'high-load': {
        title: 'Easing Load Gradually and Opening Space for Support',
        introduction:
          'Your reflection score falls within the 19–27 range (High Academic Load). Your responses suggest that coursework demands, energy or emotional exhaustion, or focus barriers have felt particularly heavy over the past two weeks.',
        description:
          'A score in this zone is educational and not a psychological diagnosis; rather, it signals that what you are navigating right now deserves gentler care and attention. When your load feels full, the goal is not to finish everything at once, but to filter for the most urgent obligations, protect space for recovery, and consider support from people around you.',
        closingNote:
          'You do not have to implement every step at once. Take one small step that feels safest and most doable today, and do not hesitate to consider professional support if needed.',
        strategies: {
          'high-load-strategy-1': {
            title: 'Filter Urgent Obligations and Reduce Bottlenecks',
            explanation:
              'Setting realistic priorities helps direct limited energy toward what matters most right now.',
            practicalSteps: [
              'Identify one or two academic obligations that are genuinely urgent within the next 48–72 hours.',
              'Give yourself permission to temporarily lower perfectionistic standards and aim for "sufficiently complete."',
              'If your workload exceeds your current capacity, consider speaking with an academic advisor or lecturer about reasonable schedule adjustments.',
            ],
          },
          'high-load-strategy-2': {
            title: 'Allow Space for Energy and Emotional Recovery Without Self-Blame',
            explanation:
              'Ongoing exhaustion signals that your body and mind need rest, not added self-criticism.',
            practicalSteps: [
              'Prioritize basic needs—sleep, regular meals, and hydration—before pushing into long study sessions.',
              'Reserve a brief daily rest block free from coursework and academic group notifications.',
              'Temporarily scale back non-essential commitments outside core responsibilities to protect your recovery space.',
            ],
          },
          'high-load-strategy-3': {
            title: 'Consider Support from Trusted People or Qualified Professionals',
            explanation:
              'You do not have to carry academic strain alone; talking things through with someone else can help clarify your options.',
            practicalSteps: [
              'Share what you are experiencing with someone you trust, such as a close friend, family member, or relative.',
              'For specific coursework challenges, consider studying alongside peers or asking classmates and academic advisors for guidance.',
              'If the strain feels difficult to manage alone or persists over time, consider consulting campus counseling services, a primary healthcare clinic (Puskesmas), or a mental health professional.',
            ],
          },
        },
      },
    },
    dimensionPackages: {
      academic: {
        title: 'Practical Strategies: Managing Academic Workload',
        introduction:
          'You can try these strategies when assignments, class schedules, and deadlines feel crowded or hard to balance with personal needs.',
        strategies: {
          'academic-strategy-1': {
            title: 'Prioritize by Deadline and Impact',
            explanation:
              'Distinguishing urgent obligations from tasks that can wait helps you allocate time more intentionally.',
            practicalSteps: [
              'Gather all assignment deadlines and exam dates for the week in one easily visible place.',
              'Sort tasks into three buckets: needed today, needed this week, and able to wait.',
              'Work on one primary priority first before moving on to the next item on your list.',
            ],
          },
          'academic-strategy-2': {
            title: 'Divide Large Projects into Measurable Parts',
            explanation:
              'Breaking papers or projects into concrete sub-tasks makes it easier to get started and track progress without feeling overwhelmed.',
            practicalSteps: [
              'List simple stages for each major assignment, such as gathering sources, outlining key points, drafting, and reviewing.',
              'Set a personal buffer deadline 1–2 days early for initial stages in case unexpected obstacles arise.',
              'Focus on completing one small stage at a time rather than the entire assignment all at once.',
            ],
          },
          'academic-strategy-3': {
            title: 'Build a Realistic Schedule That Includes Rest',
            explanation:
              'Overly packed schedules are hard to sustain; leaving buffer time makes study plans much easier to follow.',
            practicalSteps: [
              'Estimate task durations realistically and add 20–30 minutes of buffer time for unexpected delays.',
              'Include meals, sleep, and rest breaks as official blocks in your schedule rather than leftovers.',
              'Review your schedule at the end of the day and move remaining tasks calmly without blaming yourself.',
            ],
          },
        },
      },
      energy: {
        title: 'Practical Strategies: Restoring Energy and Emotional Balance',
        introduction:
          'These strategies may help when academic activities leave your physical or emotional energy quickly depleted and slow to recover.',
        strategies: {
          'energy-strategy-1': {
            title: 'Build Transition Breaks After Academic Activities',
            explanation:
              'Creating a brief buffer between one academic task and the next helps your body and mind release built-up tension.',
            practicalSteps: [
              'After finishing a class or study block, take 10–15 minutes before jumping directly into a new task.',
              'Do light stretching, drink water, or step outside briefly for a change of scenery.',
              'Silence or pause academic chat notifications during breaks so your rest feels more complete.',
            ],
          },
          'energy-strategy-2': {
            title: 'Choose Simple Recovery Activities Matched to Your Needs',
            explanation:
              'Everyone restores energy differently; brief calming activities can be tailored to the kind of fatigue you feel.',
            practicalSteps: [
              'Notice which form of fatigue stands out most right now—whether you need physical rest, quiet away from crowds, or a break from screens.',
              'Spend 15–30 minutes on a simple restorative activity such as a short nap, calm music, or a relaxed walk.',
              'Prioritize core recovery foundations like consistent sleep and regular meals to support daily energy.',
            ],
          },
          'energy-strategy-3': {
            title: 'Acknowledge Your Limits Without Self-Criticism',
            explanation:
              'Recognizing that daily energy has finite limits helps you make wiser, more self-compassionate choices.',
            practicalSteps: [
              'Use more neutral self-talk when fatigued—for example, "I need rest right now" rather than judging yourself as incapable.',
              'Adjust study goals on low-energy days by choosing lighter, more manageable tasks.',
              'Consider declining or postponing non-mandatory commitments when your schedule and emotional bandwidth are stretched.',
            ],
          },
        },
      },
      focus: {
        title: 'Practical Strategies: Supporting Learning Focus and Motivation',
        introduction:
          'You can try these strategies when concentration breaks easily, drive to begin tasks drops, or feeling overwhelmed leads to recurring procrastination.',
        strategies: {
          'focus-strategy-1': {
            title: 'Start with the Smallest Step and a Realistic Target',
            explanation:
              'Starting is often the hardest barrier when overwhelmed; a very small first action lowers the threshold to begin.',
            practicalSteps: [
              'Pick a 5–10 minute starter action, such as opening the file, typing the title, or reading a single page.',
              'Set a concrete, reachable target for one session instead of an overly broad goal.',
              'If you want to pause after 10 minutes, acknowledge that you successfully cleared the hurdle of getting started.',
            ],
          },
          'focus-strategy-2': {
            title: 'Reduce Distractions and Use Spaced Study Blocks',
            explanation:
              'A calmer study environment paired with clear time intervals helps sustain attention without rapid mental fatigue.',
            practicalSteps: [
              'Place your phone out of reach temporarily or turn on silent mode during a short study block.',
              'Close browser tabs or applications unrelated to the material you are currently working on.',
              'Try brief cycles such as 20–25 minutes of focus followed by a 5-minute break, adjusting durations to what feels comfortable.',
            ],
          },
          'focus-strategy-3': {
            title: 'Reconnect with Reasonable Short-Term Study Goals',
            explanation:
              'When motivation dips, linking a task to a practical near-term benefit can help rebuild direction.',
            practicalSteps: [
              'Remind yourself of the immediate benefit of finishing this task, such as lightening your weekend load or grasping foundational concepts.',
              'Replace waiting to feel motivated with taking one small action first.',
              'If you stay stuck for a long stretch, try changing your study location or talking through the challenging section with a peer.',
            ],
          },
        },
      },
    },
  },

  resources: {
    eyebrow: 'APA 7 Scientific Literature & Support Information',
    title: 'Scientific References & Support Services',
    lead: 'This page presents Indonesian support services and directories alongside global directories, a Methodological Transparency statement distinguishing educational material from self-reflection, and six academic references formatted in APA 7.',
    quickNavLabel: 'Jump to page section',
    quickNav: {
      support: 'Support Services Box',
      transparency: 'Methodological Transparency',
      bibliography: 'APA 7 Reference List',
    },
    stateNotice: {
      completeBefore: 'Your reflection result ({answered} of {total} items · ',
      completeAfter: ' zone) remains saved in memory during this session.',
      partial:
        'Your reflection progress ({answered} of {total} items answered) remains saved in memory during this session.',
      actionBefore: 'Select ',
      actionAfter: ' to continue without losing your answers.',
    },
    verificationDateLabel: 'December 10, 2026',
    verificationStatus: {
      verified: 'Verified',
      partial: 'Link accessible; details not yet fully verified',
      unverified: 'Not yet verifiable',
      mismatch: 'Mismatch',
    },
    support: {
      eyebrow: 'Mental Health Support',
      heading: 'Support Services Box',
      lead: 'If academic stress, emotional exhaustion, or feeling overwhelmed persists, disrupts daily life, or feels difficult to handle alone, consider contacting official services or a mental health professional. External links in this section open in a new tab.',
      categories: {
        indonesia: {
          label: 'Indonesian Services & Directories',
          subtitle:
            'Official government services, healthcare facilities, and mental health service-finder directories in Indonesia.',
        },
        global: {
          label: 'Global Support Directories',
          subtitle: 'Cross-regional guidance and support service-finder directories.',
          cautionPrefix: 'Directory Coverage Note:',
          cautionText:
            'Global directories are not local emergency numbers, and not all listed services are available in Indonesia. Check the service country/region and confirm availability directly with the relevant provider.',
        },
      },
      cardLabels: {
        organization: 'Provider:',
        contact: 'Contact:',
        officialLinks: 'Official links (opens external site):',
        coverage: 'Coverage & Access Scope:',
        checkedOn: 'Verified on {date}:',
      },
      campusNote: {
        title: 'General Note: Campus Counseling Units',
        text: 'Students may also contact the counseling unit or student support center at their respective university to find appropriate assistance.',
      },
      services: {
        healing119: {
          organization: 'Ministry of Health of the Republic of Indonesia (Kementerian Kesehatan RI)',
          description:
            'Free, no registration required, psychological first aid, crisis support, and referrals; not long-term therapy.',
          contactText: 'Phone 119, ext. 8',
          linkLabels: ['Official Healing119.id Website'],
          coverageNote:
            'Indonesia coverage. Intended for psychological first aid, crisis support, and referrals; not a substitute for long-term clinical therapy.',
          verificationNote:
            'Official website https://www.healing119.id is accessible (HTTP 200) and displays the 119 ext. 8 service by the Ministry of Health; details on free access, no registration, psychological first aid, referrals, and non-long-term therapy align with official Ministry of Health RI publications (kemkes.go.id).',
        },
        puskesmas: {
          description:
            'In-person examination by trained healthcare workers or psychologists at Community Health Centers (Puskesmas) and nearby healthcare facilities, or referral to a hospital including clinical psychologists or psychiatrists according to service availability.',
          coverageNote:
            'General recommendation to seek official healthcare facilities in your area of residence. Availability of clinical psychologists or mental health clinics may vary by region.',
          verificationNote:
            'Primary-level mental health services at Puskesmas and tiered referrals to hospitals, clinical psychologists, or psychiatrists align with official Ministry of Health RI publications (kemkes.go.id); no specific local clinic contact is listed.',
        },
        'into-the-light': {
          organization: 'Into The Light Indonesia',
          description:
            'Educational guide and directory for locating psychologist and psychiatrist counseling services.',
          linkLabels: [
            'Psychologist & Psychiatrist Counseling Directory',
            'Into The Light Indonesia Portal',
          ],
          coverageNote:
            'Focuses on guidance and a service-finder directory in Indonesia (not a direct counseling provider or emergency hotline). Users should confirm availability and active status directly with listed providers.',
          verificationNote:
            'The directory page and main portal are accessible (HTTP 200) under the title "Panduan Mencari Layanan Profesional Kesehatan Jiwa | Into The Light Indonesia"; active status of individual listed providers must be confirmed separately.',
        },
        'find-a-helpline': {
          organization: 'Find A Helpline (IASP partnership)',
          description: 'International directory of support and crisis helpline services.',
          linkLabels: ['Find A Helpline Portal', 'IASP Reference Page'],
          coverageNote:
            'Cross-national global directory, not a local emergency number. Not all listed services are available in Indonesia; users must select their country or region first.',
          verificationNote:
            'Both pages are accessible (HTTP 200) and confirm its function as an international directory of crisis helplines; service availability depends on the user’s country or region.',
        },
        'befrienders-worldwide': {
          organization: 'Befrienders Worldwide',
          description: 'Global directory of emotional support center networks.',
          linkLabels: ['Befrienders Worldwide Portal'],
          coverageNote:
            'Cross-national global directory, not a local emergency number. Not all support centers are available in Indonesia; users should check country or regional availability via the directory.',
          verificationNote:
            'Official website https://www.befrienders.org/ is accessible (HTTP 200 to https://befrienders.org/) and presents a global directory of emotional support centers; service availability depends on the user’s country or region.',
        },
      },
    },
    transparency: {
      badge: 'Ethical & Scientific Separation',
      heading: 'Methodological Transparency',
      educationBlock: {
        title: '1. Scientific Basis of Educational Material (Feature #3)',
        items: [
          'Theoretical concepts and coping strategies on the psychoeducation cards are supported by six verified academic references.',
          'APA 7 in-text citations in Feature #3 link explanations and strategies directly to their entries in the Reference List below.',
          'The reference list provides full bibliographic details along with official DOI links for journal articles that have them.',
          'Scientific references support general educational material and do not guarantee that every strategy will succeed or suit every student.',
        ],
      },
      reflectionBlock: {
        title: '2. Nature of Self-Reflection (Option 2 — Educational, Non-Diagnostic)',
        items: [
          'The nine reflection items in Feature #2 are used to help users recognize their experiences of academic stress and burnout in a structured way.',
          'The total score system (0–27), dimension sub-scores (0–9), and three reflection zones are descriptive and educational.',
          'This tool is neither a psychological diagnostic instrument nor a standardized psychometric scale.',
          'No claim is made that the reflection items are psychometrically validated or backed by population norms.',
          'Reflection results do not replace clinical evaluation, formal assessment, or consultation with a qualified professional.',
        ],
      },
      calloutPrefix: 'Key Clarification:',
      calloutText:
        'The presence of scientific references in the psychoeducational material does not mean that the nine reflection items have been psychometrically validated.',
    },
    bibliography: {
      eyebrow: '6 Academic References',
      heading: 'Reference List (APA 7)',
      leadBeforeDoi:
        'All references are arranged alphabetically by the first author’s surname according to APA 7th Edition style. Five journal articles were verified through official DOI resolution (',
      leadAfterDoi:
        ') and Crossref metadata on {date}; one print book (Lazarus & Folkman, 1984) had its bibliographic metadata confirmed without adding a fabricated DOI.',
      inlineCitationTag: 'In-text citation: {citation}',
      topicTag: 'Topic: {topic}',
      noDoiTag: 'No DOI available in source data',
      entries: {
        'albulescu-2022': {
          topicCategory: 'Micro-breaks, fatigue recovery, well-being, and performance',
          verificationNote:
            'Active DOI (HTTP 302 to dx.plos.org) and metadata for authors, year, title, journal, volume 17(8), and article number e0272460 match Crossref & PLOS ONE records.',
        },
        'bakker-2017': {
          topicCategory:
            'Job Demands–Resources theory (demands, resources, and strain buffering)',
          verificationNote:
            'Active DOI (HTTP 302 to doi.apa.org) and metadata for authors, year, title, journal, volume 22(3), and pages 273–285 match Crossref & APA records.',
        },
        'lazarus-1984': {
          topicCategory:
            'Cognitive appraisal of stress and problem-focused vs. emotion-focused coping',
          verificationNote:
            'Print book bibliographic metadata (authors, year 1984, title, publisher Springer Publishing Company) confirmed; no DOI is available and none was added.',
        },
        'pascoe-2020': {
          topicCategory:
            'Impact of academic stress on secondary school and higher education students',
          verificationNote:
            'Active DOI (HTTP 302 to tandfonline.com) and metadata for authors, issue year 2020 (online first 2019), title, journal, volume 25(1), and pages 104–112 match Crossref & publisher records.',
        },
        'regehr-2013': {
          topicCategory:
            'Cognitive, behavioral, and mindfulness interventions to reduce student stress',
          verificationNote:
            'Active DOI (HTTP 302 to linkinghub.elsevier.com) and metadata for authors, year 2013, title, journal, volume 148(1), and pages 1–11 match Crossref & PubMed/Elsevier records.',
        },
        'schaufeli-2002': {
          topicCategory: 'Academic burnout and study engagement in university students',
          verificationNote:
            'Active DOI (HTTP 302 to journals.sagepub.com) and metadata for authors, year 2002, title & subtitle, journal, volume 33(5), and pages 464–481 match Crossref & SAGE records.',
        },
      },
    },
  },
};
