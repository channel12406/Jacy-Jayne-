import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, PageHero } from "@/components/site/public-layout";
import { useI18n } from "@/components/site/i18n-context";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Meridian Capital" },
      {
        name: "description",
        content:
          "Dépôts, retraits, rendements, parrainage, sécurité : toutes les réponses aux questions les plus fréquentes des investisseurs Meridian.",
      },
      { property: "og:title", content: "FAQ — Meridian Capital" },
      {
        property: "og:description",
        content: "Réponses sur les dépôts, retraits, rendements et le parrainage.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { t } = useI18n();

  const groups = [
    {
      title: t("faq.group1.title"),
      items: [
        { q: t("faq.g1q1.q"), a: t("faq.g1q1.a") },
        { q: t("faq.g1q2.q"), a: t("faq.g1q2.a") },
        { q: t("faq.g1q3.q"), a: t("faq.g1q3.a") },
      ],
    },
    {
      title: t("faq.group2.title"),
      items: [
        { q: t("faq.g2q1.q"), a: t("faq.g2q1.a") },
        { q: t("faq.g2q2.q"), a: t("faq.g2q2.a") },
        { q: t("faq.g2q3.q"), a: t("faq.g2q3.a") },
      ],
    },
    {
      title: t("faq.group3.title"),
      items: [
        { q: t("faq.g3q1.q"), a: t("faq.g3q1.a") },
        { q: t("faq.g3q2.q"), a: t("faq.g3q2.a") },
        { q: t("faq.g3q3.q"), a: t("faq.g3q3.a") },
      ],
    },
    {
      title: t("faq.group4.title"),
      items: [
        { q: t("faq.g4q1.q"), a: t("faq.g4q1.a") },
        { q: t("faq.g4q2.q"), a: t("faq.g4q2.a") },
      ],
    },
  ];

  return (
    <PublicLayout>
      <PageHero
        eyebrow={t("faq.hero.eyebrow")}
        title={t("faq.hero.title")}
        subtitle={t("faq.hero.subtitle")}
      />
      <section className="mx-auto max-w-3xl space-y-12 px-4 py-16">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="text-2xl font-bold">{g.title}</h2>
            <Accordion type="single" collapsible className="mt-4">
              {g.items.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </section>
    </PublicLayout>
  );
}
