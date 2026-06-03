"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "./I18nProvider";
import { locales, localeNames } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback(() => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 8, left: rect.left });
    }
  }, []);

  useEffect(() => {
    if (open) {
      updatePos();
      const onScroll = () => updatePos();
      window.addEventListener("scroll", onScroll, true);
      return () => window.removeEventListener("scroll", onScroll, true);
    }
  }, [open, updatePos]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        btnRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const dropdown = open ? (
    <div
      ref={dropdownRef}
      className="fixed py-1 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#1a1825] shadow-lg min-w-[140px] z-[9999]"
      style={{ top: pos.top, left: pos.left }}
    >
      {locales.map((loc) => (
        <a
          key={loc}
          href={`/${loc}`}
          className={`block px-3 py-1.5 text-sm transition-colors ${
            loc === locale
              ? "text-amber-600 dark:text-amber-400 font-medium"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
          onClick={() => setOpen(false)}
        >
          {localeNames[loc]}
        </a>
      ))}
    </div>
  ) : null;

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        aria-label="Switch language"
      >
        <Globe size={14} />
        <span className="hidden sm:inline">{localeNames[locale]}</span>
      </button>
      {typeof window !== "undefined" && createPortal(dropdown, document.body)}
    </>
  );
}
