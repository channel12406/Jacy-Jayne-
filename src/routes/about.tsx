import { createFileRoute } from "@tanstack/react-router";
import { Target, Compass, Building2, ShieldCheck } from "lucide-react";
import { PublicLayout, PageHero } from "@/components/site/public-layout";
import { useI18n } from "@/components/site/i18n-context";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Meridian Capital" },
      {
        name: "description",
        content:
          "Meridian Capital gère des stratégies algorithmiques sur les marchés numériques depuis 2018. Découvrez notre approche et notre équipe.",
      },
      { property: "og:title", content: "À propos — Meridian Capital" },
      {
        property: "og:description",
        content: "Notre approche de la gestion d'actifs numériques et nos engagements clients.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();

  const blocks = [
    { icon: Target, title: t("about.b1.title"), text: t("about.b1.text") },
    { icon: Compass, title: t("about.b2.title"), text: t("about.b2.text") },
    { icon: Building2, title: t("about.b3.title"), text: t("about.b3.text") },
    { icon: ShieldCheck, title: t("about.b4.title"), text: t("about.b4.text") },
  ];

  const stats = [
    { k: "2018", v: t("about.s1") },
    { k: "24", v: t("about.s2") },
    { k: "38", v: t("about.s3") },
  ];

  return (
    <PublicLayout>
      <PageHero
        eyebrow={t("about.hero.eyebrow")}
        title={t("about.hero.title")}
        subtitle={t("about.hero.subtitle")}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
        {blocks.map((b) => (
          <div key={b.title} className="glass-card rounded-2xl p-7">
            <b.icon className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">{b.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
          </div>
        ))}
      </section>

      <section className="border-t border-border/60 bg-surface/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.k}>
              <p className="font-display text-4xl font-bold text-gradient">{s.k}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
