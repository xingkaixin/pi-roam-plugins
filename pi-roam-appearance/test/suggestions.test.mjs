import assert from "node:assert/strict";
import { test } from "node:test";
import { suggestions } from "../suggestions.ts";

const choices = ["Menlo", "JetBrains Mono", "Maple Mono NF CN", "PingFang SC"];

test("focus offers alternatives, typing filters independent of case and spacing", () => {
  assert.deepEqual(suggestions(choices, "Menlo", 5, false).map(o => o.name), choices);
  assert.deepEqual(suggestions(choices, "JETBRAINS-m", 11, true).map(o => o.name), ["JetBrains Mono"]);
  assert.deepEqual(suggestions(choices, "Custom Family", 13, true), []);
});

test("completion preserves fallbacks and excludes other selected families", () => {
  assert.deepEqual(suggestions(choices, '"Menlo"，ma, PingFang SC', 10, true), [
    { name: "Maple Mono NF CN", value: '"Menlo"， Maple Mono NF CN, PingFang SC' },
  ]);
  assert.deepEqual(suggestions(choices, "menlo, ", 7, true).map(o => o.name), choices.slice(1));
  assert.equal(suggestions(choices, ", Menlo", 0, false)[0].value, "JetBrains Mono, Menlo");
});

test("suggestions respect the preference size limit", () => {
  const value = "a".repeat(194) + ",";
  assert.deepEqual(suggestions(choices, value, value.length, false), []);
});
