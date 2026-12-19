/* Форма записи на пробный урок */
import { LANGUAGES } from "../data/languages.js";
import { t, pick, onLangChange } from "../i18n.js";

function renderLanguageSelect() {
  const select = document.getElementById("form-language");
  const selected = select.value;
  select.innerHTML = LANGUAGES.map((l) => `<option value="${l.id}">${pick(l.name)}</option>`).join("");
  if (selected) select.value = selected;
}

// Подставляет язык в форму (кнопка «Записаться» в карточке языка)
export function chooseLanguage(id) {
  document.getElementById("form-language").value = id;
}

function onSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("form-message");
  const data = Object.fromEntries(new FormData(form));

  if (!data.name.trim() || !data.phone.trim()) {
    msg.textContent = t("form.error");
    msg.className = "form__message error";
    return;
  }

  // Без согласия не отправляем: показываем причину и ставим фокус на галочку,
  // чтобы было видно, где кликнуть (работает и на телефоне, и с клавиатуры)
  if (!form.elements.consent.checked) {
    msg.textContent = t("form.consentError");
    msg.className = "form__message error";
    form.elements.consent.focus();
    return;
  }

  // TODO: отправка заявки в Telegram (предварительно, ждёт ответа юриста — см. privacy.html).
  // Только через серверный обработчик, который хранит токен бота: токен в браузерном JS
  // виден любому посетителю. Сервер тоже получает данные — указать его в privacy.html п. 5.2.
  console.log("Заявка:", data);

  msg.textContent = t("form.success");
  msg.className = "form__message success";
  form.reset();
  renderLanguageSelect();
}

export function initSignup() {
  document.getElementById("form").addEventListener("submit", onSubmit);
  onLangChange(renderLanguageSelect);
}
