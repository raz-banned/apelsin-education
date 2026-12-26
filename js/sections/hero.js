/* Главный экран: счётчик языков, карточка слов, наклон за курсором, параллакс */
import { HERO_WORDS } from "../data/hero-words.js";
import { LANGUAGES } from "../data/languages.js";
import { pick, onLangChange } from "../i18n.js";
import { reduceMotion } from "../lib/motion.js";
import { getHTMLElement } from "../lib/selector.js";

let wordIndex = 0;

function showWord(i) {
  const w = HERO_WORDS[i];
  /** @type {HTMLImageElement}  */ (document.getElementById("wc-flag")).src = w.flag;
  document.getElementById("wc-code").textContent = w.code;
  const wordEl = document.getElementById("wc-word");
  wordEl.textContent = w.word;
  wordEl.classList.toggle("is-long", w.word.length > 6); // длинные слова чуть мельче
  document.getElementById("wc-tr").textContent = w.tr;
  const meaning = pick(w.meaning);
  document.getElementById("wc-translation").textContent = meaning;
  // Слово на языке сайта (Hello на английской версии) не переводим: перевод совпал бы со словом
  document.getElementById("wordcard-body").classList.toggle("no-translation", meaning === w.word);
  document
    .querySelectorAll("#wc-dots span")
    .forEach((d, j) => d.classList.toggle("active", j === i));
}

function nextWord() {
  wordIndex = (wordIndex + 1) % HERO_WORDS.length;
  if (reduceMotion) return showWord(wordIndex);
  // Карточка «переворачивается» (CSS-анимация .flip), слово меняется в середине поворота
  const body = document.getElementById("wordcard-body");
  body.classList.remove("flip");
  void body.offsetWidth;
  body.classList.add("flip");
  setTimeout(() => showWord(wordIndex), 320);
}

function initWordCard() {
  document.getElementById("wc-dots").innerHTML = HERO_WORDS.map(() => "<span></span>").join("");
  showWord(0);
  const body = document.getElementById("wordcard-body");
  body.addEventListener("animationend", () => body.classList.remove("flip"));
  setInterval(() => {
    if (!document.hidden) nextWord();
  }, 3200);
  onLangChange(() => showWord(wordIndex));
}

// Наклон карточки за курсором
function initTilt() {
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  const card = document.getElementById("wordcard");
  const visual = getHTMLElement(".hero__visual");
  visual.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    card.style.setProperty("--gx", (x + 0.5) * 100 + "%");
    card.style.setProperty("--gy", (y + 0.5) * 100 + "%");
  });
  visual.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
}

// Лёгкий параллакс: карточки уходят чуть медленнее страницы
function initParallax() {
  const heroStage = document.getElementById("hero-stage");
  if (!heroStage || reduceMotion) return;
  let ticking = false;
  const onScroll = () => {
    const y = scrollY;
    if (y < innerHeight) heroStage.style.transform = `translateY(${y * 0.18}px)`;
    ticking = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
  onScroll();
}

export function initHero() {
  // Экзамены (IELTS и т.п.) отдельными языками не считаем
  document.getElementById("lang-count").textContent = LANGUAGES.filter(
    (l) => !l.exam,
  ).length.toString();
  initWordCard();
  initTilt();
  initParallax();
}
