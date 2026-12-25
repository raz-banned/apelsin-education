/* Подвал: год */
export function initFooter() {
  document.getElementById("year").textContent = new Date().getFullYear().toString();
}
