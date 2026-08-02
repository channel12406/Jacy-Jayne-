import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, TrendingUp } from "lucide-react";
import { useSession } from "@/hooks/use-account";
import { useI18n } from "@/components/site/i18n-context";
import { LangSwitcher } from "@/components/site/lang-switcher";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/plans", key: "nav.plans" },
  { to: "/about", key: "nav.about" },
  { to: "/faq", key: "nav.faq" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { data: user } = useSession();
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <TrendingUp className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold">Meridian Capital</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-sm text-foreground font-semibold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LangSwitcher />
          {user ? (
            <Button asChild>
              <Link to="/dashboard">{t("header.mySpace")}</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link to="/auth">{t("header.login")}</Link>
              </Button>
              <Button asChild>
                <Link to="/auth" search={{ mode: "signup" }}>
                  {t("header.openAccount")}
                </Link>
              </Button>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={t("header.menuLabel")}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <LangSwitcher className="w-fit" />
              {user ? (
                <Button asChild>
                  <Link to="/dashboard" onClick={() => setOpen(false)}>
                    {t("header.mySpace")}
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild variant="outline">
                    <Link to="/auth" onClick={() => setOpen(false)}>
                      {t("header.login")}
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link to="/auth" search={{ mode: "signup" }} onClick={() => setOpen(false)}>
                      {t("header.openAccount")}
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
