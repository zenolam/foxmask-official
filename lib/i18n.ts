import en from "@/locales/en.json";
import zhCN from "@/locales/zh-CN.json";
import zhTW from "@/locales/zh-TW.json";

export type Locale = "en" | "zh-CN" | "zh-TW";

export const locales: Locale[] = ["en", "zh-CN", "zh-TW"];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};

const dictionaries: Record<Locale, Record<string, unknown>> = {
  en,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale] || dictionaries[defaultLocale];
}

export function createT(locale: Locale) {
  const dict = getDictionary(locale);
  return function t(key: string): string {
    const keys = key.split(".");
    let value: unknown = dict;
    for (const k of keys) {
      value = (value as Record<string, unknown>)?.[k];
    }
    return typeof value === "string" ? value : key;
  };
}
