// The reader's code language ("r", "python", "cpp"), shared by every set of
// code tabs on the site (CodeTabs.astro, LangTabs.astro). Picking a tab sets
// it for the whole page at once and for every later page, through
// localStorage, and for other open tabs of the site through the storage event.

const KEY = "exuber-lang";
const EVENT = "exuber-lang";

export function getLang(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // storage can be refused (private windows); fall back to the default
  }
}

export function setLang(lang: string): void {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // the choice then lasts for this page only
  }
  document.dispatchEvent(new CustomEvent(EVENT, { detail: lang }));
}

export function onLang(fn: (lang: string) => void): void {
  document.addEventListener(EVENT, (e) => fn((e as CustomEvent<string>).detail));
  window.addEventListener("storage", (e) => {
    if (e.key === KEY && e.newValue) fn(e.newValue);
  });
}
