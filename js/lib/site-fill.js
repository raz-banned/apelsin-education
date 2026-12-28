/*
 * Подставляет данные из js/data/site.js в элементы с data-site="ключ".
 * Обычные ключи (legalName, bin, ...) — просто текст.
 * Особые ключи — в таблице SPECIAL: у каждого своя функция.
 * Запасного текста в HTML нет намеренно: вторая копия разошлась бы с site.js.
 */
import { SITE } from "../data/site.js";
import { getHTMLElements } from "./selector.js";

const SVG_NS = "http://www.w3.org/2000/svg";

// "+77084253255" → "+7 (708) 425-32-55"; номер в другом формате возвращается как есть
export function formatPhone(phone) {
  const m = /^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(phone);
  return m ? `+7 (${m[1]}) ${m[2]}-${m[3]}-${m[4]}` : phone;
}

// Ссылка на соцсеть: значок из <symbol id="i-имя"> в index.html, а если его нет — название текстом.
// Элементы собираются через createElement, а не innerHTML: так строка из данных
// никогда не станет HTML-кодом на странице
function socialItem({ name, url }) {
  // Только https: ссылка вида javascript:... выполнила бы код при нажатии
  if (typeof name !== "string" || typeof url !== "string") {
    console.warn("site.js: соцсеть пропущена — нужны name и url", { name, url });
    return null;
  }
  if (!url.startsWith("https://")) {
    console.warn(`site.js: соцсеть ${name} пропущена — ссылка не https`);
    return null;
  }
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", name); // у ссылки-значка нет текста: имя нужно экранным дикторам
  a.title = name;

  const iconId = `i-${name.toLowerCase()}`;
  if (document.getElementById(iconId)) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `#${iconId}`);
    svg.append(use);
    a.append(svg);
  } else {
    a.textContent = name;
  }

  const li = document.createElement("li");
  li.append(a);
  return li;
}

const SPECIAL = {
  // Текст — номер в читаемом виде; у ссылки ещё и звонок по нажатию
  phone(el) {
    el.textContent = formatPhone(SITE.phone);
    if (el.tagName === "A") el.href = `tel:${SITE.phone}`;
  },
  // Только адрес ссылки: текст и значок написаны в HTML. Нет WhatsApp — прячем ссылку
  whatsapp(el) {
    if (!SITE.whatsapp) {
      el.hidden = true;
      return;
    }
    if (el.tagName === "A") el.href = `https://wa.me/${SITE.phone.replace(/\D/g, "")}`;
  },
  // Только адрес ссылки: текст кнопки переводится через data-i18n
  abroadForm(el) {
    el.href = SITE.abroadForm;
  },
  // Ставится на список (<ul>): одна ссылка не может содержать другие ссылки
  socials(el) {
    // Сначала собираем, потом очищаем: если сборка упадёт, старое содержимое останется.
    // Не replaceChildren: его нет в Safari до 14
    const items = SITE.socials.map(socialItem).filter(Boolean);
    el.textContent = "";
    el.append(...items);
  },
};

// Ошибка в одном элементе не должна ломать остальную страницу: в main.js после
// fillSite запускаются почти все блоки и initI18n, который рисует тексты
export function fillSite() {
  getHTMLElements("[data-site]").forEach((el) => {
    try {
      fillElement(el);
    } catch (err) {
      console.error(`site.js: не удалось вывести "${el.dataset.site}"`, err);
    }
  });
}

function fillElement(el) {
  const key = el.dataset.site;
  // hasOwnProperty, а не Object.hasOwn: тот появился только в Safari 15.4, и на старых
  // iPhone политика осталась бы без реквизитов. Собственный ключ, а не `in`: `in` нашёл бы toString
  if (!Object.prototype.hasOwnProperty.call(SITE, key)) {
    console.warn(`site.js: нет ключа "${key}"`);
    return;
  }
  if (Object.prototype.hasOwnProperty.call(SPECIAL, key)) {
    SPECIAL[key](el);
    return;
  }
  // Остальное подставляем только как текст: список или true/false так не вывести
  if (typeof SITE[key] !== "string") {
    console.warn(`site.js: "${key}" — не текст и нет в SPECIAL, через data-site его не вывести`);
    return;
  }
  el.textContent = SITE[key];
}
