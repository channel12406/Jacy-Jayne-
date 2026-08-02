import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PublicLayout, PageHero } from "@/components/site/public-layout";
import { useI18n } from "@/components/site/i18n-context";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans d'investissement — Meridian Capital" },
      {
        name: "description",
        content:
          "Comparez les plans Starter, Silver, Gold et Platinum : rendement quotidien, durée, montants minimum et maximum.",
      },
      { property: "og:title", content: "Plans d'investissement — Meridian Capital" },
      {
        property: "og:description",
        content: "Rendements quotidiens de 1,2 % à 3 % selon le plan choisi.",
      },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const { t } = useI18n();

  const { data: plans, isLoading } = useQuery({
    queryKey: ["public-plans"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <PublicLayout>
      <PageHero
        eyebrow={t("plans.hero.eyebrow")}
        title={t("plans.hero.title")}
        subtitle={t("plans.hero.subtitle")}
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        {isLoading && <p className="text-muted-foreground">{t("plans.loading")}</p>}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {(plans ?? []).map((p) => {
            const total = Number(p.daily_rate) * p.duration_days;
            return (
              <div key={p.id} className="glass-card flex flex-col rounded-2xl p-6">
                <h2 className="font-display text-xl font-bold">{p.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-5 font-display text-4xl font-bold text-gradient">
                  {Number(p.daily_rate)}%
                </p>
                <p className="text-xs text-muted-foreground">{t("plans.perDay")}</p>
                <ul className="mt-6 flex-1 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />{" "}
                    {t("plans.duration", { days: p.duration_days })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />{" "}
                    {t("plans.min", { amount: formatMoney(p.min_amount) })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />{" "}
                    {t("plans.max", { amount: formatMoney(p.max_amount) })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />{" "}
                    {t("plans.total", { total: total.toFixed(1) })}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {p.capital_back ? t("plans.capitalBack") : t("plans.capitalReinvested")}
                  </li>
                </ul>
                <Button asChild className="mt-6 w-full">
                  <Link to="/auth" search={{ mode: "signup" }}>
                    {t("plans.subscribe")}
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>

        <div className="glass-card mt-12 rounded-2xl p-6 text-sm leading-relaxed text-muted-foreground">
          {t("plans.disclaimer")}
        </div>
      </section>
    </PublicLayout>
  );
}
