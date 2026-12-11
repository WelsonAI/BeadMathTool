(() => {
  const select = document.getElementById("languageSelect");
  const buttons = [...document.querySelectorAll("[data-ui-lang]")];
  const fullscreen = document.getElementById("mathFullscreen");
  const label = fullscreen.querySelector(".fullscreen-label");
  const tool = document.querySelector(".tool");
  const zoomOut = document.querySelector(".lab-zoom-out");
  const zoomIn = document.querySelector(".lab-zoom-in");
  const zoomValue = document.querySelector(".lab-zoom-value");
  const zoomSteps = [1, 1.25, 1.5];
  let zoomIndex = 0;
  const copy = {
    en: { eyebrow: "Try it yourself!", title: "Bead Counting Lab", badge: "Free numbers", practice: "Practice" },
    zh: { eyebrow: "动手试试！", title: "珠子计数实验室", badge: "自由数字", practice: "练习" },
    bm: { eyebrow: "Cuba sendiri!", title: "Makmal Kira Manik", badge: "Nombor bebas", practice: "Latihan" }
  };
  const labels = {
    en: ["Full screen", "Exit full screen"],
    zh: ["全屏", "退出全屏"],
    bm: ["Skrin penuh", "Keluar skrin penuh"]
  };

  function refresh() {
    buttons.forEach(button => {
      const active = button.dataset.uiLang === select.value;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
      button.disabled = select.disabled;
    });
    label.textContent = labels[select.value][document.fullscreenElement ? 1 : 0];
    fullscreen.setAttribute("aria-label", label.textContent);
    fullscreen.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement)));
    document.body.classList.toggle("lab-fullscreen", Boolean(document.fullscreenElement));
    const lang = copy[select.value] ? select.value : "en";
    document.querySelector('[data-lab-copy="eyebrow"]').textContent = copy[lang].eyebrow;
    document.querySelector('[data-lab-copy="title"]').textContent = copy[lang].title;
    document.querySelector('[data-lab-copy="badge"]').textContent = document.getElementById("practiceModeBtn").getAttribute("aria-pressed") === "true" ? copy[lang].practice : copy[lang].badge;
  }

  function updateZoom() {
    const factor = zoomSteps[zoomIndex];
    tool.style.setProperty("--lab-zoom", factor);
    zoomValue.textContent = Math.round(factor * 100) + "%";
    zoomOut.disabled = zoomIndex === 0;
    zoomIn.disabled = zoomIndex === zoomSteps.length - 1;
  }
  zoomOut.addEventListener("click", () => { zoomIndex = Math.max(0, zoomIndex - 1); updateZoom(); });
  zoomIn.addEventListener("click", () => { zoomIndex = Math.min(zoomSteps.length - 1, zoomIndex + 1); updateZoom(); });
  document.querySelectorAll(".mode-btn").forEach(button => button.addEventListener("click", () => queueMicrotask(refresh)));

  buttons.forEach(button => button.addEventListener("click", () => {
    if (select.disabled) return;
    select.value = button.dataset.uiLang;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }));
  new MutationObserver(refresh).observe(select, { attributes: true, attributeFilter: ["disabled"] });
  select.addEventListener("change", refresh);
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* The host may block fullscreen. */ }
    refresh();
  });
  document.addEventListener("fullscreenchange", refresh);
  updateZoom();
  refresh();
})();
