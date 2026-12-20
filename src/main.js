import { $ } from "./js/dom.js";
import { initField } from "./js/field.js";
import { initPointer, initReveals, initScrollScenes } from "./js/motion.js";
import { initNav, initTheme } from "./js/nav.js";
import { initDetails, initFilter, renderProjects } from "./js/projects.js";
import { initCopy, renderContacts, renderSkills, renderTimeline } from "./js/sections.js";

renderContacts();
renderProjects();
renderTimeline();
renderSkills();

initTheme();
initNav();
initFilter();
initDetails();
initCopy();
initReveals();
initScrollScenes();
initPointer();
initField($("#field"));
