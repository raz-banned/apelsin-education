// Безопасная работа с localStorage (в некоторых браузерах/фреймах он недоступен)
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
};

let currentLang = store.get("siteLang") || "ru";
let currentFilter = "all";

const t = (key) => (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.ru[key] || key;
const formatPrice = (n) => n.toLocaleString("ru-RU");

/* ---------- Перевод страницы ---------- */
function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
  renderCards();
  renderLanguageSelect();
  renderContent();
  updateThemeButton();
  showWord(wordIndex);
}

/* ---------- Тема: светлая / тёмная ---------- */
function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const btn = document.getElementById("theme-toggle");
  btn.title = t(isDark ? "theme.light" : "theme.dark");
  btn.setAttribute("aria-label", btn.title);
}

document.getElementById("theme-toggle").addEventListener("click", (e) => {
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

  // Новая тема расходится кругом от кнопки (если браузер поддерживает)
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduceMotion) return apply();

  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 320, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
    );
  });
});

function setLanguage(lang) {
  currentLang = lang;
  store.set("siteLang", lang);
  applyTranslations();
}

/* ---------- Карточки языков ---------- */
function renderCards() {
  const box = document.getElementById("cards");
  const list = LANGUAGES.filter((l) => currentFilter === "all" || l.formats.includes(currentFilter));

  const cards = list.map((l) => `
    <article class="card${l.exam ? " card--exam" : ""}" style="--accent:${l.color}">
      ${l.exam ? `<span class="card__badge">${t("card.exam")}</span>` : ""}
      <img class="card__flag" src="${l.flag}" alt="" loading="lazy">
      <h3>${l.name[currentLang] || l.name.ru}</h3>
      <p>${l.description[currentLang] || l.description.ru}</p>
      <div class="card__tags">
        ${l.formats.map((f) => `<span class="tag tag--${f}">${t("format." + f)}</span>`).join("")}
      </div>
      <div class="card__levels"><b>${l.levelsLabel ? l.levelsLabel[currentLang] || l.levelsLabel.ru : t("card.levels")}:</b> ${l.levels.join(" · ")}</div>
      <div class="card__bottom">
        <span class="card__price">${t("card.price").replace("{price}", formatPrice(l.price))}</span>
        <a href="#signup" class="btn btn--small" data-choose="${l.id}">${t("card.signup")}</a>
      </div>
    </article>`).join("");

  const soon = `
    <article class="card card--soon">
      <div class="card__soon-icon"><svg><use href="#i-globe"/></svg></div>
      <h3>${t("langs.soon")}</h3>
      <p>${t("langs.soonText")}</p>
    </article>`;

  box.innerHTML = list.length ? cards + soon : `<p class="empty">${t("langs.empty")}</p>`;
  addReveal(box.querySelectorAll(".card"), "up", 0.12);
}

/* ---------- Блоки «Почему мы», «Знакомо?», сравнение, вопросы ---------- */
const pick = (item) => item[currentLang] || item.ru;

function renderContent() {
  const why = document.getElementById("why-list");
  why.innerHTML = CONTENT.why.map((w) => `
    <div class="why__item">
      <div class="why__icon"><svg><use href="#i-${w.icon}"/></svg></div>
      <h3>${pick(w).t}</h3>
      <p>${pick(w).d}</p>
    </div>`).join("");

  const pains = document.getElementById("pains-list");
  pains.innerHTML = CONTENT.pains.map((p) => `
    <div class="pain">
      <p class="pain__q">${pick(p).q}</p>
      <p class="pain__a">${pick(p).a}</p>
    </div>`).join("");

  const li = (icon) => (text) => `<li><svg><use href="#i-${icon}"/></svg>${text}</li>`;
  document.getElementById("compare-self").innerHTML = pick(CONTENT.compare.self).map(li("cross")).join("");
  document.getElementById("compare-us").innerHTML = pick(CONTENT.compare.us).map(li("check")).join("");

  const faq = document.getElementById("faq-list");
  faq.innerHTML = CONTENT.faq.map((f) => `
    <details class="faq__item">
      <summary>${pick(f).q}<span class="faq__plus"></span></summary>
      <p>${pick(f).a}</p>
    </details>`).join("");

  addReveal(why.querySelectorAll(".why__item"), "up", 0.08);
  addReveal(pains.querySelectorAll(".pain"), "up", 0.1);
  addReveal(faq.querySelectorAll(".faq__item"), "up", 0.06);
}

function renderLanguageSelect() {
  const select = document.getElementById("form-language");
  const selected = select.value;
  select.innerHTML = LANGUAGES.map(
    (l) => `<option value="${l.id}">${l.name[currentLang] || l.name.ru}</option>`
  ).join("");
  if (selected) select.value = selected;
}

/* ---------- События ---------- */
document.querySelectorAll(".lang-switch button").forEach((btn) =>
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang))
);

document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    renderCards();
  })
);

// Кнопка «Записаться» в карточке — подставляет язык в форму
document.getElementById("cards").addEventListener("click", (e) => {
  const link = e.target.closest("[data-choose]");
  if (link) document.getElementById("form-language").value = link.dataset.choose;
});

