export type Locale = "ru" | "en";

const localeStorageKey = "after-enter-locale";
const localeChangeEvent = "after-enter:locale-change";
let selectedLocale: Locale | null = null;

function isLocale(value: string | null): value is Locale {
  return value === "ru" || value === "en";
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  if (selectedLocale) return selectedLocale;

  try {
    const savedLocale = window.localStorage.getItem(localeStorageKey);
    if (isLocale(savedLocale)) return savedLocale;
  } catch {
    // Browsers can disable storage while still allowing the page to run.
  }

  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
}

export function getDefaultLocale(): Locale {
  return "en";
}

export function setLocale(locale: Locale) {
  selectedLocale = locale;

  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    // The in-memory selection still works when storage is unavailable.
  }

  window.dispatchEvent(new Event(localeChangeEvent));
}

export function subscribeToLocale(listener: () => void) {
  if (typeof window === "undefined") return () => undefined;

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== localeStorageKey) return;
    selectedLocale = isLocale(event.newValue) ? event.newValue : null;
    listener();
  };

  window.addEventListener(localeChangeEvent, listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(localeChangeEvent, listener);
    window.removeEventListener("storage", handleStorage);
  };
}
