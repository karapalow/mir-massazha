/*
 * features.js — two interactive additions (v3):
 *   1. Course finder  (index.html, section #finder)
 *   2. "Minute of breathing" guide (every page, floating button, bottom-left)
 * All visible text goes through js/i18n.js (RU / UZ / KK).
 */
(() => {
  "use strict";

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const t = (key) => {
    const i18n = window.MirI18n;
    if (!i18n) return "";
    const dict = i18n.translations[i18n.getLang()] || {};
    return dict[key] || i18n.translations.ru[key] || "";
  };

  /* ------------------------------------------------------------------
     1. Course finder
     ------------------------------------------------------------------ */
  const finder = $("[data-finder]");
  if (finder) {
    const steps = $$(".finder__step", finder);
    const segments = $$(".finder__progress span", finder);
    const results = $$("[data-result]", finder);
    const answers = { exp: null, goal: null };

    // Hours and price come from the course cards already on the page,
    // so there is a single source of truth for them.
    results.forEach((card) => {
      const source = $(`.course-card[href="${card.dataset.course}"] .course-card__meta`);
      const list = $("[data-meta]", card);
      if (!source || !list) return;
      $$("span", source).forEach((span) => {
        const li = document.createElement("li");
        li.textContent = span.textContent.trim();
        list.appendChild(li);
      });
    });

    const show = (name, focus = true) => {
      steps.forEach((s) => { s.hidden = s.dataset.step !== name; });
      const filled = name === "1" ? 1 : 2;
      segments.forEach((seg, i) => seg.classList.toggle("is-on", i < filled));
      finder.classList.toggle("is-done", name === "result");
      if (focus) {
        const target = $(`[data-step="${name}"]`, finder);
        const first = $(".finder__opt, .finder__actions .btn", target);
        first?.focus({ preventScroll: true });
      }
    };

    const pick = () => {
      if (answers.goal === "kids") return "kids";
      if (answers.goal === "rehab") return answers.exp === "pro" ? "medical" : "classic";
      return "classic";
    };

    const renderResult = () => {
      const key = pick();
      results.forEach((card) => { card.hidden = card.dataset.result !== key; });
      // Medical massage requires the base course (see medical-massage.html).
      const next = $("[data-next]", finder);
      if (next) next.hidden = !(key === "classic" && answers.goal === "rehab");
      show("result");
    };

    finder.addEventListener("click", (e) => {
      const opt = e.target.closest(".finder__opt");
      if (opt) {
        const step = opt.closest(".finder__step").dataset.step;
        $$(".finder__opt", opt.parentElement).forEach((o) => o.classList.toggle("is-picked", o === opt));
        if (step === "1") { answers.exp = opt.dataset.value; show("2"); }
        else { answers.goal = opt.dataset.value; renderResult(); }
        return;
      }
      if (e.target.closest("[data-finder-back]")) show("1");
      if (e.target.closest("[data-finder-restart]")) {
        answers.exp = answers.goal = null;
        $$(".finder__opt", finder).forEach((o) => o.classList.remove("is-picked"));
        show("1");
      }
    });

    show("1", false);
  }

  /* ------------------------------------------------------------------
     2. Minute of breathing (4–7–8, three cycles ≈ 57 s)
     ------------------------------------------------------------------ */
  const PHASES = [["in", 4, "breath.in"], ["hold", 7, "breath.hold"], ["out", 8, "breath.out"]];
  const CYCLE = PHASES.reduce((sum, p) => sum + p[1], 0);
  const TOTAL = CYCLE * 3;
  const RING = 2 * Math.PI * 54;

  const hasB24 = !!document.getElementById("b24-modal");
  const consult = hasB24
    ? '<button type="button" class="btn btn--primary js-b24-open" data-i18n="hero.btn.consult">Записаться на консультацию</button>'
    : '<a class="btn btn--primary" href="./contacts.html" data-i18n="hero.btn.consult">Записаться на консультацию</a>';

  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "breath-fab";
  fab.setAttribute("aria-haspopup", "dialog");
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "breath-panel");
  fab.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/>' +
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/></svg>' +
    '<span data-i18n="breath.open">Дыхание</span>';

  const panel = document.createElement("div");
  panel.className = "breath";
  panel.id = "breath-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "breath-title");
  panel.hidden = true;
  panel.innerHTML =
    '<button type="button" class="breath__close" data-i18n-aria="breath.close" aria-label="Закрыть">✕</button>' +
    '<h2 class="breath__title" id="breath-title" data-i18n="breath.title">Минута дыхания</h2>' +
    '<p class="breath__intro" data-i18n="breath.intro">Три медленных цикла по схеме 4–7–8. Сядьте удобно и следуйте за кругом.</p>' +
    '<div class="breath__stage" data-phase="idle">' +
      '<svg class="breath__ring" viewBox="0 0 120 120" aria-hidden="true">' +
        '<circle class="breath__track" cx="60" cy="60" r="54"/>' +
        `<circle class="breath__bar" cx="60" cy="60" r="54" stroke-dasharray="${RING.toFixed(2)}" stroke-dashoffset="${RING.toFixed(2)}"/>` +
      '</svg>' +
      '<div class="breath__orb" aria-hidden="true"></div>' +
      '<div class="breath__cue"><span class="breath__word" role="status" data-i18n="breath.ready">Готовы?</span>' +
      '<span class="breath__count" aria-hidden="true"></span></div>' +
    '</div>' +
    '<div class="breath__done" hidden><p data-i18n="breath.done">Готово. Если напряжение возвращается — давайте найдём причину.</p>' + consult + '</div>' +
    '<button type="button" class="btn btn--primary breath__go" data-i18n="breath.start">Начать</button>' +
    '<p class="breath__note" data-i18n="breath.note">Упражнение помогает расслабиться и не заменяет лечение.</p>';

  document.body.append(fab, panel);

  const stage = $(".breath__stage", panel);
  const orb = $(".breath__orb", panel);
  const bar = $(".breath__bar", panel);
  const word = $(".breath__word", panel);
  const count = $(".breath__count", panel);
  const go = $(".breath__go", panel);
  const done = $(".breath__done", panel);

  let raf = 0;
  let t0 = 0;
  let phase = "";
  let running = false;

  const setPhase = (name, seconds, key) => {
    phase = name;
    stage.dataset.phase = name;
    word.textContent = t(key);
    if (!reduce) {
      // Grow while breathing in, hold, shrink while breathing out.
      orb.style.transitionDuration = name === "hold" ? "0s" : `${seconds}s`;
    }
  };

  const reset = () => {
    cancelAnimationFrame(raf);
    running = false;
    phase = "";
    stage.dataset.phase = "idle";
    orb.style.transitionDuration = "";
    bar.style.strokeDashoffset = RING.toFixed(2);
    word.textContent = t("breath.ready");
    word.setAttribute("data-i18n", "breath.ready");
    count.textContent = "";
    go.textContent = t("breath.start");
    go.setAttribute("data-i18n", "breath.start");
  };

  const finish = () => {
    reset();
    done.hidden = false;
    go.textContent = t("breath.again");
    go.setAttribute("data-i18n", "breath.again");
    word.textContent = "";
    word.removeAttribute("data-i18n");
  };

  const frame = (now) => {
    const elapsed = (now - t0) / 1000;
    if (elapsed >= TOTAL) { finish(); return; }
    let pos = elapsed % CYCLE;
    for (const [name, seconds, key] of PHASES) {
      if (pos < seconds) {
        if (phase !== name) setPhase(name, seconds, key);
        count.textContent = Math.ceil(seconds - pos);
        break;
      }
      pos -= seconds;
    }
    bar.style.strokeDashoffset = (RING * (1 - elapsed / TOTAL)).toFixed(2);
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    done.hidden = true;
    running = true;
    phase = "";
    word.removeAttribute("data-i18n");
    go.textContent = t("breath.stop");
    go.setAttribute("data-i18n", "breath.stop");
    t0 = performance.now();
    raf = requestAnimationFrame(frame);
  };

  go.addEventListener("click", () => (running ? reset() : start()));

  const open = () => {
    panel.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    // allow the entry transition to run
    requestAnimationFrame(() => panel.classList.add("is-open"));
    go.focus({ preventScroll: true });
  };
  const close = (returnFocus = true) => {
    panel.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
    reset();
    done.hidden = true;
    window.setTimeout(() => { if (!panel.classList.contains("is-open")) panel.hidden = true; }, reduce ? 0 : 260);
    if (returnFocus) fab.focus({ preventScroll: true });
  };

  fab.addEventListener("click", () => (panel.classList.contains("is-open") ? close() : open()));
  $(".breath__close", panel).addEventListener("click", () => close());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) close();
  });
  // The CTA inside the panel opens the booking form: tidy up first.
  panel.addEventListener("click", (e) => { if (e.target.closest(".js-b24-open")) close(false); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && running) reset(); });
  document.addEventListener("mir:langchange", () => {
    if (running && phase) {
      const p = PHASES.find((x) => x[0] === phase);
      if (p) word.textContent = t(p[2]);
    }
  });
})();
