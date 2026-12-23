/* Блоки «Почему мы», «Знакомо?», сравнение и вопросы — рисуются из data/content.js */
import { CONTENT } from "../data/content.js";
import { pick, onLangChange } from "../i18n.js";
import { addReveal } from "../lib/reveal.js";

function renderContent() {
  const why = document.getElementById("why-list");
  why.innerHTML = CONTENT.why
    .map(
      (w) => `
    <div class="why__item">
      <div class="why__icon"><svg><use href="#i-${w.icon}"/></svg></div>
      <h3>${pick(w).t}</h3>
      <p>${pick(w).d}</p>
    </div>`,
    )
    .join("");

  const pains = document.getElementById("pains-list");
  pains.innerHTML = CONTENT.pains
    .map(
      (p) => `
    <div class="pain">
      <p class="pain__q">${pick(p).q}</p>
      <p class="pain__a">${pick(p).a}</p>
    </div>`,
    )
    .join("");

  const li = (icon) => (text) => `<li><svg><use href="#i-${icon}"/></svg>${text}</li>`;
  document.getElementById("compare-self").innerHTML = pick(CONTENT.compare.self)
    .map(li("cross"))
    .join("");
  document.getElementById("compare-us").innerHTML = pick(CONTENT.compare.us)
    .map(li("check"))
    .join("");

  const faq = document.getElementById("faq-list");
  faq.innerHTML = CONTENT.faq
    .map(
      (f) => `
    <details class="faq__item">
      <summary>${pick(f).q}<span class="faq__plus"></span></summary>
      <p>${pick(f).a}</p>
    </details>`,
    )
    .join("");

  addReveal(why.querySelectorAll(".why__item"), "up", 0.08);
  addReveal(pains.querySelectorAll(".pain"), "up", 0.1);
  addReveal(faq.querySelectorAll(".faq__item"), "up", 0.06);
}

export function initContent() {
  onLangChange(renderContent);
}
