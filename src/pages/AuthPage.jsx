import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import ThemeToggle from "../components/common/ThemeToggle";
import LanguageToggle from "../components/common/LanguageToggle";
import { useAuthStore } from "../store/authStore";
import { useI18n } from "../i18n/useI18n";

const genders = ["male", "female", "other"];

export default function AuthPage() {
  const { t, lang } = useI18n();
  const nav = useNavigate();
  const [mode, setMode] = useState("login"); // login | register

  const { login, register, isLoading } = useAuthStore();

  const [form, setForm] = useState({
    phone: "",
    password: "",
    name: "",
    age: "",
    gender: "male",
    state: "",
    priority_category: "general",
    role: "pilgrim",
  });

  const title = useMemo(() => (mode === "login" ? t("login") : t("register")), [mode, t]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!form.phone || !form.password) {
        toast.error("Phone & Password required");
        return;
      }
      if (mode === "login") {
        await login({ phone: form.phone, password: form.password });
        toast.success("Welcome!");
      } else {
        if (!form.name || !form.age) {
          toast.error("Name & Age required");
          return;
        }
        await register({
          name: form.name,
          phone: form.phone,
          password: form.password,
          role: form.role,
          age: Number(form.age),
          gender: form.gender,
          priority_category: form.priority_category,
          state: form.state,
        });
        toast.success("Registered successfully!");
      }
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Auth failed");
    }
  };

  return (
    <div className="min-h-screen bg-indian-pattern dark:bg-black">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-2 lg:items-center">
        {/* Left illustration panel */}
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-saffron/20 via-white/10 to-indiaGreen/20 dark:from-saffron/10 dark:to-indiaGreen/10" />
          <div className="relative">
            <div className={`text-3xl font-extrabold ${lang === "hi" ? "font-devanagari" : ""}`}>
              {t("appName")}
            </div>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70">
              Split-screen auth with cultural gradients. Next: animated Sangam illustration + smooth transitions.
            </p>
            <div className="mt-6 grid gap-3">
              <div className="rounded-xl border border-black/5 bg-white/60 p-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
                Secure JWT Login • Role based access
              </div>
              <div className="rounded-xl border border-black/5 bg-white/60 p-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
                Hindi + English UI • Dark Mode
              </div>
            </div>
          </div>
        </Card>

        {/* Right form panel */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-xl font-extrabold text-navy dark:text-white">{title}</div>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>

          <div className="mt-4 flex gap-2 rounded-xl bg-black/5 p-1 dark:bg-white/10">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "login" ? "bg-white dark:bg-black" : "opacity-70"}`}
            >
              {t("login")}
            </button>
            <button
              onClick={() => setMode("register")}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "register" ? "bg-white dark:bg-black" : "opacity-70"}`}
            >
              {t("register")}
            </button>
          </div>

          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            {mode === "register" && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("name")}>
                    <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </Field>
                  <Field label={t("age")}>
                    <input className="input" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                  </Field>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("gender")}>
                    <select className="input" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                      {genders.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label={t("state")}>
                    <input className="input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </Field>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("priority")}>
                    <select className="input" value={form.priority_category} onChange={(e) => setForm({ ...form, priority_category: e.target.value })}>
                      <option value="general">General</option>
                      <option value="senior">Senior Citizen</option>
                      <option value="child">Child</option>
                      <option value="divyang">Divyang</option>
                      <option value="vip">VIP</option>
                    </select>
                  </Field>

                  <Field label={t("role")}>
                    <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                      <option value="pilgrim">{t("pilgrim")}</option>
                      <option value="admin">{t("admin")}</option>
                      <option value="police">{t("police")}</option>
                      <option value="medical">{t("medical")}</option>
                    </select>
                  </Field>
                </div>
              </>
            )}

            <Field label={t("phone")}>
              <input
                className="input"
                placeholder="+91XXXXXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Field>

            <Field label={t("password")}>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </Field>

            <Button className="w-full py-3" disabled={isLoading}>
              {isLoading ? "Please wait..." : title}
            </Button>
          </form>

          <style>{`
            .input {
              width: 100%;
              border-radius: 12px;
              border: 1px solid rgba(0,0,0,0.08);
              background: rgba(255,255,255,0.75);
              padding: 10px 12px;
              outline: none;
              transition: box-shadow 0.2s, border-color 0.2s;
            }
            .dark .input {
              border-color: rgba(255,255,255,0.12);
              background: rgba(255,255,255,0.06);
              color: white;
            }
            .input:focus {
              border-color: rgba(255,153,51,0.7);
              box-shadow: 0 0 0 3px rgba(255,153,51,0.20);
            }
          `}</style>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold text-black/70 dark:text-white/70">{label}</div>
      {children}
    </label>
  );
}
