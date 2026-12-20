import { calm } from "./dom.js";

// The hero floor: a field of points in perspective that rolls like water and lifts near the pointer.
export function initField(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const COLS = 64, ROWS = 26;
  let width = 0, height = 0, scale = 1, frame = 0, visible = true, last = 0;
  const pointer = { x: 0, y: 0, power: 0, goal: 0 };
  let palette = [];

  const colours = () => {
    const css = getComputedStyle(document.documentElement);
    palette = ["--cyan", "--blue", "--violet"].map((name) => css.getPropertyValue(name).trim());
  };
  const resize = () => {
    scale = Math.min(devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * scale; canvas.height = height * scale;
    if (calm.matches || !frame) draw(1200);
  };
  function draw(time) {
    const t = time / 1000;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    pointer.power += (pointer.goal - pointer.power) * .06;
    for (let r = 0; r < ROWS; r++) {
      const depth = r / (ROWS - 1);
      const near = depth * depth;
      const y0 = height * (.12 + near * .9);
      const spread = width * (.75 + near * 1.25);
      const size = .8 + near * 2.4;
      ctx.globalAlpha = .12 + near * .6;
      for (let c = 0; c < COLS; c++) {
        const u = c / (COLS - 1) - .5;
        const x = width / 2 + u * spread;
        if (x < -4 || x > width + 4) continue;
        const wave = Math.sin(c * .34 + t * .9) + Math.cos(r * .55 - t * .7 + c * .12);
        let y = y0 - wave * (3 + near * 13);
        const dx = x - pointer.x, dy = y0 - pointer.y;
        y -= Math.exp(-(dx * dx + dy * dy) / 14000) * 34 * pointer.power;
        ctx.fillStyle = palette[Math.min(2, Math.floor((wave + 2) * .75))];
        ctx.fillRect(x, y, size, size);
      }
    }
  }
  const loop = (time) => {
    frame = 0;
    if (!visible || document.hidden || calm.matches) return;
    if (time - last > 30) { last = time; draw(time); }
    frame = requestAnimationFrame(loop);
  };
  const start = () => { if (!frame) frame = requestAnimationFrame(loop); };

  colours();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(canvas);
  document.addEventListener("visibilitychange", start);
  addEventListener("modechange", () => { colours(); draw(1200); });
  canvas.parentElement.addEventListener("pointermove", (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left; pointer.y = event.clientY - box.top; pointer.goal = 1;
  }, { passive: true });
  canvas.parentElement.addEventListener("pointerleave", () => { pointer.goal = 0; });
}
