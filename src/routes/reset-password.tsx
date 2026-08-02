import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/components/site/i18n-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nouveau mot de passe — Meridian Capital" },
      {
        name: "description",
        content: "Définissez un nouveau mot de passe pour votre compte Meridian Capital.",
      },
      { property: "og:title", content: "Nouveau mot de passe — Meridian Capital" },
      { property: "og:description", content: "Réinitialisation sécurisée de votre accès." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = z
      .string()
      .min(8, t("reset.passwordMin"))
      .max(72)
      .safeParse(form.get("password"));
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: parsed.data });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success(t("reset.success"));
    navigate({ to: "/dashboard", replace: true });
  }

  return (
    <div className="hero-glow flex min-h-screen items-center justify-center px-4">
      <form onSubmit={onSubmit} className="glass-card w-full max-w-md space-y-4 rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{t("reset.title")}</h1>
        <p className="text-sm text-muted-foreground">{t("reset.subtitle")}</p>
        <div className="space-y-2">
          <Label htmlFor="password">{t("reset.password")}</Label>
          <Input id="password" name="password" type="password" maxLength={72} required />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t("reset.loading") : t("reset.submit")}
        </Button>
      </form>
    </div>
  );
}
