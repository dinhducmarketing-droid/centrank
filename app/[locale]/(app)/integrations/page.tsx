import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { isGoogleConfigured } from "@/lib/config";
import { getIntegration, listProjects } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";
import { disconnectIntegration, connectGa4, setGscSite } from "./actions";
import {
  Search,
  BarChart3,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Globe,
} from "lucide-react";

export const dynamic = "force-dynamic";

function StatusPill({
  tone,
  children,
}: {
  tone: "success" | "warning" | "muted";
  children: React.ReactNode;
}) {
  const cls =
    tone === "success"
      ? "bg-success-bg text-success-fg"
      : tone === "warning"
        ? "bg-warning-bg text-warning-fg"
        : "bg-muted text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}
    >
      {children}
    </span>
  );
}

export default async function IntegrationsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    connected?: string;
    sites?: string;
    saved?: string;
    error?: string;
  }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations("Integrations");
  const tp = await getTranslations("Projects");

  const googleReady = isGoogleConfigured();
  const projectId = await getActiveProjectId();
  const [gsc, ga4, projects] = await Promise.all([
    getIntegration("gsc", projectId),
    getIntegration("ga4", projectId),
    listProjects(),
  ]);
  const gscSitesArr = gsc?.meta?.sites ?? [];
  const gscSites = gscSitesArr.length;
  const selectedSite = gsc?.meta?.selectedSite ?? gscSitesArr[0];

  return (
    <>
      <PageHeader title={t("title")} description={t("subtitle")} />

      {!googleReady && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning-bg p-3 text-sm text-warning-fg">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("notConfigured")}
        </div>
      )}
      {sp.connected === "gsc" && sp.saved !== "0" && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-success/30 bg-success-bg p-3 text-sm text-success-fg">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("connectFlash", { count: Number(sp.sites ?? 0) })}
        </div>
      )}
      {sp.saved === "0" && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning-bg p-3 text-sm text-warning-fg">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("saveWarn")}
        </div>
      )}
      {sp.error && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger-bg p-3 text-sm text-danger-fg">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {sp.error}
        </div>
      )}

      {/* Provider cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Google Search Console */}
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                  <Search className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold">{t("gscTitle")}</h2>
                  <p className="text-xs text-muted-foreground">{t("gscDesc")}</p>
                </div>
              </div>
              {gsc && (
                <StatusPill tone="success">
                  <CheckCircle2 className="size-3" aria-hidden="true" />
                  {t("connected")}
                </StatusPill>
              )}
            </div>

            {gsc ? (
              <div className="space-y-3 border-t border-border pt-3">
                <div className="text-xs text-muted-foreground">
                  {t("connectedSites", { count: gscSites })}
                  {selectedSite ? (
                    <span className="font-mono"> · {selectedSite}</span>
                  ) : (
                    ""
                  )}
                </div>
                {gscSitesArr.length > 1 && (
                  <form action={setGscSite} className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">
                      {t("chooseSite")}
                    </label>
                    <div className="flex gap-2">
                      <select
                        name="site"
                        defaultValue={selectedSite}
                        className="h-8 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        {gscSitesArr.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <Button type="submit" size="sm" variant="outline">
                        {t("save")}
                      </Button>
                    </div>
                  </form>
                )}
                <div className="flex gap-2">
                  <form action="/api/integrations/google/start" method="get">
                    <Button type="submit" variant="outline" size="sm">
                      {t("reconnect")}
                    </Button>
                  </form>
                  <form action={disconnectIntegration}>
                    <input type="hidden" name="id" value={gsc.id} />
                    <Button type="submit" variant="ghost" size="sm">
                      {t("disconnect")}
                    </Button>
                  </form>
                </div>
              </div>
            ) : (
              <form
                action="/api/integrations/google/start"
                method="get"
                className="border-t border-border pt-3"
              >
                <Button type="submit" className="w-full" disabled={!googleReady}>
                  {t("connect")}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Google Analytics 4 */}
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                  <BarChart3 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold">{t("ga4Title")}</h2>
                  <p className="text-xs text-muted-foreground">{t("ga4Desc")}</p>
                </div>
              </div>
              {ga4 && (
                <StatusPill tone="success">
                  <CheckCircle2 className="size-3" aria-hidden="true" />
                  {t("connected")}
                </StatusPill>
              )}
            </div>

            <div className="border-t border-border pt-3">
              {ga4 ? (
                <div className="space-y-3">
                  {ga4.account_label && (
                    <div className="font-mono text-xs text-muted-foreground">
                      {ga4.account_label}
                    </div>
                  )}
                  <form action={disconnectIntegration}>
                    <input type="hidden" name="id" value={ga4.id} />
                    <Button type="submit" variant="ghost" size="sm">
                      {t("disconnect")}
                    </Button>
                  </form>
                </div>
              ) : gsc ? (
                <form action={connectGa4}>
                  <Button type="submit" className="w-full">
                    {t("connect")}
                  </Button>
                </form>
              ) : (
                <StatusPill tone="warning">
                  <AlertTriangle className="size-3" aria-hidden="true" />
                  {t("ga4Need")}
                </StatusPill>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Google Ads — coming soon */}
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <Megaphone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold">{t("adsTitle")}</h2>
                  <p className="text-xs text-muted-foreground">{t("adsDesc")}</p>
                </div>
              </div>
              <StatusPill tone="warning">{t("phase3")}</StatusPill>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security banner */}
      <section className="mt-6 grid gap-6 rounded-2xl bg-[#101828] p-6 text-slate-100 lg:grid-cols-3 lg:items-center dark:bg-[#0B1120] dark:ring-1 dark:ring-white/10">
        <div className="lg:col-span-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {t("securityBadge")}
          </span>
          <h2 className="mt-3 font-heading text-xl font-bold tracking-tight text-white">
            {t("securityTitle")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {t("securityDesc")}{" "}
            <span className="font-mono text-cyan-400">webmasters.readonly</span>,{" "}
            <span className="font-mono text-cyan-400">analytics.readonly</span>.
          </p>
        </div>
        <ol className="space-y-2.5">
          {[t("step1"), t("step2"), t("step3")].map((step, i) => (
            <li key={step} className="flex items-center gap-2 text-sm text-slate-200">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success/20 font-mono text-[11px] font-semibold text-success">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* Per-website detail table */}
      {projects.length > 0 && (
        <Card className="mt-6 overflow-hidden p-0">
          <div className="border-b border-border p-5">
            <h2 className="font-semibold">{t("detailTitle")}</h2>
          </div>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                  <tr>
                    <th className="px-6 py-2.5 font-medium">{tp("colWebsite")}</th>
                    <th className="px-6 py-2.5 font-medium">{tp("colGsc")}</th>
                    <th className="px-6 py-2.5 font-medium">{tp("colGa4")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {projects.map((p) => (
                    <tr key={p.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent text-primary">
                            <Globe className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-medium">{p.name}</p>
                            <p className="truncate font-mono text-xs text-muted-foreground">
                              {p.domain || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <StatusPill tone={p.connected ? "success" : "muted"}>
                          {p.connected && (
                            <CheckCircle2 className="size-3" aria-hidden="true" />
                          )}
                          {p.connected ? tp("connected") : tp("notConnected")}
                        </StatusPill>
                      </td>
                      <td className="px-6 py-3">
                        <StatusPill tone={p.ga4Connected ? "success" : "muted"}>
                          {p.ga4Connected && (
                            <CheckCircle2 className="size-3" aria-hidden="true" />
                          )}
                          {p.ga4Connected ? tp("connected") : tp("notConnected")}
                        </StatusPill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
