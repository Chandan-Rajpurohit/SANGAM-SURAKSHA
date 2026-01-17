import { create } from "zustand";

export const useUIStore = create((set, get) => ({
  lang: localStorage.getItem("sangam_lang") || "en",
  theme: localStorage.getItem("sangam_theme") || "light",

  setLang: (lang) => {
    localStorage.setItem("sangam_lang", lang);
    set({ lang });
  },

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    localStorage.setItem("sangam_theme", next);
    set({ theme: next });
    document.documentElement.classList.toggle("dark", next === "dark");
  },
}));
