import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const frames = JSON.parse(
  fs.readFileSync(new URL("../src/source-frames.json", import.meta.url)),
);
test("all original frames and 853 text layers remain traceable", () => {
  assert.equal(frames.length, 12);
  assert.equal(
    frames.reduce((n, f) => n + f.texts.length, 0),
    853,
  );
  const ids = frames.flatMap((f) => f.texts.map((t) => t.id));
  assert.equal(new Set(ids).size, 853);
  for (const f of frames) {
    assert.ok(f.id);
    for (const t of f.texts) {
      assert.equal(typeof t.text, "string");
      assert.equal(typeof t.visible, "boolean");
    }
  }
});
test("conflicting source values remain unmodified", () => {
  const texts = frames.flatMap((f) => f.texts.map((t) => t.text));
  for (const text of [
    "50",
    "279",
    "31 Nov 2025",
    "Redeemed Gifts (4)",
    "+54",
    "Message has been sent successfully to 57 Contractors.",
  ])
    assert.ok(texts.includes(text), text);
});
test("every referenced image has a local web asset and every frame has a source snapshot", () => {
  const hashes = new Set(frames.flatMap((f) => f.images.map((i) => i.hash)));
  assert.equal(hashes.size, 97);
  for (const hash of hashes)
    assert.ok(
      fs.existsSync(new URL(`../public/assets/${hash}.webp`, import.meta.url)),
      hash,
    );
  for (const f of frames)
    assert.ok(
      fs.existsSync(
        new URL(
          `../public/reference/${String(f.index).padStart(2, "0")}-${f.id.replace(":", "-")}.webp`,
          import.meta.url,
        ),
      ),
    );
});
