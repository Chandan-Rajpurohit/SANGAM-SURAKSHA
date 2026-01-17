import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import { useI18n } from "../i18n/useI18n";

export default function Dashboard() {
  const { t, lang } = useI18n();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const fetchMe = useAuthStore((s) => s.fetchMe);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <div className="min-h-screen bg-indian-pattern px-4 py-8 text-navy dark:bg-black dark:text-white">
      <div className="mx-auto max-w-4xl">
        <Card>
          <div className={`text-2xl font-extrabold ${lang === "hi" ? "font-devanagari" : ""}`}>
            {t("welcome")} {user?.name ? `Welcome ${user.name}` : ""}
          </div>
          <div className="mt-2 text-sm text-black/70 dark:text-white/70">
            Role: <span className="font-semibold">{user?.role || "loading..."}</span>
          </div>

          <div className="mt-6 flex gap-3">
            <Button onClick={() => logout()}>Logout</Button>
          </div>

          <div className="mt-6 text-sm text-black/70 dark:text-white/70">
            Next step: role-based dashboard layouts + Pilgrim quick actions grid + live crowd polling.
          </div>
        </Card>
      </div>
    </div>
  );
}
