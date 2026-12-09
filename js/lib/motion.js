// Пользователь просил систему уменьшить движение — анимации отключаем
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
