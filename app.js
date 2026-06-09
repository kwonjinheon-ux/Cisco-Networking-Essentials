const MODULE_1_QUESTIONS = [...QUIZ_DATA_3, ...QUIZ_DATA_EXTRA];
const MODULE_2_QUESTIONS = [...QUIZ_DATA_2, ...QUIZ_DATA_EXTRA_2];
const MODULE_3_QUESTIONS = [...QUIZ_DATA, ...QUIZ_DATA_EXTRA_3];
const MODULE_4_QUESTIONS = [...QUIZ_DATA_4, ...QUIZ_DATA_EXTRA_4];

const ALL_SOURCE_QUESTIONS = [
  ...MODULE_1_QUESTIONS,
  ...MODULE_2_QUESTIONS,
  ...MODULE_3_QUESTIONS,
  ...MODULE_4_QUESTIONS
];

const setMeta = {
  1: {
    ko: "단락 1", en: "Module 1",
    subtitle: "Practice Final · Modules 1–9",
    koDesc: "기존 문제와 추가 연습문제를 통합한 문제 해결, 클라우드, 하드웨어, 네트워크 종합 연습",
    enDesc: "Combined core and extra practice in troubleshooting, cloud, hardware, and networking"
  },
  2: {
    ko: "단락 2", en: "Module 2",
    subtitle: "Final Exam · Modules 1–9",
    koDesc: "기존 문제와 추가 연습문제를 통합한 하드웨어, 프린터, 네트워크, BIOS와 안전 관리",
    enDesc: "Combined core and extra practice in hardware, printers, networking, BIOS, and safety"
  },
  3: {
    ko: "단락 3", en: "Module 3",
    subtitle: "Final Exam · Systems",
    koDesc: "기존 문제와 추가 연습문제를 통합한 Windows, 보안, Linux, 모바일과 고객 지원",
    enDesc: "Combined core and extra practice in Windows, security, Linux, mobile, and support"
  },
  4: {
    ko: "단락 4", en: "Module 4",
    subtitle: "Final Exam · Modules 10–14",
    koDesc: "기존 문제와 추가 연습문제를 통합한 Windows 배포, 파일 시스템, 보안과 모바일 관리",
    enDesc: "Combined core and extra practice in Windows deployment, file systems, security, and mobile management"
  },
  5: {
    ko: "통합 랜덤 50", en: "Random 50",
    subtitle: "All Modules · Random Exam",
    koDesc: "단락 1–4의 통합 263문항에서 매번 무작위로 50문제를 출제합니다.",
    enDesc: "A fresh set of 50 random questions selected from all 263 questions in Modules 1–4"
  },
  6: {
    ko: "응용문제 50", en: "Applied 50",
    subtitle: "Scenario · Applied Practice",
    koDesc: "실제 기술 지원 상황을 바탕으로 개념을 조합해 해결하는 새로운 문제입니다.",
    enDesc: "Fifty new scenario questions that combine concepts in realistic technical-support situations"
  }
};

