(() => {
  "use strict";
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const header = $(".header");

  /* Header state + reading progress + back-to-top (one rAF-throttled scroll handler) */
  let bar = null;
  if (header) {
    bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.appendChild(bar);
  }
  const toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.type = "button";
  toTop.setAttribute("aria-label", "Наверх");
  toTop.textContent = "↑";
  document.body.appendChild(toTop);
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle("is-scrolled", y > 24);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      toTop.classList.toggle("is-visible", y > 700);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Keep --header-h in sync so anchors never hide under the sticky header */
  const syncHeader = () => {
    if (header) document.documentElement.style.setProperty("--header-h", `${Math.ceil(header.offsetHeight) + 10}px`);
  };
  syncHeader();
  window.addEventListener("resize", syncHeader);

  /* Mobile menu: aria state, close on outside click / Esc */
  const toggle = $(".nav__toggle");
  const list = $(".nav__list");
  if (toggle && list) {
    toggle.setAttribute("aria-expanded", "false");
    const setOpen = (open) => {
      list.classList.toggle("nav__list--open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!list.classList.contains("nav__list--open")));
    list.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* Scrollspy: highlight the nav link of the section in view */
  const links = $$('.nav__link[href^="#"]');
  const map = new Map();
  links.forEach((a) => {
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) map.set(t, a);
  });
  if (map.size && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove("is-current"));
        map.get(e.target)?.classList.add("is-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, el) => spy.observe(el));
  }

  /* Count-up for the stats numbers (keeps original text as the final value) */
  const counters = $$(".stats-block__item h3");
  if (counters.length && !reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target;
        const final = el.textContent.trim();
        const num = parseInt(final.replace(/\D/g, ""), 10);
        if (!num) return;
        const suffix = final.replace(/[\d\s]/g, "");
        const t0 = performance.now();
        const dur = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const v = Math.round(num * (1 - Math.pow(1 - p, 4)));
          el.textContent = v.toLocaleString("ru-RU").replace(/\u00a0/g, " ") + suffix;
          if (p < 1) requestAnimationFrame(step); else el.textContent = final;
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => io.observe(c));
  }

  /* Gallery lightbox */
  const items = $$(".gallery__item img");
  if (items.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Просмотр фото");
    lb.innerHTML = '<button class="lightbox__close" type="button" aria-label="Закрыть">✕</button><img alt="">';
    document.body.appendChild(lb);
    const big = $("img", lb);
    let last = null;
    const close = () => { lb.classList.remove("is-open"); last?.focus?.(); };
    items.forEach((img) => {
      img.tabIndex = 0;
      const open = () => { last = img; big.src = img.currentSrc || img.src; big.alt = img.alt; lb.classList.add("is-open"); $(".lightbox__close", lb).focus(); };
      img.addEventListener("click", open);
      img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox__close")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lb.classList.contains("is-open")) close(); });
  }

  /* Hero video: pause when off-screen to save battery/traffic */
  const vid = $(".mir-hero__video");
  if (vid && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); }, { threshold: 0.05 }).observe(vid);
  }

  /* Phone inputs: light formatting helper for the discount popup */
  const phone = $("#discount-phone");
  if (phone) phone.addEventListener("input", () => { phone.value = phone.value.replace(/[^\d+\s()-]/g, ""); });
})();
