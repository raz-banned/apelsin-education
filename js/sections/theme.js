/*
 * Тема: светлая / тёмная.
 * Начальная тема ставится инлайн-скриптом в <head> (до отрисовки, чтобы не было «мигания»),
 * здесь — только кнопка переключения.
 */
import { t, onLangChange } from "../i18n.js";
import { store } from "../lib/storage.js";

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const btn = document.getElementById("theme-toggle");
  btn.title = t(isDark ? "theme.light" : "theme.dark");
  btn.setAttribute("aria-label", btn.title);
}

function toggleTheme(e) {
  const btn = e.currentTarget;
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";

  const apply = () => {
    document.documentElement.dataset.theme = next;
    store.set("siteTheme", next);
    updateThemeButton();
  };

  // «Пульс» вокруг кнопки
  btn.classList.remove("pulse");
  void btn.offsetWidth; // перезапуск анимации
  btn.classList.add("pulse");

  // Новая тема расходится кругом от кнопки (если браузер поддерживает).
  // Настройку движения проверяем при каждом клике: её могут поменять, пока страница открыта
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion) return apply();

  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 320, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

export function initTheme() {
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  onLangChange(updateThemeButton);
}
