/* Подвал. Контакты пока прописаны в index.html — позже переедут в отдельный файл данных */

export function initFooter() {
  document.getElementById("year").textContent = new Date().getFullYear();
}
