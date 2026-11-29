import type { BirthdayConfig } from "./types";

/* All personal content lives in public/config.js. This only fills in {name}, {nickname} and {me}. */
function fill<T>(value: T, words: Record<string, string>): T {
  if (typeof value === "string")
    return value.replace(/\{(name|nickname|me)\}/g, (_, k: string) => words[k] ?? "") as T;
  if (Array.isArray(value)) return value.map((v) => fill(v, words)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, words)])) as T;
  return value;
}

export const hasConfig = Boolean(window.BIRTHDAY_CONFIG);
const raw = (window.BIRTHDAY_CONFIG ?? {}) as BirthdayConfig;
export const config: BirthdayConfig = fill(raw, {
  name: raw.her?.name ?? "",
  nickname: raw.her?.nickname ?? "",
  me: raw.me?.name ?? "",
});
