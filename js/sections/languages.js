/* Блок «Языки»: карточки курсов и фильтр онлайн / офлайн */
import { LANGUAGES } from "../data/languages.js";
import { t, pick, onLangChange } from "../i18n.js";
import { addReveal } from "../lib/reveal.js";
import { getHTMLElements } from "../lib/selector.js";
import { chooseLanguage } from "./signup.js";

/** @typedef {import('../types.js').Format | 'all'} Filter */

/** @type {Filter} */
let currentFilter = "all";

const formatPrice = (n) => n.toLocaleString("ru-RU");

function renderCards() {
  const box = document.getElementById("cards");
  const list = LANGUAGES.filter(
    (l) => currentFilter === "all" || l.formats.includes(currentFilter),
  );

  const cards = list
    .map(
      (l) => `
    <article class="card${l.exam ? " card--exam" : ""}" style="--accent:${l.color}">
      ${l.exam ? `<span class="card__badge">${t("card.exam")}</span>` : ""}
      <img class="card__flag" src="${l.flag}" alt="" loading="lazy">
      <h3>${pick(l.name)}</h3>
      <p>${pick(l.description)}</p>
      <div class="card__tags">
        ${l.formats.map((f) => `<span class="tag tag--${f}">${t("format." + f)}</span>`).join("")}
      </div>
      <div class="card__levels"><b>${l.levelsLabel ? pick(l.levelsLabel) : t("card.levels")}:</b> ${l.levels.join(" · ")}</div>
      <div class="card__bottom">
        <span class="card__price">${t("card.price").replace("{price}", formatPrice(l.price))}</span>
        <a href="#signup" class="btn btn--small" data-choose="${l.id}">${t("card.signup")}</a>
      </div>
    </article>`,
    )
    .join("");

  const soon = `
    <article class="card card--soon">
      <div class="card__soon-icon"><svg><use href="#i-globe"/></svg></div>
      <h3>${t("langs.soon")}</h3>
      <p>${t("langs.soonText")}</p>
    </article>`;

  box.innerHTML = list.length ? cards + soon : `<p class="empty">${t("langs.empty")}</p>`;
  addReveal(box.querySelectorAll(".card"), "up", 0.12);
}

export function initLanguages() {
  getHTMLElements(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      currentFilter = /** @type {Filter} */ (btn.dataset.filter);
      document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
      renderCards();
    }),
  );

  // Кнопка «Записаться» в карточке подставляет язык в форму
  document.getElementById("cards").addEventListener("click", (e) => {
    /** @type {HTMLElement} */
    const link = /** @type {HTMLElement} */ (e.target).closest("[data-choose]");
    if (link) chooseLanguage(link.dataset.choose);
  });

  onLangChange(renderCards);
}
