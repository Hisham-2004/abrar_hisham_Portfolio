import { contact, projects, skills, timeline } from "../content.js";
import { $, $$, h, icon, link } from "./dom.js";

// Lets a long email break before the @ on narrow screens.
const value = (text) => h("span", { class: "value" }, text.split(/(?=@)/).flatMap((part, i) => i ? [h("wbr"), part] : [part]));

export function renderContacts() {
  $("#hero-contacts").append(...contact.map((c) => h("li", {},
    link(c.url, {}, h("span", { class: "orb" }, icon(c.icon)), h("strong", {}, c.label), value(c.text)))));

  $("#contact-cards").append(...contact.map((c) => h("li", { "data-light": true, "data-reveal": true },
    link(c.url, {}, h("span", { class: "orb" }, icon(c.icon)), h("span", {}, h("strong", {}, c.label), value(c.text)), icon("out")))));
}

export function initCopy() {
  const button = $("#copy-email");
  const email = contact[0].text;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      button.lastChild.textContent = "Email copied";
    } catch {
      button.lastChild.textContent = email;
    }
    setTimeout(() => { button.lastChild.textContent = "Copy email"; }, 2500);
  });
}

export function renderTimeline() {
  $("#timeline").append(...timeline.map((t) => h("li", { "data-reveal": true },
    h("span", { class: "node" }, icon(t.icon)),
    h("p", { class: "when" }, t.when),
    h("div", { class: "entry" }, h("h3", {}, t.what), h("p", {}, t.where), t.detail && h("p", { class: "soft" }, t.detail)))));
}

export function renderSkills() {
  $("#skill-cards").append(...skills.map((group) => {
    const line = h("p", { class: "used", "aria-live": "polite" });
    const items = group.items.map((name) => {
      const used = projects.filter((p) => p.tech.includes(name)).map((p) => p.title);
      if (!used.length) return h("li", {}, h("span", { class: "tag" }, name));
      return h("li", {}, h("button", {
        type: "button", class: "tag", "aria-pressed": "false",
        onclick: (event) => {
          const on = event.currentTarget.getAttribute("aria-pressed") !== "true";
          $$("button", line.parentNode).forEach((b) => b.setAttribute("aria-pressed", "false"));
          event.currentTarget.setAttribute("aria-pressed", String(on));
          line.textContent = on ? `${name} is used in ${used.join(", ")}.` : "";
        }
      }, name));
    });
    return h("article", { class: "skill", "data-light": true, "data-reveal": true },
      h("span", { class: "orb" }, icon(group.icon)), h("h3", {}, group.title), h("ul", { class: "tags" }, items), line);
  }));
}
