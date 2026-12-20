import { $, $$, calm } from "./dom.js";

export function initReveals() {
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("in"); seen.unobserve(entry.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach((node) => seen.observe(node));
}

// Scroll-linked pieces: the About statement lights up word by word, the timeline line fills in.
export function initScrollScenes() {
  const statement = $("#statement");
  const words = statement.textContent.trim().split(/\s+/);
  statement.replaceChildren(...words.flatMap((word) => {
    const span = document.createElement("span");
    span.textContent = word;
    return [span, " "];
  }));
  const spans = $$("span", statement);
  const timeline = $("#timeline");
  if (calm.matches) { spans.forEach((s) => s.classList.add("lit")); timeline.style.setProperty("--fill", 1); return; }
  const part = (node, from, to) => {
    const box = node.getBoundingClientRect();
    return Math.min(1, Math.max(0, (innerHeight * from - box.top) / (box.height + innerHeight * (from - to))));
  };
  let queued = false;
  const draw = () => {
    queued = false;
    const lit = part(statement, .9, .55) * spans.length;
    spans.forEach((s, i) => s.classList.toggle("lit", i < lit));
    timeline.style.setProperty("--fill", part(timeline, .7, .6));
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });
  draw();
}

// Mouse-only depth: light follows the pointer on cards, large screenshots tilt, the hero layers shift.
export function initPointer() {
  if (calm.matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.addEventListener("pointermove", (event) => {
    const lit = event.target.closest?.("[data-light]");
    if (!lit) return;
    const box = lit.getBoundingClientRect();
    lit.style.setProperty("--mx", `${event.clientX - box.left}px`);
    lit.style.setProperty("--my", `${event.clientY - box.top}px`);
  }, { passive: true });
  const track = (area, target) => {
    area.addEventListener("pointermove", (event) => {
      const box = area.getBoundingClientRect();
      target.style.setProperty("--rx", ((event.clientX - box.left) / box.width - .5).toFixed(3));
      target.style.setProperty("--ry", ((event.clientY - box.top) / box.height - .5).toFixed(3));
    }, { passive: true });
    area.addEventListener("pointerleave", () => { target.style.setProperty("--rx", 0); target.style.setProperty("--ry", 0); });
  };
  $$("[data-tilt]").forEach((node) => track(node, node));
  track($(".hero"), $(".scene"));
}
