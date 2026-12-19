/* Подвал: год и контакты из js/data/site.js (телефон, WhatsApp, соцсети) */
import { fillSite } from "../lib/site-fill.js";

export function initFooter() {
  document.getElementById("year").textContent = new Date().getFullYear();
  fillSite(document.querySelector(".footer"));
}
