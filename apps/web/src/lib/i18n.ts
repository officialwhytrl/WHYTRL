/** Supported site languages: English and Bangla (বাংলা). */
export type Lang = "en" | "bn";

export const LANGS: Lang[] = ["en", "bn"];

/** Pick the copy for the active language. */
export function t<T>(lang: Lang, en: T, bn: T): T {
  return lang === "bn" ? bn : en;
}
