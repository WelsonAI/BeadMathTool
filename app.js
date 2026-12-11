    const workspace = document.getElementById("workspace");
    const standStage = document.getElementById("standStage");
    const numberDisplay = document.getElementById("numberDisplay");
    const wordDisplay = document.getElementById("wordDisplay");
    const answerControls = document.getElementById("answerControls");
    const answerBtn = document.getElementById("answerBtn");
    const speakBtn = document.getElementById("speakBtn");
    const languageSelect = document.getElementById("languageSelect");
    const soundToggle = document.getElementById("soundToggle");
    const freeModeBtn = document.getElementById("freeModeBtn");
    const practiceModeBtn = document.getElementById("practiceModeBtn");
    const instructionLine = document.getElementById("instructionLine");
    const practiceFeedback = document.getElementById("practiceFeedback");
    const freeControls = document.getElementById("freeControls");
    const practiceControls = document.getElementById("practiceControls");
    const keyNumberLabel = document.getElementById("keyNumberLabel");
    const keyNumberInput = document.getElementById("keyNumberInput");
    const showNumberBtn = document.getElementById("showNumberBtn");
    const resetBtn = document.getElementById("resetBtn");
    const difficultyLabel = document.getElementById("difficultyLabel");
    const difficultySelect = document.getElementById("difficultySelect");
    const customQuestionInput = document.getElementById("customQuestionInput");
    const newQuestionBtn = document.getElementById("newQuestionBtn");
    const checkAnswerBtn = document.getElementById("checkAnswerBtn");
    const hintBtn = document.getElementById("hintBtn");
    const inputError = document.getElementById("inputError");
    const sources = [...document.querySelectorAll(".source-card")];
    const sourceActions = [...document.querySelectorAll(".source-action")];
    const rodLabels = [...document.querySelectorAll(".rod-label")];
    const rodFocuses = [...document.querySelectorAll(".rod-focus")];

    const rods = [
      { value: 100, count: 0, x: 25.0, img: "assets/bead_purple.png", bottomY: 71.5, gapPc: 6.2, gapMobile: 6.2 },
      { value: 10, count: 0, x: 50.1, img: "assets/bead_orange.png", bottomY: 71.5, gapPc: 5.7, gapMobile: 5.7 },
      { value: 1, count: 0, x: 75.0, img: "assets/bead_green.png", bottomY: 71.5, gapPc: 5.2, gapMobile: 5.7 }
    ];

    const languageData = {
      en: { labels: ["hundred", "ten", "one"], words: numberToEnglish, speechLang: "en-US" },
      zh: { labels: ["百", "十", "个"], words: numberToChinese, speechLang: "zh-CN" },
      bm: { labels: ["ratus", "puluh", "sa"], words: numberToMalay, speechLang: "ms-MY" }
    };

    const uiText = {
      en: {
        answer: "Answer",
        reset: "Reset",
        number: "Number",
        show: "Show",
        soundOn: "Sound: On",
        soundOff: "Sound: Off",
        freeMode: "Free",
        practiceMode: "Practice",
        instructionFree: "Add or remove beads to explore place value.",
        instructionPractice: "Build this number with the beads.",
        instructionCustom: "Enter a number to create your own question.",
        difficulty: "Level",
        levels: ["1 digit", "2 digits", "3 digits", "Custom question"],
        newQuestion: "New",
        setQuestion: "Set question",
        customQuestion: "Custom question",
        check: "Check",
        hint: "Hint",
        addBead: "Tap or drag",
        correct: "Correct! Great work!",
        wrong: "Not yet — check the highlighted place values.",
        hintAdd: (count, label) => `Hint: add ${count} ${count === 1 ? "bead" : "beads"} to the ${label} rod.`,
        hintRemove: (count, label) => `Hint: remove ${count} ${count === 1 ? "bead" : "beads"} from the ${label} rod.`,
        error: "Please enter a whole number from 0 to 999.",
        rodFull: "This rod already has 9 beads."
      },
      zh: {
        answer: "答案",
        reset: "重置",
        number: "数字",
        show: "显示",
        soundOn: "音效：开",
        soundOff: "音效：关",
        freeMode: "自由",
        practiceMode: "练习",
        instructionFree: "添加或取下珠子，探索百、十、个位值。",
        instructionPractice: "请用珠子表示这个数字。",
        instructionCustom: "输入数字，自由设置练习题。",
        difficulty: "难度",
        levels: ["1 位数", "2 位数", "3 位数", "自由出题"],
        newQuestion: "新题",
        setQuestion: "设为题目",
        customQuestion: "自由出题",
        check: "检查",
        hint: "提示",
        addBead: "点击或拖动",
        correct: "答对了！做得很好！",
        wrong: "还没正确，请检查高亮的位值。",
        hintAdd: (count, label) => `提示：${label}位还要增加 ${count} 颗珠子。`,
        hintRemove: (count, label) => `提示：${label}位需要取下 ${count} 颗珠子。`,
        error: "请输入 0 到 999 的整数。",
        rodFull: "这一杆已经有 9 颗珠子了。"
      },
      bm: {
        answer: "Jawapan",
        reset: "Mula Semula",
        number: "Nombor",
        show: "Papar",
        soundOn: "Bunyi: Hidup",
        soundOff: "Bunyi: Mati",
        freeMode: "Bebas",
        practiceMode: "Latihan",
        instructionFree: "Tambah atau keluarkan manik untuk meneroka nilai tempat.",
        instructionPractice: "Bina nombor ini menggunakan manik.",
        instructionCustom: "Masukkan nombor untuk mencipta soalan sendiri.",
        difficulty: "Tahap",
        levels: ["1 digit", "2 digit", "3 digit", "Soalan sendiri"],
        newQuestion: "Baharu",
        setQuestion: "Tetapkan",
        customQuestion: "Soalan sendiri",
        check: "Semak",
        hint: "Petunjuk",
        addBead: "Tekan atau seret",
        correct: "Betul! Syabas!",
        wrong: "Belum tepat — semak nilai tempat yang diserlahkan.",
        hintAdd: (count, label) => `Petunjuk: tambah ${count} manik pada lajur ${label}.`,
        hintRemove: (count, label) => `Petunjuk: keluarkan ${count} manik daripada lajur ${label}.`,
        error: "Sila masukkan nombor bulat dari 0 hingga 999.",
        rodFull: "Lajur ini sudah mempunyai 9 manik."
      }
    };

    let currentLang = "en";
    let currentMode = "free";
    let answerVisible = false;
    let controlsLocked = false;
    let currentDrag = null;
    let animationToken = 0;
    let activeRodToken = 0;
    let practiceVisualToken = 0;
    let practiceDifficulty = "1";
    let practiceTarget = null;
    let practiceQuestionSolved = false;
    let currentInputError = false;
    let inputErrorTimer = null;

    const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepDelay = ms => prefersReducedMotion() ? 0 : ms;
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

    function isMobileView() {
      return window.matchMedia("(max-width: 700px)").matches;
    }

    function getBeadY(rod, slot) {
      const gap = isMobileView() ? rod.gapMobile : rod.gapPc;
      return rod.bottomY - (slot * gap);
    }

    function updateRodGeometry() {
      rodLabels.forEach((label, index) => label.style.left = rods[index].x + "%");
      rodFocuses.forEach((focus, index) => focus.style.left = rods[index].x + "%");
      syncBeadPositions();
    }

    function syncBeadPositions() {
      standStage.querySelectorAll(".placed-bead[data-slot]").forEach(bead => {
        const rodIndex = Number(bead.dataset.rod);
        const slot = Number(bead.dataset.slot);
        bead.style.left = rods[rodIndex].x + "%";
        bead.style.top = getBeadY(rods[rodIndex], slot) + "%";
      });
    }

    window.addEventListener("resize", updateRodGeometry);

    languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));

    function setLanguage(lang) {
      currentLang = lang;
      stopAllAudio();
      languageSelect.value = lang;
      const text = uiText[lang];

      answerBtn.textContent = text.answer;
      answerBtn.setAttribute("aria-label", text.answer);
      resetBtn.textContent = text.reset;
      keyNumberLabel.textContent = text.number;
      showNumberBtn.textContent = text.show;
      updateSoundToggle();
      updateLearningInterfaceText();
      updateInputErrorMessage();

      rodLabels.forEach((label, index) => label.textContent = languageData[lang].labels[index]);
      sources.forEach((source, index) => {
        source.setAttribute("aria-label", `${text.addBead}: ${languageData[lang].labels[index]}`);
      });
      sourceActions.forEach(action => action.textContent = text.addBead);

      clearPracticeFeedback();
      clearPracticeVisuals();
      if (currentMode === "free") hideAnswer();
      updateNumber();
    }

    function updateLearningInterfaceText() {
      const text = uiText[currentLang];
      freeModeBtn.textContent = text.freeMode;
      practiceModeBtn.textContent = text.practiceMode;
      instructionLine.textContent = currentMode === "practice"
        ? (practiceDifficulty === "custom" && practiceTarget === null ? text.instructionCustom : text.instructionPractice)
        : text.instructionFree;
      difficultyLabel.textContent = text.difficulty;
      newQuestionBtn.textContent = practiceDifficulty === "custom" ? text.setQuestion : text.newQuestion;
      checkAnswerBtn.textContent = text.check;
      hintBtn.textContent = text.hint;
      customQuestionInput.setAttribute("aria-label", text.customQuestion);
      [...difficultySelect.options].forEach((option, index) => option.textContent = text.levels[index]);
    }

    function showInputError(message = uiText[currentLang].error, temporary = false) {
      clearTimeout(inputErrorTimer);
      currentInputError = !temporary;
      inputError.textContent = message;
      inputError.classList.remove("hidden");
      if (temporary) {
        inputErrorTimer = setTimeout(() => clearInputError(), 1500);
      }
    }

    function clearInputError() {
      clearTimeout(inputErrorTimer);
      currentInputError = false;
      inputError.textContent = "";
      inputError.classList.add("hidden");
    }

    function updateInputErrorMessage() {
      if (currentInputError) inputError.textContent = uiText[currentLang].error;
    }

    function parseWholeNumber(rawValue) {
      const value = String(rawValue).trim();
      if (!/^\d{1,3}$/.test(value)) return null;
      const number = Number(value);
      return number >= 0 && number <= 999 ? number : null;
    }

    freeModeBtn.addEventListener("click", () => setMode("free"));
    practiceModeBtn.addEventListener("click", () => setMode("practice"));

    async function setMode(mode) {
      if (controlsLocked || (mode !== "free" && mode !== "practice") || mode === currentMode) return;
      currentMode = mode;
      answerVisible = false;
      clearInputError();
      clearPracticeFeedback();
      clearPracticeVisuals();

      const isPractice = mode === "practice";
      freeModeBtn.setAttribute("aria-pressed", String(!isPractice));
      practiceModeBtn.setAttribute("aria-pressed", String(isPractice));
      freeControls.classList.toggle("hidden", isPractice);
      practiceControls.classList.toggle("hidden", !isPractice);
      answerControls.classList.toggle("hidden", isPractice);
      updateCustomQuestionControls();
      updateLearningInterfaceText();

      if (isPractice) await startNewPracticeProblem();
      else {
        practiceTarget = null;
        hideAnswer();
        updateNumber();
      }
    }

    difficultySelect.addEventListener("change", async () => {
      if (controlsLocked) return;
      practiceDifficulty = difficultySelect.value;
      practiceTarget = null;
      practiceQuestionSolved = false;
      clearInputError();
      clearPracticeFeedback();
      clearPracticeVisuals();
      updateCustomQuestionControls();
      updateLearningInterfaceText();
      updateNumber();

      if (practiceDifficulty === "custom") customQuestionInput.focus();
      else await startNewPracticeProblem();
    });

    function updateCustomQuestionControls() {
      customQuestionInput.classList.toggle("hidden", practiceDifficulty !== "custom");
    }

    customQuestionInput.addEventListener("input", clearInputError);
    customQuestionInput.addEventListener("keydown", event => {
      if (event.key === "Enter") startNewPracticeProblem();
    });
    newQuestionBtn.addEventListener("click", startNewPracticeProblem);
    checkAnswerBtn.addEventListener("click", checkPracticeAnswer);
    hintBtn.addEventListener("click", showPracticeHint);

    async function startNewPracticeProblem() {
      if (currentMode !== "practice" || controlsLocked) return;

      if (practiceDifficulty === "custom") {
        const customNumber = parseWholeNumber(customQuestionInput.value);
        if (customNumber === null) {
          practiceTarget = null;
          updateLearningInterfaceText();
          updateNumber();
          showInputError();
          customQuestionInput.focus();
          return;
        }
        practiceTarget = customNumber;
      } else {
        const difficulty = Number(practiceDifficulty);
        const previousTarget = practiceTarget;
        const min = difficulty === 1 ? 0 : 10 ** (difficulty - 1);
        const max = (10 ** difficulty) - 1;
        do {
          practiceTarget = Math.floor(Math.random() * (max - min + 1)) + min;
        } while (practiceTarget === previousTarget && max > min);
      }

      practiceQuestionSolved = false;
      clearInputError();
      clearPracticeFeedback();
      clearPracticeVisuals();
      updateLearningInterfaceText();
      updateNumber();
      await animateFrameToCounts([0, 0, 0], [2, 1, 0]);
      updateNumber();
    }

    function checkPracticeAnswer() {
      if (currentMode !== "practice" || controlsLocked || practiceTarget === null) return;
      clearPracticeVisuals();
      const targetCounts = getDigits(practiceTarget);
      const wrongRods = targetCounts
        .map((count, index) => count === rods[index].count ? -1 : index)
        .filter(index => index >= 0);

      if (wrongRods.length === 0) {
        const newlySolved = !practiceQuestionSolved;
        practiceQuestionSolved = true;
        showPracticeFeedback(uiText[currentLang].correct, "correct");
        if (newlySolved) {
          playPracticeFeedbackSound("correct");
          celebratePracticeSuccess();
        }
        return;
      }

      playPracticeFeedbackSound("wrong");
      showPracticeFeedback(uiText[currentLang].wrong, "wrong");
      markPracticeRods(wrongRods, "error");
    }

    function showPracticeHint() {
      if (currentMode !== "practice" || controlsLocked || practiceTarget === null) return;
      clearPracticeVisuals();
      const targetCounts = getDigits(practiceTarget);
      const rodIndex = targetCounts.findIndex((count, index) => count !== rods[index].count);

      if (rodIndex === -1) {
        checkPracticeAnswer();
        return;
      }

      const difference = targetCounts[rodIndex] - rods[rodIndex].count;
      const label = languageData[currentLang].labels[rodIndex];
      const message = difference > 0
        ? uiText[currentLang].hintAdd(difference, label)
        : uiText[currentLang].hintRemove(Math.abs(difference), label);
      showPracticeFeedback(message, "hint");
      markPracticeRods([rodIndex], "hint", 1800);
      showHintMarker(rodIndex, difference > 0 ? "add" : "remove");
    }

    function showPracticeFeedback(message, kind) {
      practiceFeedback.textContent = message;
      practiceFeedback.className = `practice-feedback is-${kind}`;
    }

    function clearPracticeFeedback() {
      practiceFeedback.textContent = "";
      practiceFeedback.className = "practice-feedback hidden";
    }

    function markPracticeRods(indices, kind, duration = 0) {
      const token = ++practiceVisualToken;
      indices.forEach(index => {
        rodLabels[index].classList.add(`is-${kind}`);
        rodFocuses[index].classList.add(`is-${kind}`);
        if (kind === "error") {
          getRealBeads(index).forEach(bead => {
            bead.classList.remove("is-error-shake");
            void bead.offsetWidth;
            bead.classList.add("is-error-shake");
            bead.addEventListener("animationend", () => bead.classList.remove("is-error-shake"), { once: true });
          });
        }
      });
      if (duration > 0) {
        setTimeout(() => {
          if (token === practiceVisualToken) clearPracticeVisuals();
        }, duration);
      }
    }

    function showHintMarker(rodIndex, direction) {
      if (direction === "add" && rods[rodIndex].count < 9) {
        const hint = document.createElement("img");
        hint.src = rods[rodIndex].img;
        hint.alt = "";
        hint.className = "placed-bead hint-bead";
        hint.style.left = rods[rodIndex].x + "%";
        hint.style.top = getBeadY(rods[rodIndex], rods[rodIndex].count) + "%";
        standStage.appendChild(hint);
      } else {
        const beads = getRealBeads(rodIndex);
        beads.at(-1)?.classList.add("is-hint-remove");
      }
    }

    function clearPracticeVisuals() {
      practiceVisualToken += 1;
      rodLabels.forEach(label => label.classList.remove("is-hint", "is-error"));
      rodFocuses.forEach(focus => focus.classList.remove("is-hint", "is-error"));
      standStage.querySelectorAll(".hint-bead").forEach(bead => bead.remove());
      standStage.querySelectorAll(".is-hint-remove, .is-error-shake").forEach(bead => {
        bead.classList.remove("is-hint-remove", "is-error-shake");
      });
      standStage.querySelectorAll(".celebration-layer").forEach(layer => layer.remove());
    }

    function celebratePracticeSuccess() {
      if (prefersReducedMotion()) return;
      const layer = document.createElement("div");
      layer.className = "celebration-layer";
      const directions = [
        [-105, -80, -24], [-64, -118, 18], [-15, -105, -15], [38, -120, 24],
        [84, -88, -20], [108, -35, 28], [-112, 8, 16], [110, 13, -18]
      ];
      directions.forEach(([x, y, rotation], index) => {
        const star = document.createElement("span");
        star.className = "celebration-star";
        star.textContent = index % 3 === 0 ? "★" : "✦";
        star.style.setProperty("--star-x", `${x}px`);
        star.style.setProperty("--star-y", `${y}px`);
        star.style.setProperty("--star-r", `${rotation}deg`);
        star.style.animationDelay = `${index * 22}ms`;
        layer.appendChild(star);
      });
      standStage.appendChild(layer);
      setTimeout(() => layer.remove(), 1100);
    }

    sources.forEach(source => {
      source.addEventListener("pointerdown", startDragFromTray);
      source.addEventListener("click", event => {
        if (source.dataset.suppressClick === "true") {
          event.preventDefault();
          return;
        }
        addBead(Number(source.dataset.rod));
      });
    });

    function startDragFromTray(event) {
      if (controlsLocked || event.button > 0) return;
      const source = event.currentTarget;
      const rodIndex = Number(source.dataset.rod);
      if (rods[rodIndex].count >= 9) {
        signalRodFull(rodIndex);
        return;
      }

      event.preventDefault();
      const img = source.querySelector("img");
      const ghost = document.createElement("img");
      ghost.src = img.src;
      ghost.alt = "";
      ghost.className = "ghost";
      document.body.appendChild(ghost);

      currentDrag = {
        rodIndex,
        ghost,
        source,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        moved: false
      };
      moveGhost(event.clientX, event.clientY);
      source.classList.add("is-active");
      setActiveRod(rodIndex);
      source.setPointerCapture(event.pointerId);
      source.addEventListener("pointermove", dragMove);
      source.addEventListener("pointerup", dragEnd);
      source.addEventListener("pointercancel", dragEnd);
    }

    function dragMove(event) {
      if (!currentDrag || event.pointerId !== currentDrag.pointerId) return;
      if (Math.hypot(event.clientX - currentDrag.startX, event.clientY - currentDrag.startY) > 7) {
        currentDrag.moved = true;
      }
      moveGhost(event.clientX, event.clientY);
    }

    function dragEnd(event) {
      if (!currentDrag || event.pointerId !== currentDrag.pointerId) return;
      const drag = currentDrag;
      drag.source.removeEventListener("pointermove", dragMove);
      drag.source.removeEventListener("pointerup", dragEnd);
      drag.source.removeEventListener("pointercancel", dragEnd);

      const rect = workspace.getBoundingClientRect();
      const isInside = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;

      drag.source.dataset.suppressClick = "true";
      setTimeout(() => delete drag.source.dataset.suppressClick, 260);
      if (event.type !== "pointercancel") {
        if (drag.moved && isInside) addBead(drag.rodIndex);
        if (!drag.moved) addBead(drag.rodIndex);
      }

      drag.ghost.remove();
      drag.source.classList.remove("is-active");
      currentDrag = null;
      clearActiveRod(100);
    }

    function moveGhost(x, y) {
      if (!currentDrag) return;
      currentDrag.ghost.style.left = x + "px";
      currentDrag.ghost.style.top = y + "px";
    }

    function addBead(rodIndex) {
      if (controlsLocked) return false;
      const added = addBeadToRod(rodIndex, { animate: true, sound: true });
      if (!added) {
        signalRodFull(rodIndex);
        return false;
      }
      clearInputError();
      if (currentMode === "free") hideAnswer();
      else {
        practiceQuestionSolved = false;
        clearPracticeFeedback();
        clearPracticeVisuals();
      }
      highlightRod(rodIndex, 340);
      updateNumber();
      return true;
    }

    function addBeadToRod(rodIndex, options = {}) {
      const { animate = true, sound = false } = options;
      const rod = rods[rodIndex];
      if (rod.count >= 9) return false;

      const existing = getRealBeads(rodIndex);
      const bead = document.createElement("img");
      const slot = rod.count;
      bead.src = rod.img;
      bead.alt = "";
      bead.className = `placed-bead${animate && !prefersReducedMotion() ? " is-entering" : ""}`;
      bead.dataset.rod = rodIndex;
      bead.dataset.slot = slot;
      bead.style.left = rod.x + "%";
      bead.style.top = getBeadY(rod, slot) + "%";
      bead.addEventListener("click", () => removeTopBead(rodIndex));
      standStage.appendChild(bead);
      rod.count += 1;

      if (animate && !prefersReducedMotion()) {
        existing.forEach(existingBead => {
          existingBead.classList.remove("is-bumping");
          void existingBead.offsetWidth;
          existingBead.classList.add("is-bumping");
          existingBead.addEventListener("animationend", () => existingBead.classList.remove("is-bumping"), { once: true });
        });
        bead.addEventListener("animationend", () => bead.classList.remove("is-entering"), { once: true });
      }

      updateTopBeadInteractivity(rodIndex);
      updateSourceState(rodIndex);
      if (sound) playBeadSound("add");
      return true;
    }

    async function removeTopBead(rodIndex) {
      if (controlsLocked || rods[rodIndex].count === 0) return false;
      const removed = await removeBeadFromRod(rodIndex, { animate: true, sound: true });
      if (!removed) return false;
      clearInputError();
      if (currentMode === "free") hideAnswer();
      else {
        practiceQuestionSolved = false;
        clearPracticeFeedback();
        clearPracticeVisuals();
      }
      highlightRod(rodIndex, 340);
      updateNumber();
      return true;
    }

    async function removeBeadFromRod(rodIndex, options = {}) {
      const { animate = true, sound = false } = options;
      const rod = rods[rodIndex];
      const beads = getRealBeads(rodIndex);
      const bead = beads.at(-1);
      if (!bead || rod.count <= 0) return false;

      rod.count -= 1;
      bead.classList.remove("is-removable", "is-entering", "is-bumping");
      if (animate && !prefersReducedMotion()) bead.classList.add("is-removing");
      updateTopBeadInteractivity(rodIndex);
      updateSourceState(rodIndex);
      if (sound) playBeadSound("remove");

      if (animate && !prefersReducedMotion()) {
        setTimeout(() => bead.remove(), 180);
      } else {
        bead.remove();
      }
      return true;
    }

    function getRealBeads(rodIndex) {
      return [...standStage.querySelectorAll(`.placed-bead[data-rod="${rodIndex}"][data-slot]:not(.is-removing)`)]
        .sort((a, b) => Number(a.dataset.slot) - Number(b.dataset.slot));
    }

    function updateTopBeadInteractivity(rodIndex) {
      const beads = getRealBeads(rodIndex);
      beads.forEach(bead => bead.classList.remove("is-removable"));
      const top = beads.at(-1);
      if (top) {
        top.classList.add("is-removable");
        top.alt = `Remove one ${languageData[currentLang].labels[rodIndex]} bead`;
      }
    }

    function updateSourceState(rodIndex) {
      const source = sources[rodIndex];
      const full = rods[rodIndex].count >= 9;
      source.classList.toggle("is-full", full);
      source.setAttribute("aria-disabled", String(full));
    }

    function signalRodFull(rodIndex) {
      const source = sources[rodIndex];
      source.classList.remove("is-full-shake");
      void source.offsetWidth;
      source.classList.add("is-full-shake");
      source.addEventListener("animationend", () => source.classList.remove("is-full-shake"), { once: true });
      markPracticeRods([rodIndex], "error", 650);
      showInputError(uiText[currentLang].rodFull, true);
      playPracticeFeedbackSound("wrong");
    }

    function setActiveRod(rodIndex) {
      activeRodToken += 1;
      rodLabels.forEach((label, index) => label.classList.toggle("is-active", index === rodIndex));
      rodFocuses.forEach((focus, index) => focus.classList.toggle("is-active", index === rodIndex));
    }

    function clearActiveRod(delay = 0) {
      const token = ++activeRodToken;
      setTimeout(() => {
        if (token !== activeRodToken) return;
        rodLabels.forEach(label => label.classList.remove("is-active"));
        rodFocuses.forEach(focus => focus.classList.remove("is-active"));
      }, delay);
    }

    function highlightRod(rodIndex, duration = 300) {
      setActiveRod(rodIndex);
      clearActiveRod(duration);
    }

    function getTotal() {
      return rods.reduce((sum, rod) => sum + rod.count * rod.value, 0);
    }

    function getDigits(number) {
      return [Math.floor(number / 100), Math.floor((number % 100) / 10), number % 10];
    }

    function updateNumber() {
      if (currentMode === "practice") {
        answerControls.classList.add("hidden");
        speakBtn.disabled = true;
        if (practiceTarget === null) {
          numberDisplay.classList.add("hidden");
          wordDisplay.classList.add("hidden");
        } else {
          numberDisplay.textContent = practiceTarget.toString();
          wordDisplay.textContent = languageData[currentLang].words(practiceTarget);
          numberDisplay.classList.remove("hidden");
          wordDisplay.classList.remove("hidden");
        }
        return;
      }

      const total = getTotal();
      numberDisplay.textContent = total.toString();
      wordDisplay.textContent = languageData[currentLang].words(total);
      numberDisplay.classList.toggle("hidden", !answerVisible);
      wordDisplay.classList.toggle("hidden", !answerVisible);
      answerControls.classList.remove("hidden");
      speakBtn.disabled = !answerVisible;
    }

    function showAnswer() {
      if (currentMode !== "free" || controlsLocked) return;
      answerVisible = true;
      updateNumber();
    }

    function hideAnswer() {
      answerVisible = false;
      if (currentMode === "free") {
        numberDisplay.classList.add("hidden");
        wordDisplay.classList.add("hidden");
      }
      speakBtn.disabled = true;
    }

    answerBtn.addEventListener("click", showAnswer);

    showNumberBtn.addEventListener("click", showNumberOnFrame);
    keyNumberInput.addEventListener("input", clearInputError);
    keyNumberInput.addEventListener("keydown", event => {
      if (event.key === "Enter") showNumberOnFrame();
    });

    async function showNumberOnFrame() {
      if (controlsLocked) return;
      const number = parseWholeNumber(keyNumberInput.value);
      if (number === null) {
        showInputError();
        return;
      }

      clearInputError();
      stopAllAudio();
      hideAnswer();
      await animateFrameToCounts(getDigits(number), [0, 1, 2]);
      updateNumber();
    }

    resetBtn.addEventListener("click", async () => {
      if (controlsLocked) return;
      stopAllAudio();
      clearInputError();
      keyNumberInput.value = "";
      hideAnswer();
      await animateFrameToCounts([0, 0, 0], [2, 1, 0]);
      updateNumber();
    });

    async function animateFrameToCounts(targetCounts, order) {
      const token = ++animationToken;
      setControlsLocked(true);
      try {
        for (const rodIndex of order) {
          if (token !== animationToken) return;
          const target = targetCounts[rodIndex];
          if (rods[rodIndex].count === target) continue;
          setActiveRod(rodIndex);

          while (rods[rodIndex].count > target) {
            if (token !== animationToken) return;
            await removeBeadFromRod(rodIndex, { animate: true, sound: true });
            updateNumber();
            await wait(stepDelay(45));
          }

          while (rods[rodIndex].count < target) {
            if (token !== animationToken) return;
            addBeadToRod(rodIndex, { animate: true, sound: true });
            updateNumber();
            await wait(stepDelay(58));
          }

          await wait(stepDelay(70));
        }
      } finally {
        if (token === animationToken) {
          setControlsLocked(false);
          clearActiveRod(130);
          updateNumber();
        }
      }
    }

    function setControlsLocked(locked) {
      controlsLocked = locked;
      showNumberBtn.disabled = locked;
      resetBtn.disabled = locked;
      answerBtn.disabled = locked;
      languageSelect.disabled = locked;
      soundToggle.disabled = locked;
      keyNumberInput.disabled = locked;
      freeModeBtn.disabled = locked;
      practiceModeBtn.disabled = locked;
      difficultySelect.disabled = locked;
      customQuestionInput.disabled = locked;
      newQuestionBtn.disabled = locked;
      checkAnswerBtn.disabled = locked;
      hintBtn.disabled = locked;
      sources.forEach(source => source.disabled = locked);
    }

    let beadAudioContext = null;
    let beadSoundBuffer = null;
    let beadSoundDecodePromise = null;
    let lastBeadSoundAt = 0;
    let soundEnabled = readSoundPreference();

    const beadSoundDataPromise = fetch("assets/audio/bead/abacus-cc-by.mp3")
      .then(response => {
        if (!response.ok) throw new Error(`Bead sound HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .catch(error => {
        console.warn("Recorded bead sound could not be loaded; using synthesized fallback.", error);
        return null;
      });

    function readSoundPreference() {
      try {
        return localStorage.getItem("bead-math-sound") !== "off";
      } catch {
        return true;
      }
    }

    function saveSoundPreference() {
      try {
        localStorage.setItem("bead-math-sound", soundEnabled ? "on" : "off");
      } catch {
        // Sound remains available even if storage is blocked.
      }
    }

    function updateSoundToggle() {
      const text = uiText[currentLang];
      soundToggle.setAttribute("aria-pressed", String(soundEnabled));
      soundToggle.textContent = `${soundEnabled ? "🔊" : "🔇"} ${soundEnabled ? text.soundOn : text.soundOff}`;
      soundToggle.setAttribute("aria-label", soundEnabled ? text.soundOn : text.soundOff);
    }

    soundToggle.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      saveSoundPreference();
      updateSoundToggle();
      if (soundEnabled) playBeadSound("add", true);
    });

    function unlockSound() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return Promise.resolve(null);
      if (!beadAudioContext) beadAudioContext = new AudioContextClass();
      if (beadAudioContext.state === "suspended") {
        return beadAudioContext.resume().then(() => beadAudioContext).catch(() => null);
      }
      return Promise.resolve(beadAudioContext);
    }

    async function loadBeadSoundBuffer(context) {
      if (beadSoundBuffer) return beadSoundBuffer;
      if (!beadSoundDecodePromise) {
        beadSoundDecodePromise = beadSoundDataPromise
          .then(data => data ? context.decodeAudioData(data.slice(0)) : null)
          .then(buffer => {
            beadSoundBuffer = buffer;
            return buffer;
          })
          .catch(error => {
            console.warn("Recorded bead sound could not be decoded; using synthesized fallback.", error);
            return null;
          });
      }
      return beadSoundDecodePromise;
    }

    function playBeadSound(kind = "add", force = false) {
      if (!soundEnabled) return;
      const nowMs = performance.now();
      if (!force && nowMs - lastBeadSoundAt < 34) return;
      lastBeadSoundAt = nowMs;

      unlockSound().then(async context => {
        if (!context || context.state !== "running") return;
        const recordedSound = await loadBeadSoundBuffer(context);
        if (recordedSound) {
          const source = context.createBufferSource();
          const gain = context.createGain();
          source.buffer = recordedSound;
          source.playbackRate.value = kind === "remove" ? .93 : 1.08 + Math.random() * .07;
          gain.gain.value = kind === "remove" ? .72 : 1.05;
          source.connect(gain).connect(context.destination);
          source.start(context.currentTime, 2.73, .25);
          return;
        }
        playSynthesizedBeadClick(context, kind);
      });
    }

    function playSynthesizedBeadClick(context, kind) {
      const now = context.currentTime;
      const duration = .08;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(kind === "remove" ? 480 : 760, now);
      oscillator.frequency.exponentialRampToValueAtTime(kind === "remove" ? 310 : 430, now + duration);
      gain.gain.setValueAtTime(.13, now);
      gain.gain.exponentialRampToValueAtTime(.001, now + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    }

    function playPracticeFeedbackSound(result) {
      if (!soundEnabled) return;
      unlockSound().then(context => {
        if (!context || context.state !== "running") return;
        const isCorrect = result === "correct";
        const notes = isCorrect
          ? [[523.25, 0, .16], [659.25, .09, .18], [783.99, .18, .24]]
          : [[293.66, 0, .18], [246.94, .13, .24]];
        notes.forEach(([frequency, offset, duration]) => {
          const start = context.currentTime + offset;
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = isCorrect ? "sine" : "triangle";
          oscillator.frequency.setValueAtTime(frequency, start);
          gain.gain.setValueAtTime(.001, start);
          gain.gain.exponentialRampToValueAtTime(isCorrect ? .12 : .075, start + .015);
          gain.gain.exponentialRampToValueAtTime(.001, start + duration);
          oscillator.connect(gain).connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + duration + .02);
        });
      });
    }

    function numberToEnglish(number) {
      const ones = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
        "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
      const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
      const under100 = value => value < 20 ? ones[value] : tens[Math.floor(value / 10)] + (value % 10 ? " " + ones[value % 10] : "");
      if (number < 100) return under100(number);
      const hundreds = Math.floor(number / 100);
      const rest = number % 100;
      return ones[hundreds] + " hundred" + (rest ? " " + under100(rest) : "");
    }

    function numberToMalay(number) {
      if (number === 0) return "sifar";
      const ones = ["sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan"];
      function under100(value) {
        if (value < 10) return ones[value];
        if (value === 10) return "sepuluh";
        if (value === 11) return "sebelas";
        if (value < 20) return ones[value - 10] + " belas";
        const tens = Math.floor(value / 10);
        const rest = value % 10;
        return ones[tens] + " puluh" + (rest ? " " + ones[rest] : "");
      }
      if (number < 100) return under100(number);
      const hundreds = Math.floor(number / 100);
      const rest = number % 100;
      return ones[hundreds] + " ratus" + (rest ? " " + under100(rest) : "");
    }

    function numberToChinese(number) {
      const digits = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
      if (number === 0) return "零";
      const hundreds = Math.floor(number / 100);
      const tens = Math.floor((number % 100) / 10);
      const ones = number % 10;
      let text = "";
      if (hundreds > 0) text += digits[hundreds] + "百";
      if (tens > 0) {
        if (tens === 1 && hundreds === 0) text += "十";
        else text += digits[tens] + "十";
      } else if (hundreds > 0 && ones > 0) {
        text += "零";
      }
      if (ones > 0) text += digits[ones];
      return text;
    }

    const bmAudioWords = [
      "sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan",
      "sepuluh", "sebelas", "belas", "puluh", "ratus", "ribu"
    ];
    const bmAudioUrlCache = new Map(bmAudioWords.map(word => [word, `assets/audio/bm/${word}.MP3`]));
    let bmPreloadStarted = false;
    let currentAudio = null;
    let bmAudioToken = 0;

    function preloadMalayAudio() {
      if (bmPreloadStarted) return;
      bmPreloadStarted = true;
      bmAudioUrlCache.forEach(src => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = src;
        audio.load();
      });
    }

    const scheduleMalayAudioPreload = () => setTimeout(preloadMalayAudio, 300);
    if (document.readyState === "complete") {
      scheduleMalayAudioPreload();
    } else {
      window.addEventListener("load", scheduleMalayAudioPreload, { once: true });
    }
    document.addEventListener("pointerdown", event => {
      if (!event.target.closest("#speakBtn")) preloadMalayAudio();
    }, { once: true });

    speakBtn.addEventListener("click", speakCurrentAnswer);

    async function speakCurrentAnswer() {
      if (currentMode !== "free" || !answerVisible) return;
      const total = getTotal();
      const text = languageData[currentLang].words(total);
      if (!text) return;

      if (currentLang === "bm") {
        window.speechSynthesis?.cancel();
        await playMalayMp3Sequence(text);
        return;
      }

      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageData[currentLang].speechLang;
      utterance.voice = getPreferredVoice(currentLang);
      utterance.rate = currentLang === "zh" ? .85 : .88;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    }

    function stopAllAudio() {
      bmAudioToken += 1;
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }
      window.speechSynthesis?.cancel();
    }

    async function playMalayMp3Sequence(text) {
      bmAudioToken += 1;
      const token = bmAudioToken;
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }

      const words = text.trim().toLowerCase().split(/\s+/).flatMap(word => {
        if (word === "seratus") return ["satu", "ratus"];
        if (word === "seribu") return ["satu", "ribu"];
        return [word];
      });

      for (const word of words) {
        if (token !== bmAudioToken) return;
        const src = bmAudioUrlCache.get(word);
        if (!src) continue;
        await playOneMalayMp3(src, token);
      }
    }

    function playOneMalayMp3(src, token) {
      return new Promise(resolve => {
        if (token !== bmAudioToken) return resolve(false);
        const audio = new Audio(src);
        currentAudio = audio;
        audio.preload = "auto";
        audio.playbackRate = 1.18;
        audio.onended = () => resolve(true);
        audio.onerror = () => resolve(false);
        audio.play().catch(() => resolve(false));
      });
    }

    function getPreferredVoice(lang) {
      const voices = window.speechSynthesis.getVoices();
      const femaleKeywords = ["female", "woman", "girl", "zira", "aria", "jenny", "samantha", "victoria", "susan", "karen", "moira", "tessa", "siti", "yasmin", "ayu"];
      const soundsFemale = voice => femaleKeywords.some(keyword => voice.name.toLowerCase().includes(keyword));
      const byExact = code => voices.filter(voice => voice.lang.toLowerCase() === code.toLowerCase());
      const byPrefix = prefix => voices.filter(voice => voice.lang.toLowerCase().startsWith(prefix.toLowerCase()));
      const choose = list => list.find(soundsFemale) || list[0] || null;
      if (lang === "en") return choose([...byExact("en-US"), ...byExact("en-GB"), ...byPrefix("en")]);
      if (lang === "zh") return choose([...byExact("zh-CN"), ...byExact("zh-TW"), ...byExact("zh-HK"), ...byPrefix("zh")]);
      return null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }

    updateRodGeometry();
    setLanguage("en");
    updateCustomQuestionControls();
    updateNumber();
