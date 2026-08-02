import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { LogOut, Wallet, TrendingUp, Coins, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useProfile, useSession, useWallet } from "@/hooks/use-account";
import { useI18n } from "@/components/site/i18n-context";
import { LangSwitcher } from "@/components/site/lang-switcher";
import { Button } from "@/components/ui/button";
import { formatDate, formatMoney, typeLabel } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Tableau de bord — Meridian Capital" },
      { name: "description", content: "Suivez vos soldes, vos plans actifs et vos gains." },
      { property: "og:title", content: "Tableau de bord — Meridian Capital" },
      { property: "og:description", content: "Votre portefeuille investisseur en temps réel." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useI18n();
  const { data: user } = useSession();
  const { data: profile } = useProfile();
  const { data: wallet } = useWallet();

  const { data: investments } = useQuery({
    queryKey: ["investments", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("investments")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: transactions } = useQuery({
    queryKey: ["transactions", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(8);
      if (error) throw error;
      return data;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const cards = [
    { icon: Wallet, label: t("dash.balance"), value: wallet?.balance },
    { icon: Coins, label: t("dash.invested"), value: wallet?.invested },
    { icon: TrendingUp, label: t("dash.totalEarned"), value: wallet?.total_earned },
    { icon: Users, label: t("dash.referralEarned"), value: wallet?.referral_earned },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/60 bg-surface/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="font-display text-lg font-bold">
            Meridian Capital
          </Link>
          <div className="flex items-center gap-3">
            <LangSwitcher />
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="mr-2 h-4 w-4" /> {t("dash.signOut")}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold">
          {t("dash.greeting", {
            name: profile?.full_name || user?.email?.split("@")[0] || "",
          })}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("dash.referral")} <span className="text-primary">{profile?.referral_code}</span>
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="glass-card rounded-2xl p-5">
              <c.icon className="h-5 w-5 text-primary" />
              <p className="mt-3 text-xs text-muted-foreground">{c.label}</p>
              <p className="mt-1 font-display text-2xl font-bold">{formatMoney(c.value)}</p>
            </div>
          ))}
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">{t("dash.investments.title")}</h2>
            <div className="mt-4 space-y-3">
              {(investments ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">{t("dash.investments.empty")}</p>
              )}
              {(investments ?? []).map((inv) => (
                <div key={inv.id} className="rounded-xl bg-surface-2/60 p-4">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span>{inv.plan_name}</span>
                    <span>{formatMoney(inv.amount)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t("dash.investments.perDay", { rate: Number(inv.daily_rate) })} ·{" "}
                    {t("dash.investments.gains", { amount: formatMoney(inv.earned) })} ·{" "}
                    {t("dash.investments.ends", { date: formatDate(inv.ends_at) })}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-semibold">{t("dash.transactions.title")}</h2>
            <div className="mt-4 space-y-3">
              {(transactions ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">{t("dash.transactions.empty")}</p>
              )}
              {(transactions ?? []).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between rounded-xl bg-surface-2/60 p-4 text-sm"
                >
                  <div>
                    <p className="font-medium">{typeLabel(tx.type)}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(tx.created_at)}</p>
                  </div>
                  <span className="font-semibold">{formatMoney(tx.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
