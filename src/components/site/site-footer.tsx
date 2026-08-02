import { Link } from "@tanstack/react-router";
import { TrendingUp, Mail, ShieldCheck } from "lucide-react";
import { useI18n } from "@/components/site/i18n-context";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <TrendingUp className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold">Meridian Capital</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t("footer.tagline")}
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            {t("footer.risk")}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{t("footer.navigation")}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/plans" className="hover:text-foreground">
                {t("footer.plans")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-foreground">
                {t("footer.about")}
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-foreground">
                {t("footer.faq")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">
                {t("footer.contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{t("footer.account")}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/auth" className="hover:text-foreground">
                {t("footer.login")}
              </Link>
            </li>
            <li>
              <Link to="/auth" search={{ mode: "signup" }} className="hover:text-foreground">
                {t("footer.createAccount")}
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              support@meridiancapital.io
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        {t("footer.copyright", { year: String(new Date().getFullYear()) })}
      </div>
    </footer>
  );
}
