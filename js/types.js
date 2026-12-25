/*
 * Общие типы проекта (JSDoc). Кода здесь нет: файл импортируют только ради типов,
 * например: @type {import("../types.js").Language[]}
 * Проверку делает TypeScript: в VS Code и командой pnpm typecheck; в браузер эти типы не попадают.
 */

/** @typedef {"ru" | "kk" | "en"} Lang Язык сайта: ru — русский, kk — казахский, en — английский */

/**
 * Значение на каждом языке сайта: { ru: ..., kk: ..., en: ... }
 * @template T
 * @typedef {Record<Lang, T>} Localized
 */

/** @typedef {"online" | "offline"} Format */

/** @typedef {"users" | "chat" | "target" | "calendar" | "chart" | "swap"} IconName Иконки из <symbol id="i-..."> в index.html */

/**
 * @typedef {object} Language Курс в блоке «Языки»
 * @property {string} id
 * @property {string} flag Путь к флагу, например "/img/flags/gb.svg"
 * @property {string} color Цвет акцента карточки
 * @property {Localized<string>} name
 * @property {Localized<string>} description
 * @property {string[]} levels
 * @property {Format[]} formats
 * @property {number} price Цена за месяц, тенге
 * @property {boolean} [exam] Подготовка к экзамену: метка «Экзамен», не считается отдельным языком
 * @property {Localized<string>} [levelsLabel] Своя подпись вместо «Уровни»
 */

/**
 * @typedef {object} Content Тексты блоков «Почему мы», «Знакомо?», сравнения и вопросов
 * @property {({ icon: IconName } & Localized<{ t: string, d: string }>)[]} why
 * @property {Localized<{ q: string, a: string }>[]} pains
 * @property {{ self: Localized<string[]>, us: Localized<string[]> }} compare
 * @property {Localized<{ q: string, a: string }>[]} faq
 */

/**
 * @typedef {object} HeroWord Слово в карточке на главном экране
 * @property {string} flag
 * @property {string} code Подпись языка: "EN", "中文"
 * @property {string} word
 * @property {string} tr Транскрипция
 * @property {Localized<string>} meaning Перевод слова на каждый язык сайта
 */

/**
 * @typedef {object} SiteInfo Реквизиты и контакты школы (js/data/site.js)
 * @property {string} legalName Наименование как в реестре: ТОО «...»
 * @property {string} bin БИН
 * @property {string} legalAddress Юридический адрес
 * @property {string} domain Адрес сайта без https://
 * @property {string} phone Телефон в формате +7XXXXXXXXXX
 * @property {boolean} whatsapp Есть ли WhatsApp на номере phone
 * @property {{ name: string, url: string }[]} socials Соцсети в порядке показа
 */

export {};
