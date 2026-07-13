"use strict";

/* =========================================================
   QuizNova — Application Controller
========================================================= */

(() => {
  const STORAGE_KEYS = Object.freeze({
    theme: "quiznova-theme",
    history: "quiznova-history"
  });

  const state = {
    activeScreen: "start",
    questions: [],
    responses: [],
    currentQuestionIndex: 0,

    settings: {
      category: "all",
      difficulty: "all",
      questionCount: 5,
      timer: 30
    },

    quizStartedAt: null,
    quizFinishedAt: null,

    timerInterval: null,
    toastTimer: null,

    history: []
  };

  const elements = {
    body: document.body,

    startScreen: document.querySelector("#start-screen"),
    quizScreen: document.querySelector("#quiz-screen"),
    resultScreen: document.querySelector("#result-screen"),
    reviewScreen: document.querySelector("#review-screen"),

    brandHomeButton: document.querySelector("#brand-home-button"),
    themeToggle: document.querySelector("#theme-toggle"),
    themeIcon: document.querySelector("#theme-icon"),

    historyButton: document.querySelector("#history-button"),
    historyOverlay: document.querySelector("#history-overlay"),
    historyDrawer: document.querySelector("#history-drawer"),
    closeHistoryButton: document.querySelector("#close-history-button"),
    historyList: document.querySelector("#history-list"),
    historyEmptyState: document.querySelector("#history-empty-state"),
    clearHistoryButton: document.querySelector("#clear-history-button"),

    totalQuestionCount: document.querySelector("#total-question-count"),
    totalCategoryCount: document.querySelector("#total-category-count"),
    bestScoreDisplay: document.querySelector("#best-score-display"),

    setupForm: document.querySelector("#quiz-setup-form"),
    categorySelect: document.querySelector("#category-select"),
    setupSummaryText: document.querySelector("#setup-summary-text"),
    setupError: document.querySelector("#setup-error"),

    quizCategoryBadge: document.querySelector("#quiz-category-badge"),
    quizDifficultyBadge: document.querySelector("#quiz-difficulty-badge"),

    currentQuestionNumber: document.querySelector(
      "#current-question-number"
    ),

    quizQuestionTotal: document.querySelector("#quiz-question-total"),

    answeredQuestionCount: document.querySelector(
      "#answered-question-count"
    ),

    quizProgressTrack: document.querySelector("#quiz-progress-track"),
    quizProgressBar: document.querySelector("#quiz-progress-bar"),

    questionNumberLabel: document.querySelector("#question-number-label"),
    questionTitle: document.querySelector("#question-title"),
    answerGrid: document.querySelector("#answer-grid"),
    questionMap: document.querySelector("#question-map"),

    questionTimer: document.querySelector("#question-timer"),
    timerValue: document.querySelector("#timer-value"),

    answerFeedback: document.querySelector("#answer-feedback"),
    feedbackIcon: document.querySelector("#feedback-icon"),
    feedbackTitle: document.querySelector("#feedback-title"),
    feedbackMessage: document.querySelector("#feedback-message"),

    previousButton: document.querySelector("#previous-question-button"),
    nextButton: document.querySelector("#next-question-button"),
    submitButton: document.querySelector("#submit-quiz-button"),
    quitQuizButton: document.querySelector("#quit-quiz-button"),

    resultBadge: document.querySelector("#result-badge"),
    resultTitle: document.querySelector("#result-title"),
    resultMessage: document.querySelector("#result-message"),

    scoreCircle: document.querySelector("#score-circle"),
    finalScorePercentage: document.querySelector(
      "#final-score-percentage"
    ),

    finalScore: document.querySelector("#final-score"),
    finalQuestionTotal: document.querySelector("#final-question-total"),
    performanceRank: document.querySelector("#performance-rank"),

    correctAnswerCount: document.querySelector("#correct-answer-count"),
    incorrectAnswerCount: document.querySelector(
      "#incorrect-answer-count"
    ),

    unansweredCount: document.querySelector("#unanswered-count"),
    completionTime: document.querySelector("#completion-time"),

    resultCategory: document.querySelector("#result-category"),
    resultDifficulty: document.querySelector("#result-difficulty"),
    averageAnswerTime: document.querySelector("#average-answer-time"),
    resultBestScore: document.querySelector("#result-best-score"),

    reviewAnswersButton: document.querySelector("#review-answers-button"),
    retryQuizButton: document.querySelector("#retry-quiz-button"),
    newQuizButton: document.querySelector("#new-quiz-button"),

    reviewList: document.querySelector("#review-list"),
    returnResultsButton: document.querySelector("#return-results-button"),

    quitDialog: document.querySelector("#quit-dialog"),
    cancelQuitButton: document.querySelector("#cancel-quit-button"),
    confirmQuitButton: document.querySelector("#confirm-quit-button"),

    submitDialog: document.querySelector("#submit-dialog"),
    submitDialogMessage: document.querySelector("#submit-dialog-message"),
    cancelSubmitButton: document.querySelector("#cancel-submit-button"),
    confirmSubmitButton: document.querySelector("#confirm-submit-button"),

    toast: document.querySelector("#toast"),
    toastIcon: document.querySelector("#toast-icon"),
    toastMessage: document.querySelector("#toast-message"),
    toastCloseButton: document.querySelector("#toast-close-button"),

    screenReaderStatus: document.querySelector("#screen-reader-status")
  };

  /* =======================================================
     Application startup
  ======================================================= */

  function startApplication() {
    if (!window.QuizNovaData) {
      console.error("QuizNova question data could not be loaded.");
      return;
    }

    state.history = readHistory();

    applyInitialTheme();
    updateHomeStatistics();
    updateSetupSummary();
    bindEvents();
    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", startApplication);

  /* =======================================================
     Event binding
  ======================================================= */

  function bindEvents() {
    elements.themeToggle?.addEventListener("click", toggleTheme);

    elements.setupForm?.addEventListener("change", updateSetupSummary);
    elements.setupForm?.addEventListener("submit", handleQuizStart);

    elements.answerGrid?.addEventListener("click", handleAnswerClick);
    elements.questionMap?.addEventListener("click", handleQuestionMapClick);

    elements.previousButton?.addEventListener(
      "click",
      showPreviousQuestion
    );

    elements.nextButton?.addEventListener("click", showNextQuestion);
    elements.submitButton?.addEventListener("click", openSubmitDialog);
    elements.quitQuizButton?.addEventListener("click", openQuitDialog);

    elements.confirmQuitButton?.addEventListener(
      "click",
      confirmQuitQuiz
    );

    elements.confirmSubmitButton?.addEventListener(
      "click",
      confirmQuizSubmission
    );

    elements.reviewAnswersButton?.addEventListener(
      "click",
      showAnswerReview
    );

    elements.returnResultsButton?.addEventListener(
      "click",
      returnToResults
    );

    elements.retryQuizButton?.addEventListener("click", retryQuiz);
    elements.newQuizButton?.addEventListener("click", returnToStart);

    elements.historyButton?.addEventListener("click", openHistoryDrawer);

    elements.closeHistoryButton?.addEventListener(
      "click",
      closeHistoryDrawer
    );

    elements.historyOverlay?.addEventListener(
      "click",
      closeHistoryDrawer
    );

    elements.clearHistoryButton?.addEventListener(
      "click",
      clearQuizHistory
    );

    elements.brandHomeButton?.addEventListener(
      "click",
      handleBrandButton
    );

    elements.toastCloseButton?.addEventListener("click", hideToast);

    document.addEventListener("keydown", handleKeyboardControls);
  }

  /* =======================================================
     Theme system
  ======================================================= */

  function applyInitialTheme() {
    const savedTheme = readStorage(STORAGE_KEYS.theme);

    const theme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";

    applyTheme(theme);
  }

  function toggleTheme() {
    const currentTheme = elements.body.dataset.theme || "dark";

    applyTheme(currentTheme === "dark" ? "light" : "dark");
  }

  function applyTheme(theme) {
    const isLight = theme === "light";

    elements.body.dataset.theme = theme;

    if (elements.themeIcon) {
      elements.themeIcon.textContent = isLight ? "☀" : "☾";
    }

    elements.themeToggle?.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );

    elements.themeToggle?.setAttribute(
      "aria-pressed",
      String(isLight)
    );

    writeStorage(STORAGE_KEYS.theme, theme);
  }

  /* =======================================================
     Home statistics
  ======================================================= */

  function updateHomeStatistics() {
    const questions = window.QuizNovaData.getAllQuestions();
    const categories = window.QuizNovaData.getAllCategories();

    setText(elements.totalQuestionCount, questions.length);
    setText(elements.totalCategoryCount, categories.length);
    setText(elements.bestScoreDisplay, `${getBestScore()}%`);
  }

  /* =======================================================
     Setup controls
  ======================================================= */

  function collectSetupSettings() {
    const formData = new FormData(elements.setupForm);

    return {
      category: String(formData.get("category") || "all"),
      difficulty: String(formData.get("difficulty") || "all"),
      questionCount: Number(formData.get("question-count") || 5),
      timer: Number(formData.get("timer") || 0)
    };
  }

  function updateSetupSummary() {
    if (!elements.setupForm) {
      return;
    }

    const settings = collectSetupSettings();

    const categoryName = getCategoryName(settings.category);
    const difficultyName = formatDifficulty(settings.difficulty);

    const timerText =
      settings.timer === 0
        ? "No time limit"
        : `${settings.timer} seconds`;

    setText(
      elements.setupSummaryText,
      `${settings.questionCount} questions • ${difficultyName} difficulty • ${categoryName} • ${timerText}`
    );

    validateAvailableQuestions(settings, false);
  }

  function validateAvailableQuestions(settings, showError = true) {
    const availableCount =
      window.QuizNovaData.getAvailableQuestionCount(
        settings.category,
        settings.difficulty
      );

    const valid = availableCount >= settings.questionCount;

    if (!elements.setupError) {
      return valid;
    }

    if (!valid && showError) {
      elements.setupError.hidden = false;

      elements.setupError.textContent =
        `Only ${availableCount} questions are available for this configuration. Select fewer questions, Mixed difficulty, or All Categories.`;
    } else {
      elements.setupError.hidden = true;
      elements.setupError.textContent = "";
    }

    return valid;
  }

  /* =======================================================
     Start quiz
  ======================================================= */

  function handleQuizStart(event) {
    event.preventDefault();

    const settings = collectSetupSettings();

    if (!validateAvailableQuestions(settings, true)) {
      elements.setupError?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      showToast("Adjust the quiz configuration.", "error");
      return;
    }

    state.settings = settings;

    launchQuiz();
  }

  function launchQuiz() {
    stopTimer();

    const availableQuestions =
      window.QuizNovaData.getFilteredQuestions(
        state.settings.category,
        state.settings.difficulty
      );

    state.questions = shuffleArray(availableQuestions)
      .slice(0, state.settings.questionCount)
      .map(prepareQuestion);

    state.responses = state.questions.map(() => ({
      selectedAnswer: null,
      locked: false,
      timedOut: false,
      timeSpent: 0,
      remainingTime: state.settings.timer
    }));

    state.currentQuestionIndex = 0;
    state.quizStartedAt = Date.now();
    state.quizFinishedAt = null;

    setText(
      elements.quizCategoryBadge,
      getCategoryName(state.settings.category)
    );

    setText(
      elements.quizDifficultyBadge,
      formatDifficulty(state.settings.difficulty)
    );

    setText(elements.quizQuestionTotal, state.questions.length);

    renderQuestionMap();
    showScreen("quiz");
    renderCurrentQuestion();

    announce("Quiz started.");
  }

  function prepareQuestion(question) {
    const shuffledOptions = shuffleArray(
      question.options.map((option, originalIndex) => ({
        text: option,
        isCorrect: originalIndex === question.correctAnswer
      }))
    );

    return {
      ...question,
      options: shuffledOptions.map((option) => option.text),
      correctAnswer: shuffledOptions.findIndex(
        (option) => option.isCorrect
      )
    };
  }

  /* =======================================================
     Render current question
  ======================================================= */

  function renderCurrentQuestion() {
    stopTimer();

    const question = state.questions[state.currentQuestionIndex];
    const response = state.responses[state.currentQuestionIndex];

    if (!question || !response) {
      return;
    }

    const questionNumber = state.currentQuestionIndex + 1;

    setText(elements.currentQuestionNumber, questionNumber);

    setText(
      elements.questionNumberLabel,
      `Question ${String(questionNumber).padStart(2, "0")}`
    );

    setText(elements.questionTitle, question.question);

    renderAnswerOptions(question, response);
    renderAnswerFeedback(question, response);
    updateQuizProgress();
    updateNavigationButtons();
    updateQuestionMap();
    startTimer();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    announce(
      `Question ${questionNumber} of ${state.questions.length}.`
    );
  }

  function renderAnswerOptions(question, response) {
    if (!elements.answerGrid) {
      return;
    }

    elements.answerGrid.replaceChildren();

    question.options.forEach((option, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "answer-option";
      button.dataset.answerIndex = String(index);
      button.setAttribute("role", "radio");

      const selected = response.selectedAnswer === index;

      button.setAttribute("aria-checked", String(selected));
      button.disabled = response.locked;

      if (selected) {
        button.classList.add("selected");
      }

      if (response.locked) {
        if (index === question.correctAnswer) {
          button.classList.add("correct-answer");
        }

        if (
          selected &&
          index !== question.correctAnswer
        ) {
          button.classList.add("incorrect-answer");
        }
      }

      const marker = document.createElement("span");
      marker.className = "answer-marker";
      marker.textContent = String.fromCharCode(65 + index);

      const answerText = document.createElement("span");
      answerText.className = "answer-text";
      answerText.textContent = option;

      const statusIcon = document.createElement("span");
      statusIcon.className = "answer-status-icon";
      statusIcon.setAttribute("aria-hidden", "true");

      if (response.locked && index === question.correctAnswer) {
        statusIcon.textContent = "✓";
      } else if (
        response.locked &&
        selected &&
        index !== question.correctAnswer
      ) {
        statusIcon.textContent = "×";
      }

      button.append(marker, answerText, statusIcon);
      elements.answerGrid.appendChild(button);
    });
  }

  /* =======================================================
     Answer selection
  ======================================================= */

  function handleAnswerClick(event) {
    const button = event.target.closest("[data-answer-index]");

    if (!button) {
      return;
    }

    selectAnswer(Number(button.dataset.answerIndex));
  }

  function selectAnswer(answerIndex) {
    const question = state.questions[state.currentQuestionIndex];
    const response = state.responses[state.currentQuestionIndex];

    if (
      !question ||
      !response ||
      response.locked ||
      !Number.isInteger(answerIndex)
    ) {
      return;
    }

    response.selectedAnswer = answerIndex;
    response.locked = true;

    stopTimer();

    const correct = answerIndex === question.correctAnswer;

    renderCurrentQuestion();

    showToast(
      correct ? "Correct answer." : "Incorrect answer.",
      correct ? "success" : "error"
    );
  }

  /* =======================================================
     Answer feedback
  ======================================================= */

  function renderAnswerFeedback(question, response) {
    if (!elements.answerFeedback) {
      return;
    }

    if (!response.locked) {
      elements.answerFeedback.hidden = true;
      elements.answerFeedback.className = "answer-feedback";
      return;
    }

    elements.answerFeedback.hidden = false;

    const correct =
      response.selectedAnswer === question.correctAnswer;

    if (response.timedOut) {
      elements.answerFeedback.className =
        "answer-feedback timeout";

      setText(elements.feedbackIcon, "◷");
      setText(elements.feedbackTitle, "Time expired");

      setText(
        elements.feedbackMessage,
        `The correct answer is "${question.options[question.correctAnswer]}". ${question.explanation}`
      );

      return;
    }

    elements.answerFeedback.className =
      correct
        ? "answer-feedback correct"
        : "answer-feedback incorrect";

    setText(elements.feedbackIcon, correct ? "✓" : "×");

    setText(
      elements.feedbackTitle,
      correct ? "Correct answer" : "Incorrect answer"
    );

    setText(
      elements.feedbackMessage,
      correct
        ? question.explanation
        : `The correct answer is "${question.options[question.correctAnswer]}". ${question.explanation}`
    );
  }

  /* =======================================================
     Timer
  ======================================================= */

  function startTimer() {
    const response = state.responses[state.currentQuestionIndex];

    if (!response) {
      return;
    }

    resetTimerClasses();

    if (state.settings.timer === 0) {
      setText(elements.timerValue, "∞");
      elements.questionTimer?.classList.add("no-limit");
      return;
    }

    updateTimerDisplay(response.remainingTime);

    if (response.locked) {
      return;
    }

    state.timerInterval = window.setInterval(() => {
      response.remainingTime = Math.max(
        0,
        response.remainingTime - 1
      );

      response.timeSpent += 1;

      updateTimerDisplay(response.remainingTime);

      if (response.remainingTime <= 0) {
        handleTimerExpiration();
      }
    }, 1000);
  }

  function updateTimerDisplay(seconds) {
    setText(elements.timerValue, seconds);

    resetTimerClasses();

    if (seconds <= 5) {
      elements.questionTimer?.classList.add("danger");
    } else if (seconds <= 10) {
      elements.questionTimer?.classList.add("warning");
    }
  }

  function resetTimerClasses() {
    elements.questionTimer?.classList.remove(
      "warning",
      "danger",
      "no-limit"
    );
  }

  function handleTimerExpiration() {
    stopTimer();

    const response = state.responses[state.currentQuestionIndex];

    if (!response || response.locked) {
      return;
    }

    response.locked = true;
    response.timedOut = true;
    response.remainingTime = 0;

    renderCurrentQuestion();

    showToast("Time expired for this question.", "error");

    window.setTimeout(() => {
      if (state.activeScreen !== "quiz") {
        return;
      }

      if (
        state.currentQuestionIndex <
        state.questions.length - 1
      ) {
        state.currentQuestionIndex += 1;
        renderCurrentQuestion();
      } else {
        openSubmitDialog();
      }
    }, 1200);
  }

  function stopTimer() {
    if (state.timerInterval !== null) {
      window.clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  /* =======================================================
     Question navigation
  ======================================================= */

  function showPreviousQuestion() {
    if (state.currentQuestionIndex <= 0) {
      return;
    }

    state.currentQuestionIndex -= 1;
    renderCurrentQuestion();
  }

  function showNextQuestion() {
    if (
      state.currentQuestionIndex >=
      state.questions.length - 1
    ) {
      return;
    }

    state.currentQuestionIndex += 1;
    renderCurrentQuestion();
  }

  function updateNavigationButtons() {
    const firstQuestion = state.currentQuestionIndex === 0;

    const lastQuestion =
      state.currentQuestionIndex ===
      state.questions.length - 1;

    if (elements.previousButton) {
      elements.previousButton.disabled = firstQuestion;
    }

    if (elements.nextButton) {
      elements.nextButton.hidden = lastQuestion;
    }

    if (elements.submitButton) {
      elements.submitButton.hidden = !lastQuestion;
    }
  }

  /* =======================================================
     Question map
  ======================================================= */

  function renderQuestionMap() {
    if (!elements.questionMap) {
      return;
    }

    elements.questionMap.replaceChildren();

    state.questions.forEach((question, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.dataset.questionIndex = String(index);
      button.textContent = String(index + 1);

      button.setAttribute(
        "aria-label",
        `Go to question ${index + 1}`
      );

      elements.questionMap.appendChild(button);
    });

    updateQuestionMap();
  }

  function updateQuestionMap() {
    elements.questionMap
      ?.querySelectorAll("[data-question-index]")
      .forEach((button) => {
        const index = Number(button.dataset.questionIndex);
        const response = state.responses[index];

        const current = index === state.currentQuestionIndex;

        button.className = "";

        if (current) {
          button.classList.add("current");
          button.setAttribute("aria-current", "step");
        } else {
          button.removeAttribute("aria-current");
        }

        if (response?.selectedAnswer !== null) {
          button.classList.add("answered");
        } else if (response?.timedOut) {
          button.classList.add("timed-out");
        } else {
          button.classList.add("unanswered");
        }
      });
  }

  function handleQuestionMapClick(event) {
    const button = event.target.closest("[data-question-index]");

    if (!button) {
      return;
    }

    const targetIndex = Number(button.dataset.questionIndex);

    if (
      !Number.isInteger(targetIndex) ||
      !state.questions[targetIndex]
    ) {
      return;
    }

    state.currentQuestionIndex = targetIndex;
    renderCurrentQuestion();
  }

  /* =======================================================
     Quiz progress
  ======================================================= */

  function updateQuizProgress() {
    const total = state.questions.length;

    const currentProgress =
      total > 0
        ? ((state.currentQuestionIndex + 1) / total) * 100
        : 0;

    const answeredCount = state.responses.filter(
      (response) => response.selectedAnswer !== null
    ).length;

    setText(elements.answeredQuestionCount, answeredCount);

    if (elements.quizProgressBar) {
      elements.quizProgressBar.style.width =
        `${currentProgress}%`;
    }

    elements.quizProgressTrack?.setAttribute(
      "aria-valuenow",
      String(Math.round(currentProgress))
    );
  }

  /* =======================================================
     Submit confirmation
  ======================================================= */

  function openSubmitDialog() {
    stopTimer();

    const unanswered = state.responses.filter(
      (response) => response.selectedAnswer === null
    ).length;

    setText(
      elements.submitDialogMessage,
      unanswered === 0
        ? "All questions have been answered. Submit your final responses?"
        : `${unanswered} question${unanswered === 1 ? " is" : "s are"} unanswered. Submit the quiz anyway?`
    );

    if (elements.submitDialog?.showModal) {
      elements.submitDialog.showModal();
    } else {
      const confirmed = window.confirm(
        elements.submitDialogMessage?.textContent ||
          "Submit the quiz?"
      );

      if (confirmed) {
        finishQuiz();
      } else {
        startTimer();
      }
    }
  }

  function confirmQuizSubmission(event) {
    event.preventDefault();

    elements.submitDialog?.close("confirm");
    finishQuiz();
  }

  elements.cancelSubmitButton?.addEventListener("click", () => {
    window.setTimeout(startTimer, 0);
  });

  /* =======================================================
     Finish quiz
  ======================================================= */

  function finishQuiz() {
    stopTimer();

    state.quizFinishedAt = Date.now();

    const results = calculateResults();

    saveQuizResult(results);
    renderResults(results);

    showScreen("result");

    setText(elements.bestScoreDisplay, `${getBestScore()}%`);

    announce(
      `Quiz completed. Your score is ${results.percentage} percent.`
    );
  }

  function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    state.questions.forEach((question, index) => {
      const response = state.responses[index];

      if (response.selectedAnswer === null) {
        unanswered += 1;
      } else if (
        response.selectedAnswer === question.correctAnswer
      ) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });

    const total = state.questions.length;

    const percentage =
      total > 0
        ? Math.round((correct / total) * 100)
        : 0;

    const totalTimeSeconds = Math.max(
      0,
      Math.round(
        (state.quizFinishedAt - state.quizStartedAt) / 1000
      )
    );

    const averageTime =
      total > 0
        ? Math.round(totalTimeSeconds / total)
        : 0;

    return {
      correct,
      incorrect,
      unanswered,
      total,
      percentage,
      totalTimeSeconds,
      averageTime,
      rank: getPerformanceRank(percentage),
      category: getCategoryName(state.settings.category),
      difficulty: formatDifficulty(state.settings.difficulty)
    };
  }

  /* =======================================================
     Result rendering
  ======================================================= */

  function renderResults(results) {
    setText(elements.finalScorePercentage, `${results.percentage}%`);
    setText(elements.finalScore, results.correct);
    setText(elements.finalQuestionTotal, results.total);
    setText(elements.performanceRank, results.rank);

    setText(elements.correctAnswerCount, results.correct);
    setText(elements.incorrectAnswerCount, results.incorrect);
    setText(elements.unansweredCount, results.unanswered);

    setText(
      elements.completionTime,
      formatDuration(results.totalTimeSeconds)
    );

    setText(elements.resultCategory, results.category);
    setText(elements.resultDifficulty, results.difficulty);

    setText(
      elements.averageAnswerTime,
      `${results.averageTime} second${results.averageTime === 1 ? "" : "s"}`
    );

    setText(elements.resultBestScore, `${getBestScore()}%`);

    if (elements.scoreCircle) {
      elements.scoreCircle.style.setProperty(
        "--score-percentage",
        `${results.percentage * 3.6}deg`
      );
    }

    const presentation = getResultPresentation(results.percentage);

    setText(elements.resultTitle, presentation.title);
    setText(elements.resultMessage, presentation.message);

    if (elements.resultBadge) {
      elements.resultBadge.dataset.rank = presentation.rankClass;

      const icon = elements.resultBadge.querySelector("span");

      if (icon) {
        icon.textContent = presentation.icon;
      }
    }
  }

  function getResultPresentation(percentage) {
    if (percentage >= 90) {
      return {
        title: "Outstanding performance!",
        message:
          "You demonstrated exceptional command of this knowledge arena.",
        icon: "🏆",
        rankClass: "master"
      };
    }

    if (percentage >= 75) {
      return {
        title: "Excellent mission!",
        message:
          "Your answers show strong knowledge and careful decision-making.",
        icon: "🥇",
        rankClass: "expert"
      };
    }

    if (percentage >= 60) {
      return {
        title: "Strong performance!",
        message:
          "You completed the challenge with a solid understanding of the subject.",
        icon: "⭐",
        rankClass: "skilled"
      };
    }

    if (percentage >= 40) {
      return {
        title: "Mission completed.",
        message:
          "You have a useful foundation. Review the explanations and try again.",
        icon: "📘",
        rankClass: "developing"
      };
    }

    return {
      title: "Training opportunity detected.",
      message:
        "Review the answers, study the explanations, and return stronger.",
      icon: "🧠",
      rankClass: "beginner"
    };
  }

  function getPerformanceRank(percentage) {
    if (percentage >= 90) {
      return "Master";
    }

    if (percentage >= 75) {
      return "Expert";
    }

    if (percentage >= 60) {
      return "Skilled";
    }

    if (percentage >= 40) {
      return "Developing";
    }

    return "Beginner";
  }

  /* =======================================================
     Answer review
  ======================================================= */

  function showAnswerReview() {
    renderReviewList();
    showScreen("review");
  }

  function returnToResults() {
    showScreen("result");
  }

  function renderReviewList() {
    if (!elements.reviewList) {
      return;
    }

    elements.reviewList.replaceChildren();

    state.questions.forEach((question, index) => {
      const response = state.responses[index];

      const correct =
        response.selectedAnswer === question.correctAnswer;

      const unanswered = response.selectedAnswer === null;

      const card = document.createElement("article");

      card.className = "review-card";

      card.classList.add(
        unanswered
          ? "unanswered"
          : correct
            ? "correct"
            : "incorrect"
      );

      const statusText = unanswered
        ? response.timedOut
          ? "Time expired"
          : "Unanswered"
        : correct
          ? "Correct"
          : "Incorrect";

      const statusIcon = unanswered
        ? "—"
        : correct
          ? "✓"
          : "×";

      const selectedAnswerText =
        response.selectedAnswer === null
          ? "No answer selected"
          : question.options[response.selectedAnswer];

      card.innerHTML = `
        <div class="review-card-header">
          <span class="review-question-number">
            Question ${index + 1}
          </span>

          <span class="review-status">
            ${statusIcon} ${statusText}
          </span>
        </div>

        <h2></h2>

        <div class="review-answer-grid">
          <div>
            <span>Your answer</span>
            <strong class="selected-answer"></strong>
          </div>

          <div>
            <span>Correct answer</span>
            <strong class="correct-answer-text"></strong>
          </div>
        </div>

        <div class="review-explanation">
          <strong>Explanation</strong>
          <p></p>
        </div>
      `;

      card.querySelector("h2").textContent = question.question;

      card.querySelector(".selected-answer").textContent =
        selectedAnswerText;

      card.querySelector(".correct-answer-text").textContent =
        question.options[question.correctAnswer];

      card.querySelector(".review-explanation p").textContent =
        question.explanation;

      elements.reviewList.appendChild(card);
    });
  }

  /* =======================================================
     Retry and new quiz
  ======================================================= */

  function retryQuiz() {
    launchQuiz();
  }

  function returnToStart() {
    stopTimer();

    state.questions = [];
    state.responses = [];
    state.currentQuestionIndex = 0;

    showScreen("start");
    updateHomeStatistics();
    updateSetupSummary();
  }

  /* =======================================================
     Quit quiz
  ======================================================= */

  function openQuitDialog() {
    stopTimer();

    if (elements.quitDialog?.showModal) {
      elements.quitDialog.showModal();
    } else {
      const confirmed = window.confirm(
        "Quit the current quiz? Your progress will be lost."
      );

      if (confirmed) {
        returnToStart();
      } else {
        startTimer();
      }
    }
  }

  function confirmQuitQuiz(event) {
    event.preventDefault();

    elements.quitDialog?.close("confirm");
    returnToStart();

    showToast("Quiz mission cancelled.", "info");
  }

  elements.cancelQuitButton?.addEventListener("click", () => {
    window.setTimeout(startTimer, 0);
  });

  function handleBrandButton() {
    if (state.activeScreen === "quiz") {
      openQuitDialog();
      return;
    }

    returnToStart();
  }

  /* =======================================================
     Quiz history
  ======================================================= */

  function saveQuizResult(results) {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      completedAt: new Date().toISOString(),
      percentage: results.percentage,
      score: results.correct,
      total: results.total,
      category: results.category,
      difficulty: results.difficulty,
      duration: results.totalTimeSeconds
    };

    state.history = [entry, ...state.history].slice(0, 20);

    writeStorage(
      STORAGE_KEYS.history,
      JSON.stringify(state.history)
    );

    renderHistory();
  }

  function readHistory() {
    try {
      const stored = readStorage(STORAGE_KEYS.history);

      if (!stored) {
        return [];
      }

      const parsed = JSON.parse(stored);

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function getBestScore() {
    if (state.history.length === 0) {
      return 0;
    }

    return Math.max(
      ...state.history.map((entry) => Number(entry.percentage) || 0)
    );
  }

  function renderHistory() {
    if (!elements.historyList) {
      return;
    }

    elements.historyList.replaceChildren();

    const hasHistory = state.history.length > 0;

    if (elements.historyEmptyState) {
      elements.historyEmptyState.hidden = hasHistory;
    }

    if (elements.clearHistoryButton) {
      elements.clearHistoryButton.hidden = !hasHistory;
    }

    if (!hasHistory) {
      return;
    }

    state.history.forEach((entry) => {
      const card = document.createElement("article");

      card.className = "history-card";

      card.innerHTML = `
        <div class="history-score">
          <strong>${entry.percentage}%</strong>
          <span>${entry.score}/${entry.total}</span>
        </div>

        <div class="history-information">
          <h3></h3>
          <p></p>

          <div>
            <span class="history-date"></span>
            <span>•</span>
            <span>${formatDuration(entry.duration)}</span>
          </div>
        </div>
      `;

      card.querySelector("h3").textContent = entry.category;

      card.querySelector("p").textContent =
        `${entry.difficulty} difficulty`;

      card.querySelector(".history-date").textContent =
        formatHistoryDate(entry.completedAt);

      elements.historyList.appendChild(card);
    });
  }

  function clearQuizHistory() {
    const confirmed = window.confirm(
      "Clear all saved quiz history?"
    );

    if (!confirmed) {
      return;
    }

    state.history = [];

    writeStorage(STORAGE_KEYS.history, JSON.stringify([]));

    renderHistory();
    updateHomeStatistics();

    showToast("Quiz history cleared.", "info");
  }

  function openHistoryDrawer() {
    if (!elements.historyDrawer || !elements.historyOverlay) {
      return;
    }

    renderHistory();

    elements.historyOverlay.hidden = false;
    elements.historyDrawer.hidden = false;

    window.requestAnimationFrame(() => {
      elements.historyOverlay.classList.add("open");
      elements.historyDrawer.classList.add("open");
    });

    elements.historyDrawer.setAttribute("aria-hidden", "false");
    elements.closeHistoryButton?.focus();
  }

  function closeHistoryDrawer() {
    if (!elements.historyDrawer || !elements.historyOverlay) {
      return;
    }

    elements.historyOverlay.classList.remove("open");
    elements.historyDrawer.classList.remove("open");

    elements.historyDrawer.setAttribute("aria-hidden", "true");

    window.setTimeout(() => {
      elements.historyOverlay.hidden = true;
      elements.historyDrawer.hidden = true;
    }, 220);

    elements.historyButton?.focus();
  }

  /* =======================================================
     Screen management
  ======================================================= */

  function showScreen(screenName) {
    const screens = {
      start: elements.startScreen,
      quiz: elements.quizScreen,
      result: elements.resultScreen,
      review: elements.reviewScreen
    };

    Object.entries(screens).forEach(([name, screen]) => {
      if (!screen) {
        return;
      }

      const active = name === screenName;

      screen.hidden = !active;
      screen.classList.toggle("active", active);
    });

    state.activeScreen = screenName;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  /* =======================================================
     Keyboard controls
  ======================================================= */

  function handleKeyboardControls(event) {
    if (event.key === "Escape") {
      if (
        elements.historyDrawer &&
        !elements.historyDrawer.hidden
      ) {
        closeHistoryDrawer();
        return;
      }
    }

    if (state.activeScreen !== "quiz") {
      return;
    }

    if (document.querySelector("dialog[open]")) {
      return;
    }

    const activeElement = document.activeElement;

    if (
      activeElement instanceof HTMLInputElement ||
      activeElement instanceof HTMLSelectElement ||
      activeElement instanceof HTMLTextAreaElement
    ) {
      return;
    }

    if (["1", "2", "3", "4"].includes(event.key)) {
      selectAnswer(Number(event.key) - 1);
      return;
    }

    if (event.key === "ArrowLeft") {
      showPreviousQuestion();
      return;
    }

    if (event.key === "ArrowRight") {
      if (
        state.currentQuestionIndex <
        state.questions.length - 1
      ) {
        showNextQuestion();
      }
    }
  }

  /* =======================================================
     Toast notifications
  ======================================================= */

  function showToast(message, type = "success") {
    if (!elements.toast) {
      return;
    }

    window.clearTimeout(state.toastTimer);

    elements.toast.hidden = false;
    elements.toast.className = `toast ${type}`;

    setText(elements.toastMessage, message);

    setText(
      elements.toastIcon,
      type === "error"
        ? "!"
        : type === "info"
          ? "i"
          : "✓"
    );

    state.toastTimer = window.setTimeout(hideToast, 3200);
  }

  function hideToast() {
    if (!elements.toast || elements.toast.hidden) {
      return;
    }

    elements.toast.classList.add("leaving");

    window.setTimeout(() => {
      elements.toast.hidden = true;
      elements.toast.classList.remove("leaving");
    }, 220);
  }

  /* =======================================================
     Accessibility announcement
  ======================================================= */

  function announce(message) {
    if (!elements.screenReaderStatus) {
      return;
    }

    elements.screenReaderStatus.textContent = "";

    window.setTimeout(() => {
      elements.screenReaderStatus.textContent = message;
    }, 30);
  }

  /* =======================================================
     Utility functions
  ======================================================= */

  function getCategoryName(categoryId) {
    if (categoryId === "all") {
      return "All Categories";
    }

    return (
      window.QuizNovaData.getCategoryById(categoryId)?.name ||
      categoryId
    );
  }

  function formatDifficulty(difficulty) {
    if (difficulty === "all") {
      return "Mixed";
    }

    return (
      difficulty.charAt(0).toUpperCase() +
      difficulty.slice(1)
    );
  }

  function shuffleArray(values) {
    const shuffled = [...values];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(
        Math.random() * (index + 1)
      );

      [shuffled[index], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[index]
      ];
    }

    return shuffled;
  }

  function formatDuration(totalSeconds) {
    const safeSeconds = Math.max(0, Number(totalSeconds) || 0);

    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  function formatHistoryDate(dateValue) {
    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Unknown date";
    }

    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }

  function setText(element, value) {
    if (element) {
      element.textContent = String(value ?? "");
    }
  }

  /* =======================================================
     Storage helpers
  ======================================================= */

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn("QuizNova could not save browser data.", error);
    }
  }
})();