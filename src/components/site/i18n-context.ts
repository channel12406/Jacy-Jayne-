import { createContext, useContext } from "react";
import type { Lang, Params } from "@/lib/i18n";

export type I18nContextValue = {
  lang: Lang;
  t: (key: string, params?: Params) => string;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
