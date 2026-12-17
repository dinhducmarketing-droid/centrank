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
  TrendingDown,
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

  const deltaUp = (d: string) => !d.trim().startsWith("-");

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        action={
          isReal ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
              <span className="size-1.5 rounded-full bg-success" />
              {t("realNote")}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning-fg">
              {t("demoNote")}
            </span>
          )
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5"
          >
            <header className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {k.label}
              </h3>
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-primary">
                <k.icon className="size-[18px]" aria-hidden="true" />
              </span>
            </header>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums tracking-tight">
                {k.value}
              </span>
              {k.delta && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
                    deltaUp(k.delta)
                      ? "bg-success-bg text-success-fg"
                      : "bg-danger-bg text-danger-fg"
                  }`}
                >
                  {deltaUp(k.delta) ? (
                    <TrendingUp className="size-3" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="size-3" aria-hidden="true" />
                  )}
                  {k.delta}
                </span>
              )}
            </div>
            {k.delta && (
              <p className="text-xs text-muted-foreground">{t("vsLastWeek")}</p>
            )}
          </article>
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
          <CardContent className="space-y-1">
            {topKeywords.length === 0 && (
              <p className="text-sm text-muted-foreground">—</p>
            )}
            {topKeywords.map((k) => (
              <div
                key={k.term}
                className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted/60"
              >
                <span className="truncate">{k.term}</span>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge variant="secondary" className="font-mono tabular-nums">
                    #{k.pos}
                  </Badge>
                  {k.change !== null && (
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums ${
                        k.change >= 0 ? "text-success-fg" : "text-danger-fg"
                      }`}
                    >
                      {k.change >= 0 ? (
                        <TrendingUp className="size-3" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="size-3" aria-hidden="true" />
                      )}
                      {Math.abs(k.change)}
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
