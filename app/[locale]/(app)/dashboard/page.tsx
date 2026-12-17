import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { TrafficChart, type TrafficPoint } from "@/components/traffic-chart";
import { Sparkline } from "@/components/sparkline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MousePointerClick,
  Eye,
  Users,
  TrendingUp,
  TrendingDown,
  Trophy,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDashboardGsc, getDashboardGa4 } from "@/lib/google/dashboard";
import { listProjects } from "@/lib/db/projects";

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
const compact = (n: number) =>
  Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Dashboard");
  const tp = await getTranslations("Projects");

  const [gsc, ga4, projects] = await Promise.all([
    getDashboardGsc(),
    getDashboardGa4(),
    listProjects(),
  ]);
  const isReal = gsc !== null;

  const clicksSeries = gsc
    ? gsc.daily.map((d) => d.clicks)
    : [42, 48, 45, 60, 72, 80, 98];
  const imprSeries = gsc
    ? gsc.daily.map((d) => d.impressions)
    : [120, 135, 150, 165, 180, 205, 240];

  type Kpi = {
    label: string;
    value: string;
    delta?: string;
    sub?: string;
    icon: typeof MousePointerClick;
    series?: number[];
  };

  const kpis: Kpi[] = [
    {
      label: t("kpiWebsites"),
      value: nf(projects.length),
      sub: t("limit", { n: 100 }),
      icon: Globe,
    },
    {
      label: t("kpiClicks"),
      value: isReal ? nf(gsc!.clicks) : "142,860",
      delta: isReal ? undefined : "+12.4%",
      icon: MousePointerClick,
      series: clicksSeries,
    },
    {
      label: t("kpiImpressions"),
      value: isReal ? compact(gsc!.impressions) : "1.84M",
      delta: isReal ? undefined : "+8.9%",
      icon: Eye,
      series: imprSeries,
    },
    {
      label: t("kpiUsers"),
      value: ga4 ? nf(ga4.users) : isReal ? "—" : "118,450",
      delta: isReal ? undefined : "+10.1%",
      icon: Users,
    },
    {
      label: t("kpiAvgPos"),
      value: isReal ? String(gsc!.avgPosition) : "7.2",
      delta: isReal ? undefined : "+0.6",
      icon: TrendingUp,
    },
    {
      label: t("kpiTop10"),
      value: isReal ? nf(gsc!.top10) : "184",
      delta: isReal ? undefined : "+14",
      icon: Trophy,
    },
  ];

  const traffic: TrafficPoint[] = gsc
    ? gsc.daily.map((d) => ({ date: d.date.slice(5), organic: d.clicks, paid: 0 }))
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
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {t("range28")}
            </span>
            {isReal ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
                <span className="size-1.5 rounded-full bg-success" />
                {t("realNote")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning-fg">
                {t("demoNote")}
              </span>
            )}
          </div>
        }
      />

      {/* 6 KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-4"
          >
            <header className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-medium text-muted-foreground">
                {k.label}
              </h3>
              <k.icon className="size-4 text-primary" aria-hidden="true" />
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-2xl font-bold tabular-nums tracking-tight">
                {k.value}
              </span>
              {k.delta && (
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    deltaUp(k.delta) ? "text-success-fg" : "text-danger-fg"
                  }`}
                >
                  {k.delta}
                </span>
              )}
            </div>
            {k.series ? (
              <Sparkline data={k.series} />
            ) : (
              k.sub && (
                <p className="text-xs text-muted-foreground">{k.sub}</p>
              )
            )}
          </article>
        ))}
      </div>

      {/* Area chart */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t("trafficTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <TrafficChart data={traffic} />
        </CardContent>
      </Card>

      {/* Websites + Top keywords */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle>{t("websitesTitle")}</CardTitle>
            <Link
              href="/projects"
              className="text-xs font-semibold text-primary hover:underline"
            >
              {t("viewAll")}
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {projects.length === 0 ? (
              <p className="px-6 pb-6 text-sm text-muted-foreground">—</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                    <tr>
                      <th className="px-6 py-2.5 font-medium">{tp("domain")}</th>
                      <th className="px-6 py-2.5 text-right font-medium">
                        {tp("connected")}
                      </th>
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
                              {p.domain && (
                                <p className="truncate font-mono text-xs text-muted-foreground">
                                  {p.domain}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-right">
                          {p.connected ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-semibold text-success-fg">
                              <CheckCircle2 className="size-3" aria-hidden="true" />
                              {tp("connected")}
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                              {tp("notConnected")}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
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
