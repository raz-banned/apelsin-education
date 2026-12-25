/* Плавное появление элементов при прокрутке */
import { reduceMotion } from "./motion.js";
import { getHTMLElements } from "./selector.js";

const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
      )
    : null;

// Помечает элементы для анимации: type — откуда появляется, step — задержка между соседями (сек)
export function addReveal(elements, type = "up", step = 0) {
  elements.forEach((el, i) => {
    if (reduceMotion || !revealObserver) return;
    el.classList.add("reveal", "reveal--" + type);
    el.style.setProperty("--delay", (i * step).toFixed(2) + "s");
    // После появления убираем классы, чтобы не мешать hover-эффектам
    el.addEventListener("transitionend", function done(e) {
      if (e.target !== el || !el.classList.contains("is-visible")) return;
      el.classList.remove("reveal", "reveal--" + type, "is-visible");
      el.style.removeProperty("--delay");
      el.removeEventListener("transitionend", done);
    });
    revealObserver.observe(el);
  });
}

// Статичные элементы страницы (то, что рисуется из данных, анимирует свой блок)
export function initReveal() {
  const groups = /** @type {const} */ ([
    // [что анимировать, откуда, задержка между элементами]
    [".hero__content > *", "up", 0.12],
    [".hero__visual", "zoom", 0],
    [".bubble", "pop", 0.2],
    [".section h2", "up", 0],
    [".section__subtitle", "up", 0],
    [".filters", "up", 0],
    [".format", "up", 0.15],
    [".step", "up", 0.12],
    [".about__text", "left", 0],
    [".fact", "pop", 0.1],
    [".compare__col--self", "left", 0],
    [".compare__col--us", "right", 0],
    [".signup > div", "left", 0],
    [".form", "right", 0],
    [".footer__inner > *", "up", 0.1],
  ]);
  groups.forEach(([selector, type, step]) =>
    addReveal(document.querySelectorAll(selector), type, step),
  );

  // Облачки появляются после апельсина
  getHTMLElements(".bubble").forEach((b, i) => b.style.setProperty("--delay", 0.5 + i * 0.2 + "s"));
}
