/* Форма записи на пробный урок */
import { LANGUAGES } from "../data/languages.js";
import { t, pick, onLangChange } from "../i18n.js";

const getLanguageSelect = () =>
  /** @type HTMLSelectElement */ (document.getElementById("form-language"));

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

function onSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("form-message");
  const data = Object.fromEntries(new FormData(form));
  const isFilled =
    typeof data.name === "string" &&
    typeof data.phone === "string" &&
    data.name.trim() &&
    data.phone.trim();

  if (!isFilled) {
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
}

export function initSignup() {
  document.getElementById("form").addEventListener("submit", onSubmit);
  const select = document.getElementById("form-language");
  select.addEventListener("animationend", () => select.classList.remove("is-picked"));
  onLangChange(renderLanguageSelect);
}
