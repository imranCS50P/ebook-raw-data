// Modern Tech Engineering Mastery — Interactive Learning Path Engine
// Features: Sequential 80% chapter unlocking, 7-part teaching blocks,
// bilingual English/Roman Urdu toggle without progress reset, 3 themes,
// persistent localStorage progress, animated SVG diagrams, and assessments.

(function () {
  "use strict";

  const STORAGE_KEY = "tech_mastery_learning_state_v1";
  const PASS_THRESHOLD = 80;

  const DATA = window.EBOOK_CURRICULUM;
  const I18N = window.I18N;
  const DIAGRAMS = window.DIAGRAMS;

  const DOMAINS = DATA.domains;
  const CHAPTERS = DATA.chapters;
  const TOTAL_CHAPTERS = CHAPTERS.length;
  const TOTAL_SECTIONS = CHAPTERS.reduce((sum, c) => sum + c.sections.length, 0);

  function defaultState() {
    return {
      lang: "en",
      theme: "light",
      unlockedMaxIndex: 0,
      currentChapterIndex: 0,
      currentView: "topic", // "topic" | "quiz"
      currentTopicIndex: 0,
      completedSections: {},
      quickCheckAnswers: {},
      passedChapters: {},
      quizDrafts: {},
      lastQuizResult: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors gracefully
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rich(str) {
    return esc(str).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function pick(obj, enKey, urKey) {
    return state.lang === "ur" ? (obj[urKey] || obj[enKey] || "") : (obj[enKey] || "");
  }

  // Inline SVG icons
  const ICON = {
    lock: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    book: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    spark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
    layers: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    diagram: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4a2 2 0 0 1 2 2V14"/></svg>',
    bulb: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/></svg>',
    tag: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    quiz: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    document.getElementById("toastText").textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme].seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-theme") === theme);
    });
    saveState();
  }

  function applyLangUI() {
    document.documentElement.setAttribute("lang", state.lang === "ur" ? "en" : "en");
    document.getElementById("brandTitle").textContent = t("brandTitle");
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langEnBtn").textContent = t("langEn");
    document.getElementById("langUrBtn").textContent = t("langUr");
    document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
    document.getElementById("langUrBtn").classList.toggle("active", state.lang === "ur");

    document.querySelector('#themeLightBtn .theme-label').textContent = t("themeLight");
    document.querySelector('#themeBalancedBtn .theme-label').textContent = t("themeBalanced");
    document.querySelector('#themeDarkBtn .theme-label').textContent = t("themeDark");

    document.getElementById("resetOpenBtn").setAttribute("title", t("resetProgress"));
    document.getElementById("resetModalTitle").textContent = t("resetTitle");
    document.getElementById("resetModalBody").textContent = t("resetBody");
    document.getElementById("resetCancelBtn").textContent = t("cancel");
    document.getElementById("resetConfirmBtn").textContent = t("confirmReset");

    document.getElementById("overallLabel").textContent = t("overallProgress");
    document.getElementById("chaptersStatLabel").textContent = t("chaptersLabel");
    document.getElementById("topicsStatLabel").textContent = t("topicsLabel");
    document.getElementById("sidebarHeadingLabel").textContent = t("learningPath");
  }

  function getChapterStatus(idx) {
    const ch = CHAPTERS[idx];
    if (state.passedChapters[ch.id]) return "completed";
    if (idx === state.currentChapterIndex && idx <= state.unlockedMaxIndex) return "current";
    if (idx <= state.unlockedMaxIndex) return "upcoming";
    return "locked";
  }

  function renderTopTimeline() {
    const passedCount = Object.keys(state.passedChapters).length;
    const completedSecCount = Object.keys(state.completedSections).length;
    const overallPct = Math.round(((passedCount * 0.65) / TOTAL_CHAPTERS + (completedSecCount * 0.35) / TOTAL_SECTIONS) * 100);

    document.getElementById("overallProgressFill").style.width = overallPct + "%";
    document.getElementById("overallProgressFill").classList.toggle("success", passedCount === TOTAL_CHAPTERS);
    document.getElementById("overallProgressBarWrap").setAttribute("aria-valuenow", String(overallPct));
    document.getElementById("overallPercent").textContent = overallPct + "%";
    document.getElementById("chaptersStatVal").textContent = `${passedCount}/${TOTAL_CHAPTERS}`;
    document.getElementById("topicsStatVal").textContent = `${completedSecCount}/${TOTAL_SECTIONS}`;
    document.getElementById("sidebarUnlockedCount").textContent = `${Math.min(state.unlockedMaxIndex + 1, TOTAL_CHAPTERS)}/${TOTAL_CHAPTERS}`;

    const timeline = document.getElementById("timelineDomains");
    let html = "";
    DOMAINS.forEach((d, dIdx) => {
      const chs = d.chapter_ids.map((id) => CHAPTERS.find((c) => c.id === id));
      const allDone = chs.every((c) => state.passedChapters[c.id]);
      const anyCurrent = chs.some((c) => c.index === state.currentChapterIndex);
      const anyUnlocked = chs.some((c) => c.index <= state.unlockedMaxIndex);

      let cls = "domain-node";
      if (allDone) cls += " completed";
      else if (anyCurrent) cls += " current";
      else if (!anyUnlocked) cls += " locked";

      const shortTitle = pick(d, "title_en", "title_ur").split("&")[0].trim();
      const doneInDomain = chs.filter((c) => state.passedChapters[c.id]).length;

      html += `<div class="${cls}" role="listitem" title="${esc(pick(d, "title_en", "title_ur"))} (${doneInDomain}/${chs.length})">
        <span class="domain-dot"></span>
        <span>${d.id}</span>
        <span style="font-weight:500; opacity:0.85;">${doneInDomain}/${chs.length}</span>
      </div>`;

      if (dIdx < DOMAINS.length - 1) {
        html += `<div class="domain-connector ${allDone ? "done" : ""}"></div>`;
      }
    });
    timeline.innerHTML = html;
  }

  function renderSidebar() {
    const nav = document.getElementById("chapterNav");
    let html = "";
    DOMAINS.forEach((d) => {
      const chs = d.chapter_ids.map((id) => CHAPTERS.find((c) => c.id === id));
      const doneCount = chs.filter((c) => state.passedChapters[c.id]).length;
      html += `<div class="domain-group">
        <div class="domain-group-header">
          <span>${esc(d.id)}: ${esc(pick(d, "title_en", "title_ur"))}</span>
          <span style="font-family:var(--font-mono); font-size:0.68rem; opacity:0.75;">${doneCount}/${chs.length}</span>
        </div>
        <div class="chapter-list">`;

      chs.forEach((ch) => {
        const isPassed = !!state.passedChapters[ch.id];
        const isLocked = ch.index > state.unlockedMaxIndex;
        const isActive = ch.index === state.currentChapterIndex;
        let cls = "chapter-item";
        if (isActive) cls += " active";
        if (isPassed) cls += " completed";
        if (isLocked) cls += " locked";

        const iconInner = isPassed
          ? ICON.check
          : isLocked
          ? ICON.lock
          : ch.index + 1;

        const scoreBadge = isPassed
          ? `<span class="ch-score-badge">${state.passedChapters[ch.id].bestScore}%</span>`
          : "";

        html += `<button type="button" class="${cls}" data-ch-index="${ch.index}" aria-disabled="${isLocked ? "true" : "false"}">
          <span class="ch-status-icon">${iconInner}</span>
          <span class="ch-meta">
            <span class="ch-id-line">
              <span>${esc(ch.id)}</span>
              ${scoreBadge}
            </span>
            <span class="ch-title-text">${esc(pick(ch, "title_en", "title_ur"))}</span>
          </span>
        </button>`;
      });

      html += `</div></div>`;
    });

    nav.innerHTML = html;

    nav.querySelectorAll(".chapter-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-ch-index"));
        if (idx > state.unlockedMaxIndex) {
          const prev = CHAPTERS[idx - 1];
          showToast(`${t("lockedToast")} ${prev.id} (${pick(prev, "title_en", "title_ur")})`);
          return;
        }
        state.currentChapterIndex = idx;
        state.currentTopicIndex = 0;
        state.currentView = "topic";
        saveState();
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderChapterHero(ch) {
    const chSections = ch.sections;
    const chDone = chSections.filter((s) => state.completedSections[s.id]).length;
    const chPct = Math.round((chDone / chSections.length) * 100);
    const passed = state.passedChapters[ch.id];
    const objectives = state.lang === "ur" ? ch.objectives_ur : ch.objectives_en;

    const statusBadge = passed
      ? `<span class="badge badge-success">${ICON.check} ${t("statusCompleted")} · ${passed.bestScore}%</span>`
      : `<span class="badge badge-accent">${t("statusCurrent")} · ${t("minPassBadge")}</span>`;

    return `<section class="chapter-hero">
      <div class="breadcrumb-row">
        <span>${esc(ch.domain_id)}</span>
        <span>›</span>
        <span>${esc(ch.module_id)}</span>
        <span>›</span>
        <span>${t("chapterLabel")} ${ch.index + 1} ${t("of")} ${TOTAL_CHAPTERS}</span>
        ${statusBadge}
      </div>
      <h1 class="chapter-title">${esc(pick(ch, "title_en", "title_ur"))}</h1>
      <p class="chapter-subtitle">${esc(pick(ch, "lp_goal_en", "lp_goal_ur"))}</p>

      <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.06em;">
        ${t("overviewHeading")} · <span style="font-weight:500; text-transform:none;">${t("personaLabel")}: ${esc(ch.persona)}</span>
      </div>
      <div class="objectives-grid">
        ${objectives
          .map(
            (obj) => `<div class="objective-item">
              <span class="objective-check">${ICON.check}</span>
              <span>${esc(obj)}</span>
            </div>`
          )
          .join("")}
      </div>

      <div class="chapter-progress-row">
        <div class="chapter-progress-bar-wrap">
          <span style="font-size:0.8rem; font-weight:600; color:var(--text-secondary); white-space:nowrap;">${t("topicProgress")}: ${chDone}/${chSections.length}</span>
          <div class="progress-track">
            <div class="progress-fill ${chDone === chSections.length ? "success" : ""}" style="width:${chPct}%;"></div>
          </div>
        </div>
        <button id="heroAssessmentBtn" type="button" class="btn ${passed ? "btn-secondary" : "btn-primary"}">
          ${ICON.quiz} ${passed ? `${t("takeAssessment")} (${t("bestScore")}: ${passed.bestScore}%)` : t("startAssessment")}
        </button>
      </div>
    </section>`;
  }

  function renderTopicTabs(ch) {
    let html = `<div class="topic-tabs" role="tablist">`;
    ch.sections.forEach((sec, idx) => {
      const active = state.currentView === "topic" && state.currentTopicIndex === idx;
      const done = !!state.completedSections[sec.id];
      html += `<button type="button" class="topic-tab ${active ? "active" : ""} ${done ? "done" : ""}" data-topic-idx="${idx}" role="tab" aria-selected="${active}">
        <span>${done ? ICON.check : idx + 1}</span>
        <span>${esc(sec.id)}</span>
      </button>`;
    });

    const quizActive = state.currentView === "quiz";
    const quizPassed = !!state.passedChapters[ch.id];
    html += `<button type="button" class="topic-tab quiz-tab ${quizActive ? "active" : ""} ${quizPassed ? "done" : ""}" id="tabQuizBtn" role="tab" aria-selected="${quizActive}">
      <span>${quizPassed ? ICON.check : ICON.quiz}</span>
      <span>${t("takeAssessmentShort")}</span>
    </button></div>`;
    return html;
  }

  function renderLesson(ch) {
    const sec = ch.sections[state.currentTopicIndex];
    const isDone = !!state.completedSections[sec.id];
    const isEssential = sec.priority === "Essential";
    const examples = state.lang === "ur" ? sec.examples_ur : sec.examples_en;
    const qc = sec.quick_check;
    const qcSaved = state.quickCheckAnswers[sec.id];
    const qcOpts = state.lang === "ur" ? qc.options_ur : qc.options_en;
    const qcQ = state.lang === "ur" ? qc.question_ur : qc.question_en;
    const qcExp = state.lang === "ur" ? qc.explanation_ur : qc.explanation_en;

    const whyText =
      state.lang === "ur"
        ? `Yeh topic "${sec.title_ur}" ${isEssential ? "core engineering foundation" : "advanced specialization"} ka hissa hai. Is se ${
            sec.domain_connections && sec.domain_connections.length
              ? sec.domain_connections.slice(0, 2).join(" aur ")
              : "modern software systems"
          } ko samajhna aur debug karna bohat aasaan ho jata hai.`
        : `This topic is part of the ${isEssential ? "essential engineering foundation" : "advanced specialization path"}. Mastering it prepares you directly for ${
            sec.domain_connections && sec.domain_connections.length
              ? sec.domain_connections.slice(0, 2).join(" and ")
              : "real-world production systems"
          }.`;

    const hasPrev = state.currentTopicIndex > 0;
    const hasNext = state.currentTopicIndex < ch.sections.length - 1;

    return `<article class="lesson-card view-enter">
      <div class="lesson-header">
        <div>
          <div class="lesson-id">${esc(sec.id)} · ${t("topicProgress")} ${state.currentTopicIndex + 1} ${t("of")} ${ch.sections.length}</div>
          <h2 class="lesson-title">${esc(pick(sec, "title_en", "title_ur"))}</h2>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
          <span class="badge ${isEssential ? "badge-accent" : "badge-warning"}">
            ${isEssential ? t("essentialBadge") : t("optionalBadge")}
          </span>
          ${isDone ? `<span class="badge badge-success">${ICON.check} ${t("lessonCompleted")}</span>` : ""}
        </div>
      </div>

      <!-- 1. Simple Introduction -->
      <div class="teaching-block">
        <h3 class="block-heading">${ICON.book} ${t("simpleIntro")}</h3>
        <p class="explanation-prose">${rich(pick(sec, "explanation_en", "explanation_ur"))}</p>
      </div>

      <!-- 2. Why It Matters -->
      <div class="teaching-block">
        <h3 class="block-heading">${ICON.spark} ${t("whyItMatters")}</h3>
        <div class="why-box">${rich(whyText)}</div>
      </div>

      <!-- 3. How It Works (Step-by-Step) -->
      ${
        sec.subtopics && sec.subtopics.length
          ? `<div class="teaching-block">
              <h3 class="block-heading">${ICON.layers} ${t("howItWorks")}</h3>
              <div class="steps-list">
                ${sec.subtopics
                  .map(
                    (st, i) => `<div class="step-card">
                      <span class="step-num">${i + 1}</span>
                      <span class="step-text">${esc(st)}</span>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <!-- 4. Visual Learning (Animated SVG Diagram) -->
      <div class="teaching-block">
        <h3 class="block-heading">${ICON.diagram} ${t("visualLearning")}</h3>
        ${DIAGRAMS.renderForSection(sec, ch, state.lang)}
      </div>

      <!-- 5. Real-World Examples -->
      ${
        examples && examples.length
          ? `<div class="teaching-block">
              <h3 class="block-heading">${ICON.bulb} ${t("realWorldExamples")}</h3>
              <div class="examples-list">
                ${examples
                  .map(
                    (ex, i) => `<div class="example-item">
                      <span class="example-badge">${t("exampleTag")} ${i + 1}</span>
                      <span>${rich(ex)}</span>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <!-- 6. Key Terminology -->
      ${
        sec.key_terminology && sec.key_terminology.length
          ? `<div class="teaching-block">
              <h3 class="block-heading">${ICON.tag} ${t("keyTerminology")}</h3>
              <div class="terms-grid">
                ${sec.key_terminology
                  .map(
                    (kt) => `<div class="term-card">
                      <div class="term-word">${esc(kt.term)}</div>
                      <div class="term-def">${rich(pick(kt, "def_en", "def_ur"))}</div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <!-- 7. Quick Knowledge Check -->
      <div class="teaching-block">
        <h3 class="block-heading">${ICON.quiz} ${t("quickCheck")}</h3>
        <div class="check-box" id="quickCheckBox">
          <div class="check-question">${esc(qcQ)}</div>
          <div class="options-stack">
            ${qcOpts
              .map((opt, oi) => {
                let cls = "option-btn";
                if (qcSaved !== undefined) {
                  if (oi === qc.answer) cls += " correct";
                  else if (oi === qcSaved.selected && !qcSaved.correct) cls += " incorrect";
                }
                const letter = String.fromCharCode(65 + oi);
                return `<button type="button" class="${cls}" data-qc-idx="${oi}">
                  <span class="option-key">${letter}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              })
              .join("")}
          </div>
          ${
            qcSaved !== undefined
              ? `<div class="feedback-banner ${qcSaved.correct ? "correct" : "incorrect"}">
                  <strong>${qcSaved.correct ? t("correctMsg") : t("incorrectMsg")}</strong>
                  <div style="margin-top:0.35rem;">${esc(qcExp)}</div>
                </div>`
              : ""
          }
        </div>
      </div>

      <!-- Tools, Prerequisites, Further Learning, Connections -->
      <div class="meta-details-grid">
        ${
          sec.tools && sec.tools.length
            ? `<div class="meta-col">
                <h4>${t("toolsLabel")}</h4>
                <div class="chip-row">${sec.tools.map((tl) => `<span class="chip">${esc(tl)}</span>`).join("")}</div>
              </div>`
            : ""
        }
        ${
          sec.prerequisites && sec.prerequisites.length
            ? `<div class="meta-col">
                <h4>${t("prereqLabel")}</h4>
                <ul class="meta-list">${sec.prerequisites.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              </div>`
            : ""
        }
        ${
          sec.further_learning && sec.further_learning.length
            ? `<div class="meta-col">
                <h4>${t("furtherLabel")}</h4>
                <ul class="meta-list">${sec.further_learning.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
              </div>`
            : ""
        }
        ${
          sec.domain_connections && sec.domain_connections.length
            ? `<div class="meta-col">
                <h4>${t("connectionsLabel")}</h4>
                <ul class="meta-list">${sec.domain_connections.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
              </div>`
            : ""
        }
      </div>

      <!-- Lesson Navigation Bar -->
      <div class="lesson-nav-bar">
        <button id="prevTopicBtn" type="button" class="btn btn-secondary" ${hasPrev ? "" : "disabled"}>
          ← ${t("prevTopic")}
        </button>

        <div class="nav-center">
          <button id="markCompleteBtn" type="button" class="btn ${isDone ? "btn-success" : "btn-secondary"}">
            ${ICON.check} ${isDone ? t("lessonCompleted") : t("markComplete")}
          </button>
        </div>

        ${
          hasNext
            ? `<button id="nextTopicBtn" type="button" class="btn btn-primary">${t("nextTopic")} →</button>`
            : `<button id="goAssessmentBtn" type="button" class="btn btn-primary">${t("startAssessment")}</button>`
        }
      </div>
    </article>`;
  }

  function renderQuiz(ch) {
    const draft = state.quizDrafts[ch.id] || {};
    const result = state.lastQuizResult[ch.id];
    const isLastChapter = ch.index === TOTAL_CHAPTERS - 1;
    const isPassedEver = !!state.passedChapters[ch.id];

    let resultBanner = "";
    if (result) {
      resultBanner = `<div class="quiz-result-hero ${result.passed ? "passed" : "failed"}">
        <div style="display:flex; align-items:center; gap:1.25rem; flex:1; min-width:240px;">
          <div class="score-circle">
            <span>${result.scorePct}%</span>
            <small>${result.correctCount}/${result.total}</small>
          </div>
          <div>
            <h2 style="font-size:1.35rem; margin-bottom:0.35rem;">${result.passed ? t("passedHeading") : t("failedHeading")}</h2>
            <p style="font-size:0.92rem; color:var(--text-secondary); margin:0;">${result.passed ? (isLastChapter ? t("courseCompleteSub") : t("passedSub")) : t("failedSub")}</p>
          </div>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          ${
            result.passed && !isLastChapter
              ? `<button id="nextChapterBtn" type="button" class="btn btn-success">${t("nextChapterBtn")}</button>`
              : ""
          }
          <button id="retakeQuizBtn" type="button" class="btn btn-secondary">${t("retakeBtn")}</button>
          <button id="reviewChapterBtn" type="button" class="btn btn-secondary">${t("reviewChapterBtn")}</button>
        </div>
      </div>`;
    }

    const questionsHtml = ch.quiz
      .map((q, qi) => {
        const opts = state.lang === "ur" ? q.options_ur : q.options_en;
        const qText = state.lang === "ur" ? q.question_ur : q.question_en;
        const expText = state.lang === "ur" ? q.explanation_ur : q.explanation_en;
        const chosen = result ? result.answers[qi] : draft[qi];
        const isCorrect = result && chosen === q.answer;

        return `<div class="quiz-question-card">
          <div class="quiz-q-header">
            <span>${t("questionWord")} ${qi + 1} ${t("of")} ${ch.quiz.length}</span>
            ${
              result
                ? `<span class="badge ${isCorrect ? "badge-success" : "badge-warning"}">${isCorrect ? t("correctMsg") : t("incorrectMsg").split("—")[0]}</span>`
                : ""
            }
          </div>
          <div class="check-question">${esc(qText)}</div>
          <div class="options-stack">
            ${opts
              .map((opt, oi) => {
                let cls = "option-btn";
                if (result) {
                  if (oi === q.answer) cls += " correct";
                  else if (oi === chosen && oi !== q.answer) cls += " incorrect";
                } else if (chosen === oi) {
                  cls += " selected";
                }
                const letter = String.fromCharCode(65 + oi);
                return `<button type="button" class="${cls}" data-quiz-q="${qi}" data-quiz-opt="${oi}" ${result ? "disabled" : ""}>
                  <span class="option-key">${letter}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              })
              .join("")}
          </div>
          ${
            result
              ? `<div class="feedback-banner ${isCorrect ? "correct" : "incorrect"}">
                  <strong>${isCorrect ? t("correctMsg") : t("incorrectMsg")}</strong>
                  <div style="margin-top:0.3rem;">${esc(expText)}</div>
                </div>`
              : ""
          }
        </div>`;
      })
      .join("");

    return `<section class="view-enter">
      <div class="lesson-card" style="margin-bottom:1.25rem; padding:1.5rem 1.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
          <div>
            <div class="lesson-id">${esc(ch.id)} · ${t("takeAssessment")}</div>
            <h2 class="lesson-title">${t("quizTitle")}</h2>
            <p style="color:var(--text-secondary); margin-top:0.35rem; font-size:0.93rem;">${t("quizSubtitle")}</p>
          </div>
          <span class="badge ${isPassedEver ? "badge-success" : "badge-warning"}">${
      isPassedEver ? `${t("assessmentPassed")} · ${state.passedChapters[ch.id].bestScore}%` : t("minPassBadge")
    }</span>
        </div>
        ${isPassedEver && !result ? `<p style="font-size:0.84rem; color:var(--success); margin-top:0.65rem;">${t("alreadyCompletedHint")}</p>` : ""}
      </div>

      ${resultBanner}
      ${questionsHtml}

      ${
        !result
          ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
              <button id="reviewChapterBottomBtn" type="button" class="btn btn-secondary">← ${t("reviewChapterBtn")}</button>
              <button id="submitQuizBtn" type="button" class="btn btn-primary">${t("submitQuiz")}</button>
            </div>`
          : ""
      }
    </section>`;
  }

  function renderMainContent() {
    const ch = CHAPTERS[state.currentChapterIndex];
    const container = document.getElementById("contentContainer");
    const html =
      renderChapterHero(ch) +
      renderTopicTabs(ch) +
      (state.currentView === "quiz" ? renderQuiz(ch) : renderLesson(ch));

    container.innerHTML = html;
    bindMainEvents(ch);
  }

  function bindMainEvents(ch) {
    const heroAssessmentBtn = document.getElementById("heroAssessmentBtn");
    if (heroAssessmentBtn) {
      heroAssessmentBtn.addEventListener("click", () => {
        state.currentView = "quiz";
        saveState();
        renderAll();
      });
    }

    document.querySelectorAll("[data-topic-idx]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.currentView = "topic";
        state.currentTopicIndex = Number(tab.getAttribute("data-topic-idx"));
        saveState();
        renderAll();
      });
    });

    const tabQuizBtn = document.getElementById("tabQuizBtn");
    if (tabQuizBtn) {
      tabQuizBtn.addEventListener("click", () => {
        state.currentView = "quiz";
        saveState();
        renderAll();
      });
    }

    if (state.currentView === "topic") {
      const sec = ch.sections[state.currentTopicIndex];

      document.querySelectorAll("[data-qc-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const selected = Number(btn.getAttribute("data-qc-idx"));
          const correct = selected === sec.quick_check.answer;
          state.quickCheckAnswers[sec.id] = { selected, correct };
          if (correct) {
            state.completedSections[sec.id] = true;
          }
          saveState();
          renderTopTimeline();
          renderMainContent();
        });
      });

      const markBtn = document.getElementById("markCompleteBtn");
      if (markBtn) {
        markBtn.addEventListener("click", () => {
          if (state.completedSections[sec.id]) {
            delete state.completedSections[sec.id];
          } else {
            state.completedSections[sec.id] = true;
          }
          saveState();
          renderTopTimeline();
          renderMainContent();
        });
      }

      const prevBtn = document.getElementById("prevTopicBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (state.currentTopicIndex > 0) {
            state.currentTopicIndex -= 1;
            saveState();
            renderAll();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }

      const nextBtn = document.getElementById("nextTopicBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          state.completedSections[sec.id] = true;
          state.currentTopicIndex += 1;
          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      const goAssessmentBtn = document.getElementById("goAssessmentBtn");
      if (goAssessmentBtn) {
        goAssessmentBtn.addEventListener("click", () => {
          state.completedSections[sec.id] = true;
          state.currentView = "quiz";
          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    } else {
      // Quiz events
      document.querySelectorAll("[data-quiz-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.getAttribute("data-quiz-q"));
          const oi = Number(btn.getAttribute("data-quiz-opt"));
          if (!state.quizDrafts[ch.id]) state.quizDrafts[ch.id] = {};
          state.quizDrafts[ch.id][qi] = oi;
          saveState();
          renderMainContent();
        });
      });

      const submitBtn = document.getElementById("submitQuizBtn");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          const draft = state.quizDrafts[ch.id] || {};
          const total = ch.quiz.length;
          if (Object.keys(draft).length < total) {
            showToast(t("answerAllNotice"));
            return;
          }
          let correctCount = 0;
          const answers = [];
          ch.quiz.forEach((q, qi) => {
            const ans = draft[qi];
            answers.push(ans);
            if (ans === q.answer) correctCount += 1;
          });
          const scorePct = Math.round((correctCount / total) * 100);
          const passed = scorePct >= PASS_THRESHOLD;

          state.lastQuizResult[ch.id] = { scorePct, correctCount, total, passed, answers };

          if (passed) {
            const prevBest = state.passedChapters[ch.id] ? state.passedChapters[ch.id].bestScore : 0;
            state.passedChapters[ch.id] = {
              bestScore: Math.max(prevBest, scorePct),
              passedAt: Date.now()
            };
            // Mark all chapter sections complete on mastery pass
            ch.sections.forEach((s) => {
              state.completedSections[s.id] = true;
            });
            if (ch.index + 1 < TOTAL_CHAPTERS && ch.index + 1 > state.unlockedMaxIndex) {
              state.unlockedMaxIndex = ch.index + 1;
              const nextCh = CHAPTERS[ch.index + 1];
              showToast(`${t("unlockedToast")} ${nextCh.id} — ${pick(nextCh, "title_en", "title_ur")}`);
            }
          }

          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      const retakeBtn = document.getElementById("retakeQuizBtn");
      if (retakeBtn) {
        retakeBtn.addEventListener("click", () => {
          delete state.lastQuizResult[ch.id];
          delete state.quizDrafts[ch.id];
          saveState();
          renderMainContent();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      const reviewBtns = [
        document.getElementById("reviewChapterBtn"),
        document.getElementById("reviewChapterBottomBtn")
      ].filter(Boolean);
      reviewBtns.forEach((b) => {
        b.addEventListener("click", () => {
          state.currentView = "topic";
          state.currentTopicIndex = 0;
          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      const nextChapterBtn = document.getElementById("nextChapterBtn");
      if (nextChapterBtn) {
        nextChapterBtn.addEventListener("click", () => {
          if (ch.index + 1 < TOTAL_CHAPTERS) {
            state.currentChapterIndex = ch.index + 1;
            state.currentTopicIndex = 0;
            state.currentView = "topic";
            saveState();
            renderAll();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }
    }
  }

  function renderAll() {
    applyLangUI();
    renderTopTimeline();
    renderSidebar();
    renderMainContent();
  }

  // Mobile sidebar helpers
  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  // Wire static header & modal controls
  document.getElementById("langEnBtn").addEventListener("click", () => {
    state.lang = "en";
    saveState();
    renderAll();
  });

  document.getElementById("langUrBtn").addEventListener("click", () => {
    state.lang = "ur";
    saveState();
    renderAll();
  });

  document.querySelectorAll("[data-theme].seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme"));
    });
  });

  document.getElementById("mobileMenuBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  // Reset modal
  const resetModal = document.getElementById("resetModal");
  document.getElementById("resetOpenBtn").addEventListener("click", () => {
    resetModal.classList.add("open");
  });
  document.getElementById("resetCancelBtn").addEventListener("click", () => {
    resetModal.classList.remove("open");
  });
  resetModal.addEventListener("click", (e) => {
    if (e.target === resetModal) resetModal.classList.remove("open");
  });
  document.getElementById("resetConfirmBtn").addEventListener("click", () => {
    const keepLang = state.lang;
    const keepTheme = state.theme;
    state = defaultState();
    state.lang = keepLang;
    state.theme = keepTheme;
    saveState();
    resetModal.classList.remove("open");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Boot
  applyTheme(state.theme);
  renderAll();
})();
