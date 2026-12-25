/*
 * Язык сайта: текущий язык, перевод по ключу и подписка на смену языка.
 * Модуль ничего не знает о блоках страницы: блоки сами подписываются через onLangChange.
 */
import { TRANSLATIONS } from "./data/translations.js";
import { getHTMLElements } from "./lib/selector.js";
import { store } from "./lib/storage.js";

let currentLang = store.get("siteLang") || "ru";
const listeners = [];

export const getLang = () => currentLang;

// Перевод по ключу: сначала текущий язык, потом русский, иначе сам ключ
export const t = (key) =>
  (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.ru[key] || key;

// Выбирает вариант для текущего языка из объекта вида { ru: ..., kk: ... }
export const pick = (item) => item[currentLang] || item.ru;

// Подписка на смену языка: fn вызывается при каждом применении языка
export const onLangChange = (fn) => listeners.push(fn);

function applyLanguage() {
  document.documentElement.lang = currentLang;
  getHTMLElements("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  getHTMLElements(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
  listeners.forEach((fn) => fn(currentLang));
}

export function setLanguage(lang) {
  currentLang = lang;
  store.set("siteLang", lang);
  applyLanguage();
}

// Вызывать последним, после init всех блоков: первое применение языка
// заодно делает первую отрисовку всех подписавшихся блоков
export function initI18n() {
  getHTMLElements(".lang-switch button").forEach((btn) =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang)),
  );
  applyLanguage();
}
