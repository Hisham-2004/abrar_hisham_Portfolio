import { $, $$ } from "./dom.js";

export function initNav() {
  const header = $(".top");
  const toggle = $("#menu-toggle");
  const menu = $("#menu");
  const setMenu = (open) => {
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("locked", open);
  };
  toggle.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  matchMedia("(min-width: 1100px)").addEventListener("change", () => setMenu(false));

  const links = $$("a[href^='#']", menu);
  const sections = links.map((a) => $(a.hash));
  const bar = $("#progress");
  const up = $("#to-top");
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle("scrolled", scrollY > 24);
    up.classList.toggle("show", scrollY > innerHeight);
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) current = i; });
    if (max > 0 && scrollY > max - 4) current = sections.length - 1;
    links.forEach((a, i) => i === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
}

export function initTheme() {
  const root = document.documentElement;
  const button = $("#theme");
  const label = () => button.setAttribute("aria-label", root.dataset.mode === "light" ? "Switch to dark theme" : "Switch to light theme");
  button.addEventListener("click", () => {
    root.dataset.mode = root.dataset.mode === "light" ? "dark" : "light";
    try { localStorage.setItem("mode", root.dataset.mode); } catch { /* private browsing: the choice lasts for this visit */ }
    label();
    dispatchEvent(new Event("modechange"));
  });
  label();
}