// Мобильное меню
document.getElementById("burger").addEventListener("click", () =>
  document.getElementById("nav").classList.toggle("open")
);
document.querySelectorAll(".nav a").forEach((a) =>
  a.addEventListener("click", () => document.getElementById("nav").classList.remove("open"))
);

// Форма записи
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("form-message");
  const data = Object.fromEntries(new FormData(form));

  if (!data.name.trim() || !data.phone.trim()) {
    msg.textContent = t("form.error");
    msg.className = "form__message error";
    return;
  }

  // TODO: отправка заявки на сервер / в Telegram / WhatsApp
  console.log("Заявка:", data);

  msg.textContent = t("form.success");
  msg.className = "form__message success";
  form.reset();
  renderLanguageSelect();
});

/* ---------- Карточка слов на главном экране ---------- */
// Слова для карточки: можно добавлять свои
const HERO_WORDS = [
  { flag: "img/flags/gb.svg", code: "EN", word: "Hello",     tr: "[həˈləʊ]",   ru: "Привет",  kk: "Сәлем" },
  { flag: "img/flags/cn.svg", code: "中文", word: "你好",     tr: "nǐ hǎo",     ru: "Привет",  kk: "Сәлем" },
  { flag: "img/flags/gb.svg", code: "EN", word: "Thank you", tr: "[θæŋk juː]", ru: "Спасибо", kk: "Рақмет" },
  { flag: "img/flags/cn.svg", code: "中文", word: "谢谢",     tr: "xièxie",     ru: "Спасибо", kk: "Рақмет" },
  { flag: "img/flags/gb.svg", code: "EN", word: "Friend",    tr: "[frend]",    ru: "Друг",    kk: "Дос" },
  { flag: "img/flags/cn.svg", code: "中文", word: "朋友",     tr: "péngyou",    ru: "Друг",    kk: "Дос" },
];
let wordIndex = 0;

function showWord(i) {
  const w = HERO_WORDS[i];
  document.getElementById("wc-flag").src = w.flag;
  document.getElementById("wc-code").textContent = w.code;
  const wordEl = document.getElementById("wc-word");
  wordEl.textContent = w.word;
  wordEl.classList.toggle("is-long", w.word.length > 6); // длинные слова чуть мельче
  document.getElementById("wc-tr").textContent = w.tr;
  document.getElementById("wc-translation").textContent = w[currentLang] || w.ru;
  document.querySelectorAll("#wc-dots span").forEach((d, j) => d.classList.toggle("active", j === i));
}

function nextWord() {
  wordIndex = (wordIndex + 1) % HERO_WORDS.length;
  const body = document.getElementById("wordcard-body");
  if (reduceMotion) return showWord(wordIndex);
  // Карточка «переворачивается» (CSS-анимация .flip), слово меняется в середине поворота
  body.classList.remove("flip");
  void body.offsetWidth;
  body.classList.add("flip");
  setTimeout(() => showWord(wordIndex), 320);
}

function initFlipCleanup() {
  const body = document.getElementById("wordcard-body");
  body.addEventListener("animationend", () => body.classList.remove("flip"));
}

function initWordCard() {
  document.getElementById("wc-dots").innerHTML = HERO_WORDS.map(() => "<span></span>").join("");
  showWord(0);
  initFlipCleanup();
  setInterval(() => { if (!document.hidden) nextWord(); }, 3200);

  // Наклон карточки за курсором
  const card = document.getElementById("wordcard");
  const visual = document.querySelector(".hero__visual");
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  visual.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    card.style.setProperty("--gx", (x + 0.5) * 100 + "%");
    card.style.setProperty("--gy", (y + 0.5) * 100 + "%");
  });
  visual.addEventListener("mouseleave", () => { card.style.transform = ""; });
}

/* ---------- Плавное появление при прокрутке ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" })
  : null;

// Помечает элементы для анимации: type — откуда появляется, step — задержка между соседями (сек)
function addReveal(elements, type = "up", step = 0) {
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

function initReveal() {
  const groups = [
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
  ];
  groups.forEach(([selector, type, step]) => addReveal(document.querySelectorAll(selector), type, step));

  // Облачки появляются после апельсина
  document.querySelectorAll(".bubble").forEach((b, i) => b.style.setProperty("--delay", 0.5 + i * 0.2 + "s"));
}

/* ---------- Эффекты прокрутки ---------- */
const progressBar = document.getElementById("scroll-progress");
const header = document.getElementById("header");
const heroStage = document.getElementById("hero-stage");
let ticking = false;

function onScroll() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  header.classList.toggle("scrolled", y > 10);
  // Лёгкий параллакс: карточки уходят чуть медленнее страницы
  if (heroStage && !reduceMotion && y < innerHeight) heroStage.style.transform = `translateY(${y * 0.18}px)`;
  ticking = false;
}

addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });

/* ---------- Старт ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("lang-count").textContent = LANGUAGES.filter((l) => !l.exam).length; // экзамены не считаем языками
initReveal();
initWordCard();
applyTranslations();
onScroll();
