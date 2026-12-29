/* Форма записи на пробный урок */
import { LANGUAGES } from "../data/languages.js";
import { t, pick, onLangChange } from "../i18n.js";
import { SITE } from "../data/site.js";
import { formatPhone } from "../lib/site-fill.js";
import { isFormFilled, normalizePhone } from "../lib/validate.js";

const SEND_TIMEOUT = 15000; // больше, чем TELEGRAM_TIMEOUT в api/signup.js: сервер ответит первым

const getLanguageSelect = () =>
  /** @type {HTMLSelectElement} */ (document.getElementById("form-language"));

function renderLanguageSelect() {
  const select = getLanguageSelect();
  const selected = select.value;
  select.innerHTML = LANGUAGES.map((l) => `<option value="${l.id}">${pick(l.name)}</option>`).join(
    "",
  );
  if (selected) select.value = selected;
}

// Подсвечивает поле, когда посетитель до него доберётся: страница ещё прокручивается
// к форме, а на маленьком экране поле может остаться ниже края
const pickedObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-picked");
            pickedObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.9 },
      )
    : null;

// Подставляет язык в форму (кнопка «Записаться» в карточке языка)
export function chooseLanguage(id) {
  const select = getLanguageSelect();
  select.value = id;
  if (!pickedObserver) return;
  select.classList.remove("is-picked");
  pickedObserver.unobserve(select); // иначе повторный выбор не запустит проверку заново
  pickedObserver.observe(select);
}

async function sendSignup(data) {
  // Не AbortSignal.timeout: его нет в Safari до 16
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT);
  try {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    // Тело тоже проверяем: статус 200 с HTML вместо JSON — это не наша функция
    return res.ok && (await res.json()).ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function onSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("form-message");
  const data = Object.fromEntries(new FormData(form));

  if (!isFormFilled(data)) {
    msg.textContent = t("form.error");
    msg.className = "form__message error";
    return;
  }

  if (!normalizePhone(data.phone)) {
    msg.textContent = t("form.phoneError");
    msg.className = "form__message error";
    return;
  }

  // Кнопка выключена, пока ждём ответа: иначе двойное нажатие отправит две заявки
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  msg.textContent = t("form.sending");
  msg.className = "form__message";
  const sent = await sendSignup(data);
  button.disabled = false;

  // Поля не очищаем: посетитель сможет повторить, не вводя всё заново
  if (!sent) {
    msg.textContent = `${t("form.sendError")} ${formatPhone(SITE.phone)}`;
    msg.className = "form__message error";
    return;
  }

  msg.textContent = t("form.success");
  msg.className = "form__message success";
  form.reset();
  renderLanguageSelect();
}

export function initSignup() {
  document.getElementById("form").addEventListener("submit", onSubmit);
  const select = document.getElementById("form-language");
  select.addEventListener("animationend", () => select.classList.remove("is-picked"));
  onLangChange(renderLanguageSelect);
}
