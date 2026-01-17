import { Moon, Sun } from "lucide-react";
import { useUIStore } from "../../store/uiStore";

export default function ThemeToggle() {
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  return (
    <button
      onClick={toggleTheme}
      className="rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-navy shadow-soft transition hover:brightness-95 dark:border-white/10 dark:bg-white/10 dark:text-white"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
