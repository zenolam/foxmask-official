"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import type { Locale } from "@/lib/i18n";

type I18nContextType = {
  locale: Locale;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  t: (key) => key,
});

export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Record<string, unknown>;
  children: ReactNode;
}) {
  const t = (key: string): string => {
    const keys = key.split(".");
    let value: unknown = dictionary;
    for (const k of keys) {
      value = (value as Record<string, unknown>)?.[k];
    }
    return typeof value === "string" ? value : key;
  };

  useEffect(() => {
    document.documentElement.lang = locale === "zh-CN" ? "zh-CN" : locale === "zh-TW" ? "zh-TW" : "en";
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
