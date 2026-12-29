import assert from "node:assert/strict";
import { test } from "node:test";
import { isFormFilled, normalizePhone } from "../js/lib/validate.js";

test("форма не принимает поля, которые не строки", () => {
  assert.equal(isFormFilled({ name: null, phone: "+88888888888" }), false);
  assert.equal(isFormFilled({ name: "Kai", phone: null }), false);
});

test("форма проверяет пустые строки", () => {
  assert.equal(isFormFilled({ name: "", phone: "+88888888888" }), false);
  assert.equal(isFormFilled({ name: "Mark", phone: "" }), false);
});

test("форма не пропускает одни пробелы", () => {
  assert.equal(isFormFilled({ name: " ", phone: "+88888888888" }), false);
  assert.equal(isFormFilled({ name: "Andrei", phone: " " }), false);
});

test("форма пропускает строки со всеми значениями", () => {
  assert.equal(isFormFilled({ name: "Joseph", phone: "+88888888888" }), true);
});

test("номер приводится к единому виду", () => {
  const same = [
    "+77001234567",
    "+7 (700) 123-45-67",
    "8 700 123 45 67",
    "77001234567",
    " +7\u00a0700\u00a0123\u201345\u201367 ",
    "\u202a+77001234567\u202c", // так номер копируется из контактов
  ];
  for (const phone of same) assert.equal(normalizePhone(phone), "+77001234567", phone);
});

test("номера других стран принимаются с кодом страны", () => {
  assert.equal(normalizePhone("+998 90 123 45 67"), "+998901234567");
  assert.equal(normalizePhone("+1 (202) 555-0123"), "+12025550123");
  assert.equal(normalizePhone("+44 (0)20 7946 0958"), "+442079460958");
  assert.equal(normalizePhone("+86 138 0013 8000"), "+8613800138000");
});

test("то, что не похоже на номер, не принимается", () => {
  const bad = [
    null,
    "",
    "+",
    "позвоните мне",
    "+7 700 123-45-67 Kai",
    "+7 700 123-45-6", // не хватает цифры
    "+7 8 700 123-45-67", // и +7, и 8
    "+8 700 123-45-67", // местная восьмёрка с плюсом
    "7001234567", // без кода страны
    "998901234567", // другая страна без «+»
    "+0 700 123 45 67",
    "+1234567",
    "+1234567890123456",
    "7+7001234567",
  ];
  for (const phone of bad) assert.equal(normalizePhone(phone), null, String(phone));
});
