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
