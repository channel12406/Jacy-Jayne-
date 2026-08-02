import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/components/site/i18n-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: search.mode === "signup" ? ("signup" as const) : ("login" as const),
    ref: typeof search.ref === "string" ? search.ref : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Connexion et inscription — Meridian Capital" },
      {
        name: "description",
        content:
          "Connectez-vous à votre espace Meridian Capital ou créez un compte pour investir en quelques minutes.",
      },
      { property: "og:title", content: "Connexion — Meridian Capital" },
      { property: "og:description", content: "Accédez à votre tableau de bord investisseur." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { mode, ref } = Route.useSearch();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [isSignup, setIsSignup] = useState(mode === "signup");
  const [loading, setLoading] = useState(false);

  const emailSchema = z.string().trim().email(t("auth.emailInvalid")).max(255);
  const passwordSchema = z.string().min(8, t("auth.passwordMin")).max(72);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = emailSchema.safeParse(form.get("email"));
    const password = passwordSchema.safeParse(form.get("password"));
    if (!email.success) return toast.error(email.error.issues[0].message);
    if (!password.success) return toast.error(password.error.issues[0].message);

    setLoading(true);
    try {
      if (isSignup) {
        const fullName = String(form.get("full_name") ?? "")
          .trim()
          .slice(0, 100);
        const country = String(form.get("country") ?? "")
          .trim()
          .slice(0, 60);
        const referral = String(form.get("referral_code") ?? ref ?? "")
          .trim()
          .slice(0, 20);
        const { error } = await supabase.auth.signUp({
          email: email.data,
          password: password.data,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: fullName, country, referral_code: referral },
          },
        });
        if (error) throw error;
        toast.success(t("auth.accountCreated"));
        navigate({ to: "/dashboard", replace: true });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.data,
          password: password.data,
        });
        if (error) throw error;
        navigate({ to: "/dashboard", replace: true });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("auth.error"));
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    const email = window.prompt(t("auth.resetPrompt"));
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) return toast.error(t("auth.emailInvalid"));
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) toast.error(error.message);
    else toast.success(t("auth.resetSent"));
  }

  return (
    <div className="hero-glow flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Link to="/" className="mb-8 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <TrendingUp className="h-5 w-5" />
        </span>
        <span className="font-display text-lg font-bold">Meridian Capital</span>
      </Link>

      <div className="glass-card w-full max-w-md rounded-3xl p-8">
        <h1 className="text-2xl font-bold">
          {isSignup ? t("auth.title.signup") : t("auth.title.login")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isSignup ? t("auth.subtitle.signup") : t("auth.subtitle.login")}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSignup && (
            <>
              <div className="space-y-2">
                <Label htmlFor="full_name">{t("auth.fullName")}</Label>
                <Input id="full_name" name="full_name" maxLength={100} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">{t("auth.country")}</Label>
                <Input id="country" name="country" maxLength={60} />
              </div>
            </>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">{t("auth.email")}</Label>
            <Input id="email" name="email" type="email" maxLength={255} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t("auth.password")}</Label>
            <Input id="password" name="password" type="password" maxLength={72} required />
          </div>
          {isSignup && (
            <div className="space-y-2">
              <Label htmlFor="referral_code">{t("auth.referral")}</Label>
              <Input
                id="referral_code"
                name="referral_code"
                defaultValue={ref ?? ""}
                maxLength={20}
              />
            </div>
          )}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? t("auth.loading")
              : isSignup
                ? t("auth.submit.signup")
                : t("auth.submit.login")}
          </Button>
        </form>

        <div className="mt-5 flex flex-col gap-2 text-center text-sm">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setIsSignup((v) => !v)}
          >
            {isSignup ? t("auth.toLogin") : t("auth.toSignup")}
          </button>
          {!isSignup && (
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={handleReset}
            >
              {t("auth.forgot")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
