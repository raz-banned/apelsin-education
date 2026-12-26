import assert from "node:assert/strict";
import { test } from "node:test";
import { isFormFilled } from "../js/lib/validate.js";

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
