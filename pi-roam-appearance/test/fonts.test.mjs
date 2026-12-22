import assert from "node:assert/strict";
import { test } from "node:test";
import { family, fontVariables, mono, sans } from "../fonts.ts";

test("blank preferences restore natural reading and fixed-width defaults", () => {
  assert.deepEqual(fontVariables("", " ", ""), {
    "--xk-ui": sans,
    "--xk-prose": sans,
    "--xk-code": mono,
    "--xk-terminal": mono,
  });
});

test("content applies to both Markdown and code, never to a terminal", () => {
  const v = fontVariables("Avenir Next", "Maple Mono, 宋体", "Menlo");
  assert.equal(v["--xk-ui"], `"Avenir Next", ${sans}`);
  assert.equal(v["--xk-prose"], `"Maple Mono", "宋体", ${sans}`);
  assert.equal(v["--xk-code"], `"Maple Mono", "宋体", ${mono}`);
  assert.equal(v["--xk-terminal"], `"Menlo", ${mono}`);
});

test("local font lists accept Chinese separators, quotes and generic families", () => {
  assert.equal(family(` 'JetBrains Mono'， "苹方-简", , monospace `, mono),
    `"JetBrains Mono", "苹方-简", monospace, ${mono}`);
});

test("malformed entries cannot override the fallback or inject CSS", () => {
  assert.equal(family('var(--xk-ui), a"b, bad; color: red, url(test), Foo\\, A\nB', sans), sans);
  assert.equal(family('inherit, initial', sans), `"inherit", "initial", ${sans}`);
});

test("Apple SF aliases take priority over later fallbacks, including for code", () => {
  assert.equal(family("SF Pro, Arial", mono, "MacIntel"), `"SF Pro", -apple-system, "Arial", ${mono}`);
  assert.equal(family("SF Pro Rounded", sans, "iPad"), `"SF Pro Rounded", ui-rounded, ${sans}`);
  assert.equal(family('"sf mono"', sans, "MacIntel"), `"sf mono", ui-monospace, ${sans}`);
  assert.equal(family("SF Pro, Arial", sans, "Win32"), `"SF Pro", "Arial", ${sans}`);
});
