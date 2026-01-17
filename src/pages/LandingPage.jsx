import { Link } from "react-router-dom";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import LanguageToggle from "../components/common/LanguageToggle";
import ThemeToggle from "../components/common/ThemeToggle";
import { useI18n } from "../i18n/useI18n";

export default function LandingPage() {
  const { t, lang } = useI18n();

  return (
    <div className="min-h-screen bg-indian-pattern text-navy dark:bg-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="font-bold tracking-wide">
            <span className="text-saffron">{t("appName")}</span>
            <div className={`text-xs opacity-70 ${lang === "hi" ? "font-devanagari" : ""}`}>
              Prayagraj Magh Mela 2026 • Jan 13 – Feb 26
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <Link to="/auth">
              <Button>{t("login")}</Button>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <h1 className={`text-4xl font-extrabold leading-tight ${lang === "hi" ? "font-devanagari" : ""}`}>
              Magh Mela 2026
              <span className="block text-saffron">भीड़ प्रबंधन • सुरक्षा • सहायता</span>
            </h1>
            <p className="mt-4 max-w-xl text-black/70 dark:text-white/70">
              Crowd intelligence, missing person finder, and one-tap SOS—built for 10M+ pilgrims at Sangam.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/auth"><Button className="px-6">Get Started</Button></Link>
              <a href="#features"><Button variant="ghost" className="px-6">View Features</Button></a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { label: "Expected Pilgrims", value: "10M+" },
                { label: "Ghats", value: "9" },
                { label: "Sectors", value: "10" },
              ].map((s) => (
                <Card key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold text-navy dark:text-white">{s.value}</div>
                  <div className="mt-1 text-xs text-black/60 dark:text-white/60">{s.label}</div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              {/* Placeholder for future: animated Ganga waves canvas */}
              <div className="h-full w-full bg-gradient-to-br from-saffron/20 via-white/10 to-indiaGreen/20 dark:from-saffron/10 dark:to-indiaGreen/10" />
            </div>
            <div className="relative">
              <div className="text-sm font-semibold text-black/70 dark:text-white/70">
                Unique Hackathon Visual Hook (Next Step)
              </div>
              <div className="mt-2 text-2xl font-extrabold">
                Animated Ganga River + Heatmap Map
              </div>
              <p className="mt-3 text-sm text-black/70 dark:text-white/70">
                We’ll add an animated river-flow background + interactive crowd layers once auth + routing is stable.
              </p>
              <div id="features" className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Slot Booking", "Lost Person Finder", "SOS Alerts", "Live Crowd Status"].map((f) => (
                  <div key={f} className="rounded-xl border border-black/5 bg-white/60 p-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
