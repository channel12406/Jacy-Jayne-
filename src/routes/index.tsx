import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ShieldCheck,
  Timer,
  Wallet,
  Users,
  LineChart,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PublicLayout } from "@/components/site/public-layout";
import { useI18n } from "@/components/site/i18n-context";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { formatMoney } from "@/lib/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meridian Capital — Investissement crypto à rendement quotidien" },
      {
        name: "description",
        content:
          "Investissez à partir de 50 $ et suivez vos gains quotidiens en temps réel. Dépôts crypto, retraits validés manuellement, programme de parrainage à 5 %.",
      },
      {
        property: "og:title",
        content: "Meridian Capital — Investissement crypto à rendement quotidien",
      },
      {
        property: "og:description",
        content:
          "Investissez à partir de 50 $ et suivez vos gains quotidiens en temps réel. Dépôts crypto, retraits validés manuellement, programme de parrainage à 5 %.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();

  const stats = [
    { value: "24 800+", label: t("index.stat.investors") },
    { value: "182 M$", label: t("index.stat.capital") },
    { value: "99,2 %", label: t("index.stat.withdrawals") },
    { value: "7 ans", label: t("index.stat.experience") },
  ];

  const steps = [
    {
      icon: Users,
      title: t("index.step1.title"),
      text: t("index.step1.text"),
    },
    {
      icon: Wallet,
      title: t("index.step2.title"),
      text: t("index.step2.text"),
    },
    {
      icon: LineChart,
      title: t("index.step3.title"),
      text: t("index.step3.text"),
    },
    {
      icon: Timer,
      title: t("index.step4.title"),
      text: t("index.step4.text"),
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: t("index.feat1.title"),
      text: t("index.feat1.text"),
    },
    {
      icon: Timer,
      title: t("index.feat2.title"),
      text: t("index.feat2.text"),
    },
    {
      icon: Users,
      title: t("index.feat3.title"),
      text: t("index.feat3.text"),
    },
  ];

  const faqItems = [
    { q: t("index.faq1.q"), a: t("index.faq1.a") },
    { q: t("index.faq2.q"), a: t("index.faq2.a") },
    { q: t("index.faq3.q"), a: t("index.faq3.a") },
    { q: t("index.faq4.q"), a: t("index.faq4.a") },
  ];

  const { data: plans } = useQuery({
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
      <section className="hero-glow relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> {t("index.hero.badge")}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] md:text-6xl">
              {t("index.hero.title.prefix")}{" "}
              <span className="text-gradient">{t("index.hero.title.accent")}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {t("index.hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/auth" search={{ mode: "signup" }}>
                  {t("index.hero.ctaStart")} <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/plans">{t("index.hero.ctaPlans")}</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 shadow-[var(--shadow-elevated)]">
            <p className="text-sm text-muted-foreground">{t("index.portfolio.preview")}</p>
            <p className="mt-2 font-display text-4xl font-bold">{formatMoney(18420.55)}</p>
            <p className="mt-1 text-sm text-primary">{t("index.portfolio.today")}</p>
            <div className="mt-6 space-y-3">
              {[
                { name: "Gold", day: 12, total: 35 },
                { name: "Silver", day: 20, total: 25 },
                { name: "Starter", day: 4, total: 15 },
              ].map((row) => {
                const pct = Math.round((row.day / row.total) * 100);
                return (
                  <div key={row.name} className="rounded-2xl bg-surface-2/70 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>
                        {row.name} — {t("index.portfolio.day")} {row.day}/{row.total}
                      </span>
                      <span className="text-muted-foreground">{pct}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" /> {t("index.portfolio.disclaimer")}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-surface/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold">{t("index.how.title")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="glass-card rounded-2xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold text-muted-foreground">
                  {t("index.how.step", { n: i + 1 })}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">{t("index.plans.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("index.plans.subtitle")}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/plans">{t("index.plans.compare")}</Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {(plans ?? []).map((p, i) => (
            <div
              key={p.id}
              className={`glass-card rounded-2xl p-6 ${i === 2 ? "border-primary/50" : ""}`}
            >
              {i === 2 && (
                <span className="mb-3 inline-block rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {t("index.plans.mostChosen")}
                </span>
              )}
              <h3 className="font-display text-xl font-bold">{p.name}</h3>
              <p className="mt-3 font-display text-3xl font-bold text-gradient">
                {Number(p.daily_rate)}%
              </p>
              <p className="text-xs text-muted-foreground">
                {t("index.plans.perDay", { days: p.duration_days })}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {t("index.plans.range", {
                    min: formatMoney(p.min_amount),
                    max: formatMoney(p.max_amount),
                  })}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {t("index.plans.earnedDaily")}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {p.capital_back
                    ? t("index.plans.capitalBack")
                    : t("index.plans.capitalReinvested")}
                </li>
              </ul>
              <Button asChild className="mt-6 w-full">
                <Link to="/auth" search={{ mode: "signup" }}>
                  {t("index.plans.invest")}
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-surface/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold">{t("index.faq.title")}</h2>
        <Accordion type="single" collapsible className="mt-8">
          {faqItems.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="glass-card flex flex-col items-center gap-6 rounded-3xl px-6 py-14 text-center">
          <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">{t("index.cta.title")}</h2>
          <p className="max-w-xl text-muted-foreground">{t("index.cta.subtitle")}</p>
          <Button asChild size="lg">
            <Link to="/auth" search={{ mode: "signup" }}>
              {t("index.cta.button")} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