const translations = {
  ko: {
    home: "처음으로", language: "언어 선택",
    heroEyebrow: "6 QUIZ MODES · 313 STUDY QUESTIONS · BILINGUAL",
    heroTitle: "외우는 공부보다<br><em>이해하는 퀴즈.</em>",
    heroDescription: "Windows, 보안, 모바일, 운영체제 핵심 문제를 영어 원문과 쉬운 한국어 해설로 학습하세요.",
    chooseSet: "문제 선택하기", chooseModuleEyebrow: "CHOOSE A QUIZ",
    chooseModule: "학습할 문제를 선택하세요",
    moduleDescription: "각 퀴즈는 별도로 채점되며, 틀린 문제만 다시 풀 수 있습니다.",
    startAll: "전체 시작", quickPractice: "10문제 연습", newRandomExam: "새 랜덤 시험",
    feature1Title: "한영 동시 학습", feature1Body: "영어 원문과 자연스러운 한국어 번역을 나란히 확인합니다.",
    feature2Title: "쉬운 해설과 암기법", feature2Body: "왜 정답인지 이해하고, 시험장에서 떠올릴 키워드를 익힙니다.",
    feature3Title: "오답만 다시 풀기", feature3Body: "결과 화면에서 틀린 문제만 모아 바로 재도전할 수 있습니다.",
    currentScore: "현재 점수", quizProgress: "퀴즈 진행률", quit: "나가기",
    quizComplete: "QUIZ COMPLETE", restart: "처음부터 다시",
    correctStat: "정답", wrongStat: "오답", totalStat: "총 문제",
    reviewTitle: "문제별 결과"
  },
  en: {
    home: "Home", language: "Language selection",
    heroEyebrow: "6 QUIZ MODES · 313 STUDY QUESTIONS · BILINGUAL",
    heroTitle: "Don't just memorize.<br><em>Understand the why.</em>",
    heroDescription: "Study essential Windows, security, mobile, networking, and operating-system concepts with clear explanations.",
    chooseSet: "Choose a quiz", chooseModuleEyebrow: "CHOOSE A QUIZ",
    chooseModule: "Choose your quiz",
    moduleDescription: "Each quiz is scored separately, and you can retry only the questions you missed.",
    startAll: "Start all", quickPractice: "10-question practice", newRandomExam: "New random exam",
    feature1Title: "Bilingual learning", feature1Body: "View the original English and a natural Korean translation side by side.",
    feature2Title: "Clear explanations", feature2Body: "Understand why an answer is correct and remember the key exam concept.",
    feature3Title: "Retry missed questions", feature3Body: "Collect your incorrect answers and immediately try them again.",
    currentScore: "Current score", quizProgress: "Quiz progress", quit: "Exit",
    quizComplete: "QUIZ COMPLETE", restart: "Restart full quiz",
    correctStat: "Correct", wrongStat: "Incorrect", totalStat: "Total",
    reviewTitle: "Question review"
  }
};

const uiText = {
  en: {
    single: "Choose one answer", multi: n => `Choose ${n} answers`, match: "Match every item",
    check: "Check answer", next: "Next question", finish: "See results",
    correct: "Correct!", incorrect: "Not quite", explanation: "Explanation", memory: "Memory tip",
    select: "Select a match", module: "Module", random: "Random 50", applied: "Applied 50",
    exitConfirm: "Exit the quiz and return to the home screen?",
    expand: "Expand all", collapse: "Collapse all", correctLabel: "Correct", wrongLabel: "Incorrect",
    noWrong: "No missed questions", retryWrong: n => `Retry ${n} missed question${n === 1 ? "" : "s"}`,
    resultExcellent: "Nearly perfect!", resultGood: "Great progress!", resultReview: "Review will raise your score!",
    summary: (name, total, score, wrong) => `${name}: ${score} of ${total} correct. ${wrong ? `Review the ${wrong} missed question${wrong === 1 ? "" : "s"} below and try again.` : "You answered every question correctly."}`
  },
  ko: {
    single: "하나를 선택하세요", multi: n => `${n}개를 선택하세요`, match: "모든 항목을 연결하세요",
    check: "정답 확인", next: "다음 문제", finish: "결과 보기",
    correct: "정답입니다!", incorrect: "아쉽지만 오답입니다", explanation: "쉬운 해설", memory: "암기 팁",
    select: "연결할 항목 선택", module: "단락", random: "통합 랜덤 50", applied: "응용문제 50",
    exitConfirm: "퀴즈를 종료하고 처음 화면으로 돌아갈까요?",
    expand: "전체 펼치기", collapse: "전체 접기", correctLabel: "정답", wrongLabel: "오답",
    noWrong: "오답이 없습니다", retryWrong: n => `오답 ${n}문제 다시 풀기`,
    resultExcellent: "완벽에 가까워요!", resultGood: "좋은 흐름입니다!", resultReview: "복습하면 금방 오릅니다!",
    summary: (name, total, score, wrong) => `${name}에서 ${total}문제 중 ${score}문제를 맞혔습니다. ${wrong ? `틀린 ${wrong}문제는 아래에서 확인하고 다시 도전하세요.` : "모든 문제를 정확히 해결했습니다."}`
  }
};

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");

