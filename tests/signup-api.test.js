import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { buildMessage, POST } from "../api/signup.js";

const VALID = { name: "Kai", phone: "+7 700 000 00 00", language: "english" };

const send = (body, type = "application/json") =>
  POST(
    new Request("http://localhost/api/signup", {
      method: "POST",
      headers: { "Content-Type": type },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

let telegram;
let log;
beforeEach(() => {
  process.env.TELEGRAM_BOT_TOKEN = "test-token";
  process.env.TELEGRAM_CHAT_ID = "-100";
  telegram = mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
  log = mock.method(console, "error", () => {});
});
afterEach(() => {
  mock.restoreAll();
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
});

test("заявка уходит в нужный чат", async () => {
  const res = await send(VALID);
  assert.equal(res.status, 200);
  const [url, options] = telegram.mock.calls[0].arguments;
  assert.equal(url, "https://api.telegram.org/bottest-token/sendMessage");
  const body = JSON.parse(options.body);
  assert.equal(body.chat_id, "-100");
  assert.match(body.text, /Имя: Kai\nТелефон: \+77000000000\nКурс: Английский язык/);
});

test("перевод строки в имени не создаёт поддельную строку", () => {
  const text = buildMessage({ ...VALID, name: "Kai\nТелефон: 123" });
  assert.equal(text.split("\n").length, 4);
});

test("неподходящие данные не доходят до Telegram", async () => {
  const bad = [
    "не json",
    "null",
    { ...VALID, name: " " },
    { ...VALID, phone: 123 },
    { ...VALID, phone: "нет телефона" },
    { ...VALID, phone: "+7 700\nКурс: 1" },
    { ...VALID, name: "a".repeat(61) },
    { ...VALID, language: "klingon" },
  ];
  for (const body of bad) assert.equal((await send(body)).status, 400);
  assert.equal((await send("a".repeat(5000))).status, 413);
  assert.equal((await send(VALID, "text/plain")).status, 415);
  assert.equal(telegram.mock.callCount(), 0);
});

test("заявка бота отбрасывается, но ответ выглядит как успех", async () => {
  assert.equal((await send({ ...VALID, extra_note: "spam" })).status, 200);
  assert.equal(telegram.mock.callCount(), 0);
});

test("без настроек посетитель не видит ложный успех", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  assert.equal((await send(VALID)).status, 500);
});

test("отказ или обрыв связи с Telegram — ошибка без личных данных и токена в журнале", async () => {
  telegram.mock.mockImplementation(async () =>
    Response.json({ ok: false, error_code: 403, description: "Forbidden" }, { status: 403 }),
  );
  assert.equal((await send(VALID)).status, 502);
  telegram.mock.mockImplementation(async () => {
    throw new TypeError("failed: https://api.telegram.org/bottest-token/");
  });
  assert.equal((await send(VALID)).status, 502);
  const logged = JSON.stringify(log.mock.calls.map((c) => c.arguments));
  assert.doesNotMatch(logged, /test-token|Kai|700 ?000/);
});
