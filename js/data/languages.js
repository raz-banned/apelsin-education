// @ts-check
/*
 * СПИСОК ЯЗЫКОВ / ТІЛДЕР ТІЗІМІ
 * Чтобы добавить новый язык — скопируйте один объект и измените поля.
 * Карточка, фильтр и пункт в форме записи появятся автоматически.
 * Проверять через локальный сервер, а не двойным кликом по index.html (см. README.md).
 *
 * flag:    путь к картинке флага (положите SVG/PNG в папку public/img/flags/)
 * formats: "online", "offline" — в каких форматах проходят уроки
 * price:   цена за месяц (тенге)
 *
 * Для подготовки к экзамену (IELTS, HSK, TOPIK и т.п.) добавьте:
 * exam: true          — карточка получит метку «Экзамен» и не считается отдельным языком
 * levelsLabel: {...}  — своя подпись вместо «Уровни» (например «Целевой балл»)
 */
/** @type {import("../types.js").Language[]} */
export const LANGUAGES = [
  {
    id: "english",
    flag: "/img/flags/gb.svg",
    color: "#2563eb",
    name: { ru: "Английский язык", kk: "Ағылшын тілі", en: "English" },
    description: {
      ru: "Разговорный английский, грамматика, подготовка к IELTS и экзаменам. Для детей и взрослых.",
      kk: "Ауызекі ағылшын, грамматика, IELTS және емтихандарға дайындық. Балалар мен ересектерге арналған.",
      en: "Conversational English, grammar, IELTS and exam preparation. For children and adults.",
    },
    levels: ["A1", "A2", "B1", "B2", "C1"],
    formats: ["online", "offline"],
    price: 25000,
  },
  {
    id: "ielts",
    exam: true,
    flag: "/img/flags/gb.svg",
    color: "#7c3aed",
    name: { ru: "Подготовка к IELTS", kk: "IELTS-ке дайындық", en: "IELTS preparation" },
    description: {
      ru: "Все 4 части экзамена: Listening, Reading, Writing, Speaking. Пробные тесты в формате реального IELTS, разбор ошибок и стратегии на каждое задание.",
      kk: "Емтиханның 4 бөлімі: Listening, Reading, Writing, Speaking. Нақты IELTS форматындағы сынақ тесттер, қателерді талдау және әр тапсырмаға стратегиялар.",
      en: "All 4 parts of the exam: Listening, Reading, Writing, Speaking. Practice tests in the real IELTS format, error analysis and strategies for every task.",
    },
    levelsLabel: { ru: "Целевой балл", kk: "Мақсатты балл", en: "Target score" },
    levels: ["5.5", "6.0", "6.5", "7.0", "7.5+"],
    formats: ["online", "offline"],
    price: 35000,
  },
  {
    id: "chinese",
    flag: "/img/flags/cn.svg",
    color: "#dc2626",
    name: { ru: "Китайский язык", kk: "Қытай тілі", en: "Chinese" },
    description: {
      ru: "Иероглифы, произношение и тоны, разговорная практика, подготовка к HSK.",
      kk: "Иероглифтер, айтылым мен тондар, ауызекі практика, HSK емтиханына дайындық.",
      en: "Characters, pronunciation and tones, speaking practice, HSK preparation.",
    },
    levels: ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5"],
    formats: ["online", "offline"],
    price: 30000,
  },

  // Пример нового языка (уберите // чтобы включить):
  // {
  //   id: "korean",
  //   flag: "/img/flags/kr.svg",
  //   color: "#0ea5e9",
  //   name: { ru: "Корейский язык", kk: "Корей тілі", en: "Korean" },
  //   description: {
  //     ru: "Хангыль, разговорная речь, подготовка к TOPIK.",
  //     kk: "Хангыль, ауызекі сөйлеу, TOPIK емтиханына дайындық.",
  //     en: "Hangul, conversation, TOPIK preparation."
  //   },
  //   levels: ["TOPIK 1", "TOPIK 2", "TOPIK 3"],
  //   formats: ["online"],
  //   price: 28000
  // }
];
