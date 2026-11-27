export type MessageContent = {
  text: string;
  template: number;
  tone: string;
  length: string;
  language: string;
  type: string;
};
export type MessageDraft = MessageContent & {
  kind: "birthday" | "festival";
  personal: Record<string, string | MessageContent>;
};

export function recipientMessage(draft: MessageDraft, id: string): MessageContent {
  const { text, template, tone, length, language, type } = draft;
  const saved = draft.personal[id];
  return typeof saved === "object" && saved !== null
    ? { ...saved }
    : { text: saved ?? text, template, tone, length, language, type };
}
export type DemoDelivery = {
  kind: "birthday" | "festival";
  recipientIds: string[];
  text: string;
  template?: number;
  customMessages?: Record<string, MessageContent>;
  createdAt: string;
  simulated: true;
};
export function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`cb:${key}`);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function writeStored(key: string, value: unknown) {
  try {
    localStorage.setItem(`cb:${key}`, JSON.stringify(value));
  } catch {
    /* Storage is optional; the current session remains usable. */
  }
}
export function toggleSelection(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
export function toggleFiltered(ids: string[], filtered: string[]) {
  return filtered.every((id) => ids.includes(id))
    ? ids.filter((id) => !filtered.includes(id))
    : [...new Set([...ids, ...filtered])];
}
export function calendarDays(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(year, month, 1 - first + i);
    return {
      day: d.getDate(),
      month: d.getMonth(),
      year: d.getFullYear(),
      inMonth: d.getMonth() === month,
    };
  });
}
export function titleCase(name: string) {
  return name
    .toLocaleLowerCase()
    .replace(/(^|[\s“"(-])\p{L}/gu, (c) => c.toLocaleUpperCase());
}
export function createDelivery(
  kind: "birthday" | "festival",
  ids: string[],
  text: string,
): DemoDelivery {
  if (!text.trim()) throw new Error("Write a message before continuing.");
  if (!ids.length) throw new Error("Select at least one recipient.");
  return {
    kind,
    recipientIds: [...ids],
    text,
    createdAt: new Date().toISOString(),
    simulated: true,
  };
}
