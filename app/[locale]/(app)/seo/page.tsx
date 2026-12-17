import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { MetricAreaChart } from "@/components/metric-area-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MousePointerClick, Eye, Percent, TrendingUp } from "lucide-react";
import { getDashboardGsc } from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const nf = (n: number) => n.toLocaleString("en-US");
const compact = (n: number) =>
  Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

const demoDaily = [
  { date: "01/12", clicks: 1180 },
  { date: "05/12", clicks: 1320 },
  { date: "09/12", clicks: 1240 },
  { date: "13/12", clicks: 1580 },
  { date: "17/12", clicks: 1720 },
  { date: "21/12", clicks: 1910 },
  { date: "25/12", clicks: 2140 },
];

const demoQueries = [
  { query: "nội thất phòng khách hiện đại", clicks: 2840, position: 2.8 },
  { query: "thiết kế tủ bếp chung cư", clicks: 1120, position: 8.7 },
  { query: "sofa phòng khách nhỏ", clicks: 980, position: 4.1 },
  { query: "bàn ăn gỗ sồi tự nhiên", clicks: 760, position: 6.5 },
  { query: "kệ tivi gỗ công nghiệp", clicks: 540, position: 11.2 },
];

export default async function SeoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const s = await getTranslations("Seo");
  const t = await getTranslations("Dashboard");

  const gsc = await getDashboardGsc();
  const isReal = gsc !== null;

  const ctr =
    isReal && gsc!.impressions > 0
      ? ((gsc!.clicks / gsc!.impressions) * 100).toFixed(2) + "%"
      : isReal
        ? "—"
        : "7.98%";

  const kpis = [
    {
      label: t("kpiClicks"),
      value: isReal ? nf(gsc!.clicks) : "48,920",
      icon: MousePointerClick,
    },
    {
      label: t("kpiImpressions"),
      value: isReal ? compact(gsc!.impressions) : "612,400",
      icon: Eye,
    },
    { label: s("kpiCtr"), value: ctr, icon: Percent },
    {
      label: t("kpiAvgPos"),
      value: isReal ? String(gsc!.avgPosition) : "6.4",
      icon: TrendingUp,
    },
  ];

  const chartData = isReal
    ? gsc!.daily.map((d) => ({ date: d.date.slice(5), clicks: d.clicks }))
    : demoDaily;

  const queries = isReal
    ? gsc!.topQueries.map((q) => ({
        query: q.query,
        clicks: q.clicks,
        position: Math.round(q.position * 10) / 10,
      }))
    : demoQueries;

  return (
    <>
      <PageHeader
        title={s("title")}
        description={s("subtitle")}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {t("range28")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
              {s("source")}
            </span>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4"
          >
            <header className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-medium text-muted-foreground">
                {k.label}
              </h3>
              <k.icon className="size-4 text-primary" aria-hidden="true" />
            </header>
            <span className="font-mono text-2xl font-bold tabular-nums tracking-tight">
              {k.value}
            </span>
          </article>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{s("chartTitle")}</CardTitle>
          <p className="text-xs text-muted-foreground">{s("chartNote")}</p>
        </CardHeader>
        <CardContent>
          <MetricAreaChart
            data={chartData}
            series={[
              { key: "clicks", name: t("kpiClicks"), color: "var(--primary)" },
            ]}
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{s("queriesTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {queries.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">{s("empty")}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                  <tr>
                    <th className="px-6 py-2.5 font-medium">{s("colQuery")}</th>
                    <th className="px-6 py-2.5 text-right font-medium">Clicks</th>
                    <th className="px-6 py-2.5 text-right font-medium">
                      {s("colPos")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {queries.map((q) => (
                    <tr
                      key={q.query}
                      className="transition-colors hover:bg-muted/40"
                    >
                      <td className="max-w-0 px-6 py-3">
                        <span className="block truncate font-medium">
                          {q.query}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums">
                        {nf(q.clicks)}
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums">
                        {q.position}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
