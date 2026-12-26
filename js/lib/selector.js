/**
 * @param {string} selector
 */
const getHTMLElement = (selector) => /** @type {HTMLElement} */ (document.querySelector(selector));

/**
 * @param {string} selectors
 */
const getHTMLElements = (selectors) =>
  /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(selectors));

export { getHTMLElement, getHTMLElements };
