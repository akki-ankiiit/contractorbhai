import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const source = fs.readFileSync(
  new URL("../src/tejas-answers.ts", import.meta.url),
  "utf8",
);
const js = ts.transpile(source, {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
});
const { answerFromData } = await import(
  `data:text/javascript;base64,${Buffer.from(js).toString("base64")}`
);

const contractors = [
  {
    id: "nillu",
    name: "NILLU BHAIYA",
    place: "Ajmer, Rajasthan",
    grade: "A+",
    score: 75,
    regional: "Rajasthani",
    output: "40L(4m)",
    meeting: "05 May 2026",
    lastOrder: "28 May 2026",
    image: 2,
    loyalty: "5 · Deep Love",
    tier: "Elite",
    utilization: 84,
    consumed: "₹23.7L",
    target: "₹27.8L",
  },
  {
    id: "rajiv",
    name: "RAJIV",
    place: "Housing Board Colony, Pirda",
    grade: "A",
    score: 90,
    regional: "Chhattisagarhi",
    output: "50L(6m)",
    meeting: "22 May 2026",
    lastOrder: "01 Jun 2026",
    image: 9,
    consumed: "₹10.0L",
    target: "₹30.0L",
  },
  {
    id: "sunil",
    name: "SUNIL YADAV",
    place: "Patna, Bihar",
    grade: "B+",
    score: 64,
    regional: "Bhojpuri",
    output: "18L(3m)",
    meeting: "14 May 2026",
    lastOrder: "09 May 2026",
    image: 3,
  },
];
const events = [
  { name: "NILLU BHAIYA", type: "Birthday", date: "2 Jun" },
  { name: "ASHOK & ANJALI DEVI", type: "Anniversary", date: "2 Jun" },
];
const facts = { contractors, events, today: "2026-06-02" };

test("follow-up lists contractors not met in over two weeks", () => {
  const answer = answerFromData("Who needs a follow-up?", facts);
  assert.match(answer, /Sunil Yadav \(19 days\)/);
  assert.match(answer, /Nillu Bhaiya \(28 days\)/);
  assert.doesNotMatch(answer, /Rajiv/);
});

test("a named contractor gets a profile from the record", () => {
  const answer = answerFromData("Tell me about Nillu Bhaiya", facts);
  assert.match(answer, /^Nillu Bhaiya is in Ajmer, Rajasthan, graded A\+, Elite\./);
  assert.match(answer, /Output 40L\(4m\)\./);
  assert.match(answer, /Last order 28 May 2026\./);
});

test("target totals use the used and target amounts", () => {
  const answer = answerFromData("How far is my target?", facts);
  assert.match(answer, /₹33\.7L of ₹57\.8L is used \(58%\)/);
  assert.match(answer, /Rajiv \(₹20\.0L\)/);
});

test("top contractors are ranked by score", () => {
  const answer = answerFromData("Who are my top contractors?", facts);
  assert.match(answer, /^Your strongest relationships right now are Rajiv \(score 90\), Nillu Bhaiya \(score 75\), Sunil Yadav \(score 64\)\.$/);
});

test("birthday questions use events and named wishes", () => {
  assert.match(answerFromData("Birthdays today?", facts), /Birthdays today: Nillu Bhaiya/);
  assert.match(answerFromData("Draft a birthday wish for Rajiv", facts), /^Rajiv ji, here's/);
});

test("places match contractors by location", () => {
  assert.match(answerFromData("Who is in Bihar?", facts), /^1 contractor match: Sunil Yadav\.$/);
});

test("unknown questions get the capability hint", () => {
  assert.match(answerFromData("What's the weather?", facts), /^I can help with/);
});
