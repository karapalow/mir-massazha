(() => {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const track = root.querySelector("[data-track]");
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  if (!track || !prev || !next) return;

  const slides = Array.from(track.children);
  if (!slides.length) return;

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let idx = 0;
  let timer = null;

  // Dots
  const dots = document.createElement("div");
  dots.className = "mir-carousel__dots";
  const dotBtns = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mir-carousel__dot";
    b.setAttribute("aria-label", `Отзыв ${i + 1}`);
    b.addEventListener("click", () => { idx = i; render(); start(); });
    dots.appendChild(b);
    return b;
  });
  root.appendChild(dots);
  root.setAttribute("aria-roledescription", "carousel");

  const render = () => {
    track.style.transform = `translateX(${-idx * 100}%)`;
    dotBtns.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    slides.forEach((s, i) => s.setAttribute("aria-hidden", String(i !== idx)));
  };

  const go = (delta) => {
    idx = (idx + delta + slides.length) % slides.length;
    render();
  };

  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!reduce) timer = window.setInterval(() => go(1), 6000);
  };

  prev.addEventListener("click", () => { go(-1); start(); });
  next.addEventListener("click", () => { go(1); start(); });
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { go(-1); start(); }
    if (e.key === "ArrowRight") { go(1); start(); }
  });

  // Swipe on touch screens
  let x0 = null;
  root.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    x0 = null;
    start();
  });

  track.style.transition = "transform 560ms cubic-bezier(.16,1,.3,1)";
  render();
  start();
})();
