import { categories, projects } from "../content.js";
import { $, $$, calm, h, icon, imageUrl, link } from "./dom.js";

const picture = (image, eager) => h("img", {
  src: imageUrl(image.src), width: image.w, height: image.h, alt: image.alt, loading: eager ? "eager" : "lazy", decoding: "async"
});
const stats = (project) => project.stats && h("dl", { class: "stats" }, project.stats.map(([value, label]) => h("div", {}, h("dt", {}, value), h("dd", {}, label))));
const tags = (project) => project.tech.length > 0 && h("ul", { class: "tags", "aria-label": "Built with" }, project.tech.map((name, i) => h("li", { "--i": i }, name)));

function card(project) {
  const open = h("button", { class: "shot", type: "button", "data-open": project.id, "aria-label": `View details of ${project.title}` },
    picture(project.images[0]), h("span", { class: "shot-arrow" }, icon("arrow")));
  return h("article", { class: `project ${project.featured ? "big" : "small"}`, "data-id": project.id, "data-reveal": true, "data-light": true, "--tone": project.tone },
    h("div", { class: "stage", "data-tilt": project.featured }, open),
    h("div", { class: "info" },
      h("p", { class: `status${project.status === "Live" ? " live" : ""}` }, project.status),
      h("h3", {}, project.title),
      h("p", {}, project.summary),
      project.featured && stats(project),
      tags(project),
      h("div", { class: "actions" },
        project.live && link(project.live.url, { class: "btn main" }, project.live.text, icon("out")),
        h("button", { class: "btn", type: "button", "data-open": project.id }, "View details"),
        project.source && link(project.source, { class: "text-link", "aria-label": `Source code for ${project.title}` }, icon("github"), "Source code"))));
}

export function renderProjects() {
  $("#featured").append(...projects.filter((p) => p.featured).map(card));
  $("#more").append(...projects.filter((p) => !p.featured).map(card));
}

export function initFilter() {
  const bar = $("#filters");
  const matches = (name, project) => name === "All projects" || project.in.includes(name);
  const apply = (name) => {
    $$("button", bar).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.name === name)));
    projects.forEach((p) => { $(`.project[data-id="${p.id}"]`).hidden = !matches(name, p); });
    const rest = projects.filter((p) => !p.featured && matches(name, p)).length;
    $("#more-title").hidden = $("#more").hidden = rest === 0;
    const total = projects.filter((p) => matches(name, p)).length;
    $("#filter-count").textContent = `Showing ${total} ${total === 1 ? "project" : "projects"}`;
  };
  bar.append(...["All projects", ...categories].map((name) => h("button", {
    type: "button", "data-name": name, "aria-pressed": String(name === "All projects"),
    onclick: () => document.startViewTransition && !calm.matches ? document.startViewTransition(() => apply(name)) : apply(name)
  }, name, h("span", { "aria-hidden": "true" }, String(projects.filter((p) => matches(name, p)).length)))));
}

// Project details: one <dialog>, with a link of its own (#project-dhaka-city) that survives a refresh.
export function initDetails() {
  const dialog = $("#details");
  const body = $("#details-body");
  const list = (title, items) => items && h("section", {}, h("h3", {}, title), h("ul", { class: "ticks" }, items.map((t) => h("li", {}, t))));

  function fill(project) {
    const at = projects.indexOf(project);
    const step = (by) => projects[(at + by + projects.length) % projects.length];
    const main = picture(project.images[0], true);
    const thumbs = project.images.length > 1 && h("div", { class: "thumbs" }, project.images.map((image, i) => h("button", {
      type: "button", "aria-label": `Show screenshot: ${image.alt}`, "aria-pressed": String(i === 0),
      onclick: (event) => {
        main.src = imageUrl(image.src); main.alt = image.alt; main.width = image.w; main.height = image.h;
        $$("button", event.currentTarget.parentNode).forEach((b) => b.setAttribute("aria-pressed", String(b === event.currentTarget)));
      }
    }, h("img", { src: imageUrl(image.src), alt: "", width: image.w, height: image.h }))));
    dialog.style.setProperty("--tone", project.tone);
    body.replaceChildren(
      h("div", { class: "case-media" }, main), thumbs || "",
      h("div", { class: "case-head" },
        h("div", {}, h("p", { class: "status" }, project.status), h("h2", { id: "details-title", tabindex: "-1" }, project.title), h("p", { class: "case-lead" }, project.summary), stats(project)),
        h("div", { class: "actions" },
          project.live && link(project.live.url, { class: "btn main" }, project.live.text, icon("out")),
          project.source && link(project.source, { class: "btn" }, icon("github"), "Source code"),
          project.note && h("p", { class: "soft" }, project.note))),
      h("div", { class: "case-grid" },
        h("section", {}, h("h3", {}, "Purpose"), h("p", {}, project.purpose)),
        project.tech.length > 0 && h("section", {}, h("h3", {}, "Built with"), tags(project)),
        list("What it does", project.features), list("Worth knowing", project.highlights) || ""),
      h("nav", { class: "case-nav", "aria-label": "Other projects" },
        h("button", { type: "button", class: "btn", "data-open": step(-1).id }, `Previous: ${step(-1).title}`),
        h("button", { type: "button", class: "btn", "data-open": step(1).id }, `Next: ${step(1).title}`)));
    dialog.scrollTop = 0;
  }

  const fromHash = () => projects.find((p) => location.hash === `#project-${p.id}`);
  let opener = null;
  function sync() {
    const project = fromHash();
    if (project) {
      fill(project);
      if (!dialog.open) { dialog.showModal(); document.documentElement.classList.add("locked"); }
      $("#details-title").focus({ preventScroll: true });
    } else if (dialog.open) dialog.close();
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open]");
    if (!button) return;
    if (!dialog.contains(button)) opener = button;
    const url = `#project-${button.dataset.open}`;
    if (dialog.open) history.replaceState(null, "", url); else history.pushState(null, "", url);
    sync();
  });
  $("#details-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("locked");
    if (fromHash()) history.replaceState(null, "", "#projects");
    opener?.focus({ preventScroll: true });
  });
  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  sync();
}
