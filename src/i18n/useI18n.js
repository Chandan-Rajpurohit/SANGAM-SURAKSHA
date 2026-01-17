import { dict } from "./dict";
import { useUIStore } from "../store/uiStore";

export function useI18n() {
  const lang = useUIStore((s) => s.lang);
  const t = (key) => dict[lang]?.[key] ?? dict.en[key] ?? key;
  return { lang, t };
}
