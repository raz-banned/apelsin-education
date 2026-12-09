/* Шапка: мобильное меню, полоска прогресса прокрутки, тень шапки при прокрутке */

export function initHeader() {
  const nav = document.getElementById("nav");
  document
    .getElementById("burger")
    .addEventListener("click", () => nav.classList.toggle("open"));
  document
    .querySelectorAll(".nav a")
    .forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open")),
    );

  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("header");
  let ticking = false;

  function onScroll() {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle("scrolled", y > 10);
    ticking = false;
  }

  // Не чаще одного раза за кадр
  addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  onScroll();
}
