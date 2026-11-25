import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const source = fs.readFileSync(
  new URL("../src/domain.ts", import.meta.url),
  "utf8",
);
const js = ts.transpile(source, {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
});
const { toggleSelection, toggleFiltered, calendarDays, createDelivery } =
  await import(
    "data:text/javascript;base64," + Buffer.from(js).toString("base64")
  );
test("bulk selection preserves selections outside a filter and reverses cleanly", () => {
  assert.deepEqual(toggleFiltered(["outside"], ["one", "two"]), [
    "outside",
    "one",
    "two",
  ]);
  assert.deepEqual(toggleFiltered(["outside", "one", "two"], ["one", "two"]), [
    "outside",
  ]);
  assert.deepEqual(toggleSelection(["one"], "one"), []);
});
test("calendar uses real month boundaries and supports leap years", () => {
  const feb = calendarDays(2024, 1);
  assert.equal(feb.length, 42);
  assert.equal(feb.filter((d) => d.inMonth).length, 29);
  const nov = calendarDays(2026, 10);
  assert.equal(nov.filter((d) => d.inMonth).length, 30);
});
test("prototype delivery rejects empty messages and recipients and is always simulated", () => {
  assert.throws(() => createDelivery("festival", [], "Hello"));
  assert.throws(() => createDelivery("festival", ["one"], "  "));
  const result = createDelivery("festival", ["one"], "Hello");
  assert.equal(result.simulated, true);
  assert.deepEqual(result.recipientIds, ["one"]);
});