const state = {
  language: ["en", "ko", "both"].includes(requestedLanguage) ? requestedLanguage : "both",
  questions: [],
  index: 0,
  score: 0,
  selected: [],
  checked: false,
  results: [],
  activeSet: 1
};

const els = {
  screens: document.querySelectorAll(".screen"),
  start: document.querySelector("#start-screen"),
  quiz: document.querySelector("#quiz-screen"),
  result: document.querySelector("#result-screen"),
  counter: document.querySelector("#question-counter"),
  category: document.querySelector("#category-title"),
  score: document.querySelector("#live-score"),
  progress: document.querySelector("#progress-bar"),
  setTitle: document.querySelector("#set-title"),
  type: document.querySelector("#question-type"),
  question: document.querySelector("#question-text"),
  answers: document.querySelector("#answer-area"),
  feedback: document.querySelector("#feedback"),
  check: document.querySelector("#check-btn"),
  next: document.querySelector("#next-btn"),
  retryWrong: document.querySelector("#retry-wrong-btn"),
  reviewList: document.querySelector("#review-list"),
  reviewToggle: document.querySelector("#toggle-review-btn")
};

function currentUi() {
  return state.language === "en" ? uiText.en : uiText.ko;
}

function displayLanguage() {
  return state.language === "en" ? "en" : "ko";
}

function setDisplayName(setId) {
  const meta = setMeta[setId];
  return displayLanguage() === "en" ? meta.en : meta.ko;
}

