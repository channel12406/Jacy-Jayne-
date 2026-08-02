import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MessageSquare, Clock } from "lucide-react";
import { PublicLayout, PageHero } from "@/components/site/public-layout";
import { useI18n } from "@/components/site/i18n-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Meridian Capital" },
      {
        name: "description",
        content:
          "Contactez l'équipe Meridian Capital pour toute question sur votre compte, vos dépôts ou vos retraits.",
      },
      { property: "og:title", content: "Contact — Meridian Capital" },
      { property: "og:description", content: "Notre support vous répond sous 24 heures." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);
  const { t } = useI18n();

  const schema = z.object({
    name: z.string().trim().min(2, t("contact.nameTooShort")).max(100),
    email: z.string().trim().email(t("contact.emailInvalid")).max(255),
    message: z.string().trim().min(10, t("contact.messageTooShort")).max(1000),
  });

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(t("contact.success"));
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  const infoCards = [
    { icon: Mail, title: t("contact.card.email"), text: "support@meridiancapital.io" },
    { icon: MessageSquare, title: t("contact.card.chat"), text: t("contact.card.chatText") },
    { icon: Clock, title: t("contact.card.hours"), text: t("contact.card.hoursText") },
  ];

  return (
    <PublicLayout>
      <PageHero
        eyebrow={t("contact.hero.eyebrow")}
        title={t("contact.hero.title")}
        subtitle={t("contact.hero.subtitle")}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {infoCards.map((c) => (
            <div key={c.title} className="glass-card rounded-2xl p-5">
              <c.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-3 font-semibold">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="glass-card space-y-4 rounded-2xl p-6">
          <div className="space-y-2">
            <Label htmlFor="name">{t("contact.form.name")}</Label>
            <Input id="name" name="name" maxLength={100} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t("contact.form.email")}</Label>
            <Input id="email" name="email" type="email" maxLength={255} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">{t("contact.form.message")}</Label>
            <Textarea id="message" name="message" rows={6} maxLength={1000} required />
          </div>
          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? t("contact.form.sending") : t("contact.form.submit")}
          </Button>
        </form>
      </section>
    </PublicLayout>
  );
}
