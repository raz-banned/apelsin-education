// @ts-check
/*
 * Серверная функция Vercel: POST /api/signup принимает заявку и пересылает её в чат Telegram.
 * Нужна из-за токена бота: в браузерном коде его увидел бы любой посетитель и смог бы
 * писать от имени бота. Токен и чат — в переменных окружения (см. .env.example).
 */
import { LANGUAGES } from "../js/data/languages.js";
import { isFormFilled, normalizePhone, FIELD_LIMITS } from "../js/lib/validate.js";

const MAX_BODY = 4000; // символов; настоящая заявка намного короче
const TELEGRAM_TIMEOUT = 8000; // меньше, чем SEND_TIMEOUT в js/sections/signup.js

const reply = (status, error) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status });

// Переводы строк превращаем в пробелы: иначе в поле «Имя» можно вписать поддельную
// строку «Телефон: ...», и менеджер позвонит не туда
const oneLine = (value) => value.replace(/\s+/g, " ").trim();

/**
 * Текст сообщения или null, если заявка не подходит. Проверка в браузере — только
 * подсказка посетителю: запрос сюда можно отправить и без сайта.
 * @param {any} data
 * @returns {string | null}
 */
export function buildMessage(data) {
  if (!data || typeof data !== "object" || !isFormFilled(data)) return null;
  if (data.name.length > FIELD_LIMITS.name || data.phone.length > FIELD_LIMITS.phone) return null;
  const phone = normalizePhone(data.phone);
  if (!phone) return null;
  const language = LANGUAGES.find((l) => l.id === data.language);
  if (!language) return null;

  return [
    "Новая заявка на пробный урок",
    `Имя: ${oneLine(data.name)}`,
    `Телефон: ${phone}`,
    `Курс: ${language.name.ru}`,
  ].join("\n");
}

/** @param {Request} request */
export async function POST(request) {
  // Чужой сайт не сможет слать заявки из браузеров своих посетителей: запрос с таким типом
  // браузер сначала согласует с нами (CORS preflight), а разрешения мы не даём
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "content_type");
  }

  let data;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY) return reply(413, "too_large");
    data = JSON.parse(body);
  } catch {
    return reply(400, "bad_json");
  }

  // Ловушка для ботов: поле скрыто, человек его не заполнит. Отвечаем как при успехе,
  // чтобы бот не понял, что его распознали
  if (data?.extra_note) return reply(200);

  const text = buildMessage(data);
  if (!text) return reply(400, "invalid");

  // globalThis с типом any: описания типов Node.js в проект не установлены
  const env = /** @type {any} */ (globalThis).process.env;
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    console.error("signup: не заданы TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID");
    return reply(500, "not_configured");
  }

  // В журнал не пишем ни имя с телефоном, ни адрес запроса: в адресе — токен
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Без parse_mode: текст посетителя не должен разбираться как разметка
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text,
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT),
    });
    const result = await res.json();
    if (!result.ok) {
      console.error("signup: Telegram отказал:", result.error_code, result.description);
      return reply(502, "telegram");
    }
  } catch (err) {
    console.error("signup: нет ответа от Telegram:", err?.name);
    return reply(502, "telegram");
  }
  return reply(200);
}