function shuffle(items) {
  const output = [...items];
  for (let i = output.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}

function randomizeQuestion(question) {
  if (question.type === "match") {
    const indexedChoices = question.choices.map((choice, oldIndex) => ({ choice, oldIndex }));
    const shuffledChoices = shuffle(indexedChoices);
    const newChoiceIndex = new Map(
      shuffledChoices.map((item, index) => [item.oldIndex, index])
    );

    return {
      ...question,
      pairs: shuffle(question.pairs.map(pair => ({
        ...pair,
        answer: newChoiceIndex.get(pair.answer)
      }))),
      choices: shuffledChoices.map(item => ({ ...item.choice }))
    };
  }

  const indexedOptions = question.options.map((option, oldIndex) => ({ option, oldIndex }));
  const shuffledOptions = shuffle(indexedOptions);
  const newOptionIndex = new Map(
    shuffledOptions.map((item, index) => [item.oldIndex, index])
  );

  return {
    ...question,
    options: shuffledOptions.map(item => [...item.option]),
    answer: question.answer.map(oldIndex => newOptionIndex.get(oldIndex))
  };
}

function prepareQuiz(questions) {
  return shuffle(questions).map(randomizeQuestion);
}

function getQuizSet(setId) {
  const sets = {
    1: MODULE_1_QUESTIONS,
    2: MODULE_2_QUESTIONS,
    3: MODULE_3_QUESTIONS,
    4: MODULE_4_QUESTIONS,
    6: QUIZ_DATA_APPLIED
  };
  return Number(setId) === 5 ? shuffle(ALL_SOURCE_QUESTIONS).slice(0, 50) : (sets[Number(setId)] || QUIZ_DATA);
}

function applyStaticTranslations() {
  const language = displayLanguage();
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = dictionary[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    element.innerHTML = dictionary[element.dataset.i18nHtml];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    element.setAttribute("aria-label", dictionary[element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-set-title]").forEach(element => {
    element.textContent = language === "en"
      ? setMeta[element.dataset.setTitle].en
      : setMeta[element.dataset.setTitle].ko;
  });
  document.querySelectorAll("[data-set-description]").forEach(element => {
    const meta = setMeta[element.dataset.setDescription];
    element.textContent = language === "en" ? meta.enDesc : meta.koDesc;
  });
  els.reviewToggle.textContent = dictionary === translations.en ? uiText.en.expand : uiText.ko.expand;
}

function showScreen(screen) {
  els.screens.forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz(questions, setId = state.activeSet) {
  state.questions = prepareQuiz(questions);
  state.activeSet = Number(setId);
  state.index = 0;
  state.score = 0;
  state.selected = [];
  state.checked = false;
  state.results = [];
  showScreen(els.quiz);
  renderQuestion();
}

function bilingual(en, ko, enClass = "question-en", koClass = "question-ko") {
  if (state.language === "en") return `<div class="${enClass}">${en}</div>`;
  if (state.language === "ko") return `<div class="${enClass}">${ko}</div>`;
  return `<div class="${enClass}">${en}</div><div class="${koClass}">${ko}</div>`;
}

function renderQuestion() {
  const question = state.questions[state.index];
  const ui = currentUi();
  state.selected = question.type === "match" ? Array(question.pairs.length).fill("") : [];
  state.checked = false;

  els.counter.textContent = `QUESTION ${String(state.index + 1).padStart(2, "0")} / ${String(state.questions.length).padStart(2, "0")}`;
  els.setTitle.textContent = `${setDisplayName(state.activeSet)} · ${setMeta[state.activeSet].subtitle}`;
  els.category.textContent = question.category;
  els.score.textContent = state.score;
  els.progress.style.width = `${(state.index / state.questions.length) * 100}%`;
  els.type.textContent = question.type === "multi" ? ui.multi(question.count) : ui[question.type];
  els.question.innerHTML = bilingual(question.en, question.ko);
  els.feedback.className = "feedback";
  els.feedback.innerHTML = "";
  els.check.classList.remove("hidden");
  els.next.classList.add("hidden");
  els.check.disabled = true;
  els.check.textContent = ui.check;

  if (question.type === "match") renderMatching(question);
  else renderOptions(question);
}

function renderOptions(question) {
  els.answers.className = "answer-list";
  els.answers.innerHTML = question.options.map((option, index) => `
    <button class="answer-option" data-index="${index}" type="button">
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${bilingual(option[0], option[1], "answer-en", "answer-ko")}</span>
    </button>
  `).join("");
  els.answers.querySelectorAll(".answer-option").forEach(button => {
    button.addEventListener("click", () => selectOption(Number(button.dataset.index), question));
  });
}

function selectOption(index, question) {
  if (state.checked) return;
  if (question.type === "single") state.selected = [index];
  else if (state.selected.includes(index)) state.selected = state.selected.filter(item => item !== index);
  else if (state.selected.length < question.count) state.selected.push(index);

  els.answers.querySelectorAll(".answer-option").forEach((button, buttonIndex) => {
    button.classList.toggle("selected", state.selected.includes(buttonIndex));
  });
  els.check.disabled = question.type === "multi"
    ? state.selected.length !== question.count
    : state.selected.length !== 1;
}

function renderMatching(question) {
  const ui = currentUi();
  els.answers.className = "answer-list match-list";
  els.answers.innerHTML = question.pairs.map((pair, rowIndex) => `
    <div class="match-row" data-row="${rowIndex}">
      <div class="match-term">${bilingual(pair.en, pair.ko, "answer-en", "answer-ko")}</div>
      <div class="match-arrow">→</div>
      <select class="match-select" aria-label="${pair.en}">
        <option value="">${ui.select}</option>
        ${question.choices.map((choice, choiceIndex) => `
          <option value="${choiceIndex}">${state.language === "ko" ? choice.ko : choice.en}</option>
        `).join("")}
      </select>
    </div>
  `).join("");
  els.answers.querySelectorAll(".match-select").forEach((select, rowIndex) => {
    select.addEventListener("change", () => {
      state.selected[rowIndex] = select.value;
      els.check.disabled = state.selected.some(value => value === "");
    });
  });
}

function normalize(values) {
  return values.map(Number).sort((a, b) => a - b);
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function checkAnswer() {
  const question = state.questions[state.index];
  let isCorrect;
  if (question.type === "match") {
    isCorrect = question.pairs.every((pair, index) => Number(state.selected[index]) === pair.answer);
    els.answers.querySelectorAll(".match-row").forEach((row, index) => {
      row.classList.add(Number(state.selected[index]) === question.pairs[index].answer ? "correct" : "wrong");
      row.querySelector("select").disabled = true;
    });
  } else {
    isCorrect = arraysEqual(normalize(state.selected), normalize(question.answer));
    els.answers.querySelectorAll(".answer-option").forEach((button, index) => {
      button.disabled = true;
      if (question.answer.includes(index)) button.classList.add("correct");
      if (state.selected.includes(index) && !question.answer.includes(index)) button.classList.add("wrong");
    });
  }

  state.checked = true;
  if (isCorrect) state.score += 1;
  state.results.push({ question, isCorrect, selected: [...state.selected] });
  renderFeedback(question, isCorrect);
  els.score.textContent = state.score;
  els.progress.style.width = `${((state.index + 1) / state.questions.length) * 100}%`;
  els.check.classList.add("hidden");
  els.next.classList.remove("hidden");
  els.next.innerHTML = state.index === state.questions.length - 1
    ? currentUi().finish
    : `${currentUi().next} <span>→</span>`;
}

function renderFeedback(question, isCorrect) {
  const ui = currentUi();
  const explanation = state.language === "en" ? question.expEn : question.expKo;
  const alternate = state.language === "both" ? `<p><strong>English:</strong> ${question.expEn}</p>` : "";
  const memory = state.language === "en" ? "" : `<p class="memory-tip"><strong>${ui.memory}:</strong> ${question.tip}</p>`;
  els.feedback.className = `feedback show ${isCorrect ? "success" : "error"}`;
  els.feedback.innerHTML = `
    <h3 class="feedback-title">${isCorrect ? ui.correct : ui.incorrect}</h3>
    <p><strong>${ui.explanation}:</strong> ${explanation}</p>
    ${alternate}${memory}
  `;
}

function refreshCurrentLanguage() {
  const question = state.questions[state.index];
  const ui = currentUi();
  els.setTitle.textContent = `${setDisplayName(state.activeSet)} · ${setMeta[state.activeSet].subtitle}`;
  els.type.textContent = question.type === "multi" ? ui.multi(question.count) : ui[question.type];
  els.question.innerHTML = bilingual(question.en, question.ko);
  els.check.textContent = ui.check;
  els.next.innerHTML = state.index === state.questions.length - 1 ? ui.finish : `${ui.next} <span>→</span>`;

  if (question.type === "match") {
    els.answers.querySelectorAll(".match-row").forEach((row, rowIndex) => {
      const pair = question.pairs[rowIndex];
      row.querySelector(".match-term").innerHTML = bilingual(pair.en, pair.ko, "answer-en", "answer-ko");
      [...row.querySelector("select").options].forEach((option, optionIndex) => {
        if (optionIndex === 0) option.textContent = ui.select;
        else {
          const choice = question.choices[optionIndex - 1];
          option.textContent = state.language === "ko" ? choice.ko : choice.en;
        }
      });
    });
  } else {
    els.answers.querySelectorAll(".answer-option").forEach((button, index) => {
      button.querySelector("span:last-child").innerHTML =
        bilingual(question.options[index][0], question.options[index][1], "answer-en", "answer-ko");
    });
  }
  if (state.checked) renderFeedback(question, state.results[state.results.length - 1].isCorrect);
}

function nextQuestion() {
  if (state.index < state.questions.length - 1) {
    state.index += 1;
    renderQuestion();
  } else renderResults();
}

function renderResults() {
  const ui = currentUi();
  const total = state.results.length;
  const wrong = total - state.score;
  const percent = Math.round((state.score / total) * 100);
  const title = percent >= 90 ? ui.resultExcellent : percent >= 70 ? ui.resultGood : ui.resultReview;

  document.querySelector("#result-percent").textContent = `${percent}%`;
  document.querySelector("#result-ring").style.background = `conic-gradient(var(--blue) ${percent}%, #ddd ${percent}%)`;
  document.querySelector("#result-title").textContent = title;
  document.querySelector("#result-summary").textContent = ui.summary(setDisplayName(state.activeSet), total, state.score, wrong);
  document.querySelector("#correct-stat").textContent = state.score;
  document.querySelector("#wrong-stat").textContent = wrong;
  document.querySelector("#total-stat").textContent = total;
  els.retryWrong.disabled = wrong === 0;
  els.retryWrong.textContent = wrong === 0 ? ui.noWrong : ui.retryWrong(wrong);

  els.reviewList.innerHTML = state.results.map(result => {
    const questionText = state.language === "en" ? result.question.en : result.question.ko;
    const explanation = state.language === "en" ? result.question.expEn : result.question.expKo;
    const memory = state.language === "en" ? "" : `<p><strong>${ui.memory}:</strong> ${result.question.tip}</p>`;
    return `
      <article class="review-item">
        <button class="review-button" type="button">
          <span class="review-status ${result.isCorrect ? "ok" : "no"}">${result.isCorrect ? "✓" : "×"}</span>
          <p>${result.question.id}. ${questionText}</p>
          <small>${result.question.category}</small>
        </button>
        <div class="review-detail">
          <strong>${result.isCorrect ? ui.correctLabel : ui.wrongLabel}</strong>
          <p>${explanation}</p>${memory}
        </div>
      </article>
    `;
  }).join("");
  els.reviewList.querySelectorAll(".review-button").forEach(button => {
    button.addEventListener("click", () => button.parentElement.classList.toggle("open"));
  });
  showScreen(els.result);
}

document.querySelectorAll(".set-start-btn").forEach(button => {
  button.addEventListener("click", () => {
    const setId = Number(button.dataset.set);
    startQuiz(getQuizSet(setId), setId);
  });
});

document.querySelectorAll(".set-quick-btn").forEach(button => {
  button.addEventListener("click", () => {
    const setId = Number(button.dataset.set);
    startQuiz(shuffle(getQuizSet(setId)).slice(0, 10), setId);
  });
});

els.check.addEventListener("click", checkAnswer);
els.next.addEventListener("click", nextQuestion);
document.querySelector("#restart-btn").addEventListener("click", () => startQuiz(getQuizSet(state.activeSet), state.activeSet));
els.retryWrong.addEventListener("click", () => {
  const wrongQuestions = state.results.filter(result => !result.isCorrect).map(result => result.question);
  if (wrongQuestions.length) startQuiz(wrongQuestions, state.activeSet);
});
document.querySelector("#quit-btn").addEventListener("click", () => {
  if (window.confirm(currentUi().exitConfirm)) showScreen(els.start);
});
els.reviewToggle.addEventListener("click", event => {
  const items = [...els.reviewList.querySelectorAll(".review-item")];
  const shouldOpen = items.some(item => !item.classList.contains("open"));
  items.forEach(item => item.classList.toggle("open", shouldOpen));
  event.currentTarget.textContent = shouldOpen ? currentUi().collapse : currentUi().expand;
});

document.querySelectorAll(".lang-btn").forEach(button => {
  button.addEventListener("click", () => {
    state.language = button.dataset.lang;
    document.querySelectorAll(".lang-btn").forEach(item => item.classList.toggle("active", item === button));
    applyStaticTranslations();
    if (els.quiz.classList.contains("active")) refreshCurrentLanguage();
    if (els.result.classList.contains("active")) renderResults();
  });
});

document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  showScreen(els.start);
});

document.querySelectorAll(".lang-btn").forEach(button => {
  button.classList.toggle("active", button.dataset.lang === state.language);
});
applyStaticTranslations();
