// Наибольшая длина полей. Те же числа — в maxlength у полей формы в index.html
export const FIELD_LIMITS = { name: 100, phone: 30 };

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
