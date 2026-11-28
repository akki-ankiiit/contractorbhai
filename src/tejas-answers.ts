import type { Contractor } from "./data";

export type TejasFacts = {
  contractors: Contractor[];
  events: { name: string; type: string; date: string }[];
  today: string;
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DAY_MS = 86400000;

// Dates arrive as "05 May 2026" in the records and "2026-06-02" for today.
const dayNumber = (value: string) => {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (iso) return Date.UTC(+iso[1], +iso[2] - 1, +iso[3]) / DAY_MS;
  const named = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/.exec(value.trim());
  if (!named) return NaN;
  const month = MONTHS.indexOf(named[2].toLowerCase());
  return Date.UTC(+named[3], month, +named[1]) / DAY_MS;
};

// "₹31.4L" and "40L(4m)" both give their lakh value.
const lakh = (value?: string) => {
  const match = /([\d.]+)\s*L/.exec(value ?? "");
  return match ? Number(match[1]) : NaN;
};

const title = (name: string) =>
  name.toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, space, c) => space + c.toUpperCase());

const words = (text: string) => text.toLowerCase().match(/[a-z]+/g) ?? [];

const ignoredNameWords = new Set(["bhaiya", "bhai", "child", "ji"]);

const mentionedContractors = (question: string, contractors: Contractor[]) => {
  const asked = new Set(words(question));
  return contractors.filter((c) =>
    words(c.name).some(
      (w) => w.length >= 4 && !ignoredNameWords.has(w) && asked.has(w),
    ),
  );
};

const daysSinceMeeting = (c: Contractor, today: number) => {
  const met = dayNumber(c.meeting ?? "");
  return Number.isNaN(met) ? NaN : today - met;
};

const profile = (c: Contractor) => {
  const parts = [`${title(c.name)} is in ${c.place}`];
  const grade = [c.grade, c.tier].filter(Boolean).join(", ");
  if (grade) parts[0] += `, graded ${grade}`;
  parts[0] += ".";
  if (c.output) parts.push(`Output ${c.output}.`);
  if (c.utilization !== undefined && c.consumed && c.target)
    parts.push(
      `Utilization ${c.utilization}%, ${c.consumed} used of ${c.target}.`,
    );
  if (c.loyalty) parts.push(`Loyalty: ${c.loyalty}.`);
  if (c.meeting) parts.push(`Last meeting ${c.meeting}.`);
  if (c.lastOrder) parts.push(`Last order ${c.lastOrder}.`);
  return parts.join(" ");
};

const wishFor = (name: string) =>
  `${name} ji, here's a short wish you can send: "Happy birthday, ${name} ji! Thank you for your trust and partnership. Wishing you good health and a great year ahead." Want it in Hindi too?`;

const festivalWish =
  'For Diwali, keep it warm and short: "Wishing you and your family a bright and prosperous Diwali. Thank you for building with us this year." I can make it more formal or add their name.';

const stopWords = new Set([
  "what", "which", "show", "contractors", "contractor", "people", "from",
  "there", "their", "know", "about", "tell", "list", "with", "have", "this",
  "week", "month", "give", "when", "where", "who", "should", "please",
]);

export function answerFromData(question: string, facts: TejasFacts): string {
  const { contractors, events, today: todayIso } = facts;
  const q = question.toLowerCase();
  const today = dayNumber(todayIso);
  const named = mentionedContractors(question, contractors);

  if (/birthday|wish/.test(q)) {
    if (named.length) return wishFor(title(named[0].name));
    const birthdays = events.filter((e) => e.type === "Birthday");
    if (!birthdays.length) return "No birthdays are coming up in your list.";
    return `Birthdays today: ${birthdays.map((e) => title(e.name)).join(", ")}. Ask me for a wish for any of them.`;
  }

  if (/festival|diwali|greeting/.test(q)) return festivalWish;

  if (named.length) return named.map(profile).join(" ");

  if (/follow|meeting|visit|call|met|due/.test(q)) {
    const due = contractors
      .map((c) => ({ c, days: daysSinceMeeting(c, today) }))
      .filter(({ days }) => days >= 14)
      .sort((a, b) => b.days - a.days)
      .slice(0, 3);
    if (!due.length) return "Everyone has been met in the last two weeks.";
    const list = due
      .map(({ c, days }) => `${title(c.name)} (${days} days)`)
      .join(", ");
    return `These contractors haven't had a meeting in over two weeks: ${list}. A quick call this week would keep things warm.`;
  }

  if (/target|sales|gap|used|utili[sz]ation|budget/.test(q)) {
    const tracked = contractors
      .map((c) => ({ c, used: lakh(c.consumed), target: lakh(c.target) }))
      .filter(({ used, target }) => !Number.isNaN(used) && !Number.isNaN(target));
    if (!tracked.length) return "I don't have target figures for your contractors yet.";
    const used = tracked.reduce((sum, t) => sum + t.used, 0);
    const target = tracked.reduce((sum, t) => sum + t.target, 0);
    const gaps = [...tracked]
      .sort((a, b) => b.target - b.used - (a.target - a.used))
      .slice(0, 3)
      .map(({ c, used, target }) => `${title(c.name)} (₹${(target - used).toFixed(1)}L)`)
      .join(", ");
    const pct = Math.round((used / target) * 100);
    return `Across ${tracked.length} contractors, ₹${used.toFixed(1)}L of ₹${target.toFixed(1)}L is used (${pct}%). The biggest gaps are ${gaps}.`;
  }

  if (/output|revenue|volume/.test(q)) {
    const top = contractors
      .filter((c) => !Number.isNaN(lakh(c.output)))
      .sort((a, b) => lakh(b.output) - lakh(a.output))
      .slice(0, 3)
      .map((c) => `${title(c.name)} ${c.output}`)
      .join(", ");
    return `Highest output: ${top}.`;
  }

  if (/top|best|strong|score|grade|loyal|love/.test(q)) {
    const top = contractors
      .filter((c) => c.score !== undefined)
      .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
      .slice(0, 3)
      .map((c) => `${title(c.name)} (score ${c.score})`)
      .join(", ");
    return `Your strongest relationships right now are ${top}.`;
  }

  const tokens = words(question).filter((w) => w.length >= 4 && !stopWords.has(w));
  const inPlace = contractors.filter((c) =>
    tokens.some((t) => `${c.place} ${c.regional ?? ""}`.toLowerCase().includes(t)),
  );
  if (inPlace.length)
    return `${inPlace.length} ${inPlace.length === 1 ? "contractor" : "contractors"} match: ${inPlace.map((c) => title(c.name)).join(", ")}.`;

  return "I can help with a contractor's details, follow-ups, your targets, output, and birthday or festival messages. Try a name, or ask who needs a follow-up.";
}
