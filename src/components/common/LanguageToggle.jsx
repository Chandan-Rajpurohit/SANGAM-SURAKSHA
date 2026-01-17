import { useUIStore } from "../../store/uiStore";

export default function LanguageToggle() {
  const lang = useUIStore((s) => s.lang);
  const setLang = useUIStore((s) => s.setLang);

  return (
    <div className="flex overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-2 text-sm font-semibold ${lang === "en" ? "bg-saffron text-white" : "bg-white/60 text-navy dark:bg-white/10 dark:text-white"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("hi")}
        className={`px-3 py-2 font-devanagari text-sm font-semibold ${lang === "hi" ? "bg-saffron text-white" : "bg-white/60 text-navy dark:bg-white/10 dark:text-white"}`}
      >
        हिं
      </button>
    </div>
  );
}
