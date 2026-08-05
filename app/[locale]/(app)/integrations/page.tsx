import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isGoogleConfigured } from "@/lib/config";
import { Search, BarChart3, Megaphone } from "lucide-react";

export default async function IntegrationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Integrations");
  const googleReady = isGoogleConfigured();

  const items = [
    {
      key: "gsc",
      icon: Search,
      title: t("gscTitle"),
      desc: t("gscDesc"),
      status: "available" as const,
    },
    {
      key: "ga4",
      icon: BarChart3,
      title: t("ga4Title"),
      desc: t("ga4Desc"),
      status: "phase2" as const,
    },
    {
      key: "ads",
      icon: Megaphone,
      title: t("adsTitle"),
      desc: t("adsDesc"),
      status: "phase3" as const,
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

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <Card key={it.key}>
            <CardHeader>
              <it.icon className="size-8 text-primary" />
              <CardTitle className="mt-2 text-base">{it.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{it.desc}</p>
              {it.status === "available" ? (
                <form action="/api/integrations/google/start" method="get">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!googleReady}
                  >
                    {t("connect")}
                  </Button>
                </form>
              ) : (
                <Badge variant="outline">
                  {it.status === "phase2" ? t("phase2") : t("phase3")}
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
