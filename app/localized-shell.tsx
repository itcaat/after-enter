"use client";

import { useEffect, useSyncExternalStore } from "react";
import { detectBrowserLocale, getDefaultLocale, setLocale, subscribeToLocale, type Locale } from "./i18n";
import { NetworkSimulator } from "./network-simulator";

const shellCopy: Record<Locale, { title: string; description: string; brand: string; languageLabel: string }> = {
  ru: {
    title: "Что происходит после нажатия Enter в адресной строке браузера?",
    description: "Интерактивный путь запроса через ОС, DNS, интернет, CDN, backend и рендеринг страницы.",
    brand: "Что происходит после нажатия",
    languageLabel: "Язык",
  },
  en: {
    title: "What happens after you press Enter in the browser?",
    description: "An interactive path across the OS, DNS, internet, CDN, backend, and page rendering.",
    brand: "What happens after you press",
    languageLabel: "Language",
  },
};

export function LocalizedShell() {
  const locale = useSyncExternalStore(subscribeToLocale, detectBrowserLocale, getDefaultLocale);
  const copy = shellCopy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.title;

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute("content", copy.description);
  }, [copy, locale]);

  return (
    <main className="page-shell">
      <header id="top" className="site-header">
        <a className="brand" href="#top">{copy.brand} <em>{locale === "ru" ? "Enter в адресной строке браузера?" : "Enter in the browser?"}</em></a>
        <label className="language-control">
          <span>{copy.languageLabel}</span>
          <select
            className="language-select"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
          >
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
        </label>
      </header>

      <NetworkSimulator />

      <footer className="site-footer">
        <a href="https://t.me/devopsbrain" target="_blank" rel="noreferrer">Telegram · @devopsbrain ↗</a>
      </footer>
    </main>
  );
}
