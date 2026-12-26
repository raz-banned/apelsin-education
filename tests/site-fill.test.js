import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPhone } from "../js/lib/site-fill.js";
import { SITE } from "../js/data/site.js";

test("казахстанский номер выводится с пробелами и скобками", () => {
  assert.equal(formatPhone("+77001234567"), "+7 (700) 123-45-67");
});

test("номер в другом формате возвращается как есть", () => {
  const others = [
    "",
    "87001234567",
    "+7700123456",
    "+770012345678",
    "+7 700 123 45 67",
    "+441234567890",
  ];
  for (const phone of others) assert.equal(formatPhone(phone), phone);
});

// Иначе номер на сайте молча останется слитным: formatPhone вернёт его как есть
test("номер из site.js записан в формате, который умеет formatPhone", () => {
  assert.match(SITE.phone, /^\+7\d{10}$/);
});
