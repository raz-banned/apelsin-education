/*
 * Подставляет реквизиты из js/data/site.js в элементы с data-site="ключ".
 * Ссылке с data-site="phone" заодно ставит href="tel:...".
 * Запасного текста в HTML нет намеренно: вторая копия разошлась бы с site.js.
 */
import { SITE } from "../data/site.js";

// "+77084253255" → "+7 (708) 425-32-55"; номер в другом формате возвращается как есть
export function formatPhone(phone) {
  const m = /^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(phone);
  return m ? `+7 (${m[1]}) ${m[2]}-${m[3]}-${m[4]}` : phone;
}

export function fillSite(root = document) {
  root.querySelectorAll("[data-site]").forEach((el) => {
    const key = el.dataset.site;
    if (!Object.hasOwn(SITE, key)) {
      console.warn(`site.js: нет ключа "${key}"`);
      return;
    }
    if (key === "phone") {
      el.textContent = formatPhone(SITE.phone);
      if (el.tagName === "A") el.href = `tel:${SITE.phone}`;
    } else {
      el.textContent = SITE[key];
    }
  });
}
