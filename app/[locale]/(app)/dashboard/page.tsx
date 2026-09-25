import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { TrafficChart, type TrafficPoint } from "@/components/traffic-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MousePointerClick,
  Users,
  DollarSign,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { getDashboardGsc, getDashboardGa4 } from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const demoTraffic: TrafficPoint[] = [
  { date: "Mon", organic: 320, paid: 120 },
  { date: "Tue", organic: 380, paid: 140 },
  { date: "Wed", organic: 350, paid: 110 },
  { date: "Thu", organic: 470, paid: 160 },
  { date: "Fri", organic: 520, paid: 180 },
  { date: "Sat", organic: 610, paid: 150 },
  { date: "Sun", organic: 580, paid: 130 },
];

const demoTopKeywords: { term: string; pos: number; change: number | null }[] = [
  { term: "seo services", pos: 3, change: +2 },
  { term: "website design", pos: 7, change: -1 },
  { term: "seo management software", pos: 5, change: +4 },
  { term: "seo content writing", pos: 11, change: +6 },
];

const nf = (n: number) => n.toLocaleString("en-US");

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Dashboard");

  const [gsc, ga4] = await Promise.all([
    getDashboardGsc(),
    getDashboardGa4(),
  ]);
  const isReal = gsc !== null;

  type Kpi = {
    label: string;
    value: string;
    delta?: string;
    icon: typeof MousePointerClick;
  };

  const kpis: Kpi[] = gsc
    ? [
        { label: t("kpiClicks"), value: nf(gsc.clicks), icon: MousePointerClick },
        { label: t("kpiUsers"), value: ga4 ? nf(ga4.users) : "—", icon: Users },
        { label: t("kpiAvgPos"), value: String(gsc.avgPosition), icon: TrendingUp },
        { label: t("kpiTop10"), value: nf(gsc.top10), icon: Trophy },
      ]
    : [
        { label: t("kpiClicks"), value: "12,480", delta: "+8.2%", icon: MousePointerClick },
        { label: t("kpiUsers"), value: "8,913", delta: "+3.1%", icon: Users },
        { label: t("kpiCost"), value: "$4.2k", delta: "-1.4%", icon: DollarSign },
        { label: t("kpiTop10"), value: "37", delta: "+5", icon: TrendingUp },
      ];

  const traffic: TrafficPoint[] = gsc
    ? gsc.daily.map((d) => ({
        date: d.date.slice(5),
        organic: d.clicks,
        paid: 0,
      }))
    : demoTraffic;

  const topKeywords = gsc
    ? gsc.topQueries.map((q) => ({
        term: q.query,
        pos: Math.round(q.position),
        change: null as number | null,
      }))
    : demoTopKeywords;

  return (
    <>
      <PageHeader title={t("title")} description={t("subtitle")} />

      <div
        className={`mb-2 text-xs ${isReal ? "text-emerald-600" : "text-amber-600"}`}
      >
        {isReal ? `✅ ${t("realNote")}` : t("demoNote")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {k.label}
              </CardTitle>
              <k.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{k.value}</div>
              {k.delta && (
                <p className="text-xs text-muted-foreground">
                  {k.delta} {t("vsLastWeek")}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("trafficTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <TrafficChart data={traffic} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("topKeywords")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topKeywords.length === 0 && (
              <p className="text-sm text-muted-foreground">—</p>
            )}
            {topKeywords.map((k) => (
              <div
                key={k.term}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span className="truncate">{k.term}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">#{k.pos}</Badge>
                  {k.change !== null && (
                    <span
                      className={
                        k.change >= 0 ? "text-emerald-600" : "text-red-500"
                      }
                    >
                      {k.change >= 0 ? "▲" : "▼"} {Math.abs(k.change)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
