// Наибольшая длина полей. Те же числа — в maxlength у полей формы в index.html
export const FIELD_LIMITS = { name: 60, phone: 30 };

/**
 * @param {unknown} value
 * @returns {boolean}
 */
const nonEmptyString = (value) => typeof value === "string" && !!value.trim();

/**
 * @param {Record<string, FormDataEntryValue>} data
 * @returns {boolean}
 */
export function isFormFilled(data) {
  return nonEmptyString(data.name) && nonEmptyString(data.phone);
}

/**
 * Приводит телефон к виду +77001234567 или возвращает null, если это не похоже на номер.
 * Номер без «+» принимаем, только если это 11 цифр с 7 или 8 в начале. Десять цифр не дополняем:
 * 7708123456 — это и номер без кода страны, и +7 708… с пропущенной цифрой.
 * @param {unknown} value
 * @returns {string | null}
 */
export function normalizePhone(value) {
  if (typeof value !== "string") return null;
  // \p{Cf} — невидимые символы: они попадают в номер при копировании из контактов
  const phone = value.replace(/\p{Cf}/gu, "").trim();
  if (!/^\+?[\d\s().‐-–-]+$/.test(phone)) return null;

  const digits = phone.replace(/\D/g, "");
  if (!phone.startsWith("+")) return /^[78]\d{10}$/.test(digits) ? `+7${digits.slice(1)}` : null;

  // «+44 (0)20 …»: ноль в скобках набирают только внутри страны, в полном номере его нет
  const full = phone.replace("(0)", "").replace(/\D/g, "");
  // «+8 700 …» — местная восьмёрка с лишним плюсом. Стран с кодами +87 и +89 нет
  if (/^8[79]/.test(full)) return null;
  // +7 — Казахстан и Россия, длина известна точно. Для других стран — общие границы:
  // не больше 15 цифр по стандарту E.164, а меньше 8 — почти наверняка недописанный номер
  if (full.startsWith("7")) return full.length === 11 ? `+${full}` : null;
  return /^[1-9]\d{7,14}$/.test(full) ? `+${full}` : null;
}
