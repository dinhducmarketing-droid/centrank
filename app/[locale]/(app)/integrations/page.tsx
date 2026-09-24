import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isGoogleConfigured } from "@/lib/config";
import { getIntegration } from "@/lib/db/projects";
import { disconnectIntegration } from "./actions";
import {
  Search,
  BarChart3,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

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
  const gsc = await getIntegration("gsc");
  const gscSites = gsc?.meta?.sites?.length ?? 0;

  const others = [
    {
      key: "ga4",
      icon: BarChart3,
      title: t("ga4Title"),
      desc: t("ga4Desc"),
      phase: t("phase2"),
    },
    {
      key: "ads",
      icon: Megaphone,
      title: t("adsTitle"),
      desc: t("adsDesc"),
      phase: t("phase3"),
    },
  ];

  return (
    <>
      <PageHeader title={t("title")} description={t("subtitle")} />

      {!googleReady && (
        <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
          ⚠️ {t("notConfigured")}
        </div>
      )}

      {sp.connected === "gsc" && sp.saved !== "0" && (
        <div className="mb-4 rounded-md border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
          ✅ {t("connectFlash", { count: Number(sp.sites ?? 0) })}
        </div>
      )}

      {sp.saved === "0" && (
        <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
          ⚠️ {t("saveWarn")}
        </div>
      )}

      {sp.error && (
        <div className="mb-4 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          ⚠️ {sp.error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {/* Google Search Console — có trạng thái kết nối thật */}
        <Card>
          <CardHeader>
            <Search className="size-8 text-primary" />
            <CardTitle className="mt-2 text-base">{t("gscTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("gscDesc")}</p>

            {gsc ? (
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                  <CheckCircle2 className="size-4" /> {t("connected")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t("connectedSites", { count: gscSites })}
                  {gsc.account_label ? ` · ${gsc.account_label}` : ""}
                </div>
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

        {/* GA4 & Google Ads — chưa mở (giai đoạn sau) */}
        {others.map((it) => (
          <Card key={it.key}>
            <CardHeader>
              <it.icon className="size-8 text-primary" />
              <CardTitle className="mt-2 text-base">{it.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{it.desc}</p>
              <Badge variant="outline">
                <AlertTriangle className="size-3" /> {it.phase}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
