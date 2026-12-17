import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isGoogleConfigured } from "@/lib/config";
import { getIntegration } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";
import { disconnectIntegration, connectGa4, setGscSite } from "./actions";
import {
  Search,
  BarChart3,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export const dynamic = "force-dynamic";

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

  const googleReady = isGoogleConfigured();
  const projectId = await getActiveProjectId();
  const gsc = await getIntegration("gsc", projectId);
  const ga4 = await getIntegration("ga4", projectId);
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

      <div className="grid gap-4 md:grid-cols-3">
        {/* Google Search Console */}
        <Card>
          <CardHeader>
            <Search className="size-8 text-primary" />
            <CardTitle className="mt-2 text-base">{t("gscTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("gscDesc")}</p>
            {gsc ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
                  <CheckCircle2 className="size-3.5" /> {t("connected")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t("connectedSites", { count: gscSites })}
                  {selectedSite ? ` · ${selectedSite}` : ""}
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
                        className="h-8 min-w-0 flex-1 rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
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
              <form action="/api/integrations/google/start" method="get">
                <Button type="submit" className="w-full" disabled={!googleReady}>
                  {t("connect")}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Google Analytics 4 — tái dùng token của Search Console */}
        <Card>
          <CardHeader>
            <BarChart3 className="size-8 text-primary" />
            <CardTitle className="mt-2 text-base">{t("ga4Title")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("ga4Desc")}</p>
            {ga4 ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
                  <CheckCircle2 className="size-3.5" /> {t("connected")}
                </div>
                {ga4.account_label && (
                  <div className="text-xs text-muted-foreground">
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
              <Badge variant="outline">
                <AlertTriangle className="size-3" /> {t("ga4Need")}
              </Badge>
            )}
          </CardContent>
        </Card>

        {/* Google Ads — chưa mở (cần developer token, giai đoạn sau) */}
        <Card>
          <CardHeader>
            <Megaphone className="size-8 text-primary" />
            <CardTitle className="mt-2 text-base">{t("adsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("adsDesc")}</p>
            <Badge variant="outline">
              <AlertTriangle className="size-3" /> {t("phase3")}
            </Badge>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
