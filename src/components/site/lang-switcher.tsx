import { Globe } from "lucide-react";
import { useI18n } from "./i18n-context";

export function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();

  const base = "rounded-md px-2 py-1 text-xs font-semibold transition-colors";
  const active = "bg-primary text-primary-foreground";
  const inactive = "text-muted-foreground hover:text-foreground";

  return (
    <div
      className={`flex items-center gap-1 rounded-lg border border-border/60 bg-background/60 p-0.5 ${className}`}
      role="group"
      aria-label="Language"
    >
      <Globe className="mx-1 h-4 w-4 shrink-0 text-muted-foreground" />
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`${base} ${lang === "fr" ? active : inactive}`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${lang === "en" ? active : inactive}`}
      >
        EN
      </button>
    </div>
  );
}
