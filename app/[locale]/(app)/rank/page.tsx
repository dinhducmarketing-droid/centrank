import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { RankChart } from "@/components/rank-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListChecks } from "lucide-react";
import { getRankData } from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const demoRows: {
  term: string;
  pos: number;
  clicks: number;
  impressions: number | null;
}[] = [
  { term: "nội thất phòng khách hiện đại", pos: 3, clicks: 210, impressions: 3200 },
  { term: "thiết kế tủ bếp chung cư", pos: 7, clicks: 98, impressions: 1800 },
  { term: "sofa phòng khách nhỏ", pos: 5, clicks: 143, impressions: 2100 },
  { term: "bàn ăn gỗ sồi tự nhiên", pos: 11, clicks: 64, impressions: 1500 },
  { term: "kệ tivi gỗ công nghiệp", pos: 2, clicks: 320, impressions: 4200 },
];

const demoTrend = [
  { date: "Jul 01", position: 9 },
  { date: "Jul 08", position: 7 },
  { date: "Jul 15", position: 6 },
  { date: "Jul 22", position: 4 },
  { date: "Jul 28", position: 3 },
];

const demoKpi = { total: 248, top3: 19, top10: 64, top20: 148, avg: "8.4" };
const demoDist = { d1: 19, d2: 45, d3: 84 };

const nf = (n: number) => n.toLocaleString("en-US");

export default async function RankPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Rank");

  const data = await getRankData();
  const isReal = data !== null;

  const rows = data
    ? data.rows.map((r) => ({
        term: r.term,
        pos: Math.round(r.position),
        clicks: r.clicks,
        impressions: r.impressions as number | null,
      }))
    : demoRows;
  const trend = data ? data.trend : demoTrend;

  const kpi = isReal
    ? {
        total: rows.length,
        top3: rows.filter((r) => r.pos <= 3).length,
        top10: rows.filter((r) => r.pos <= 10).length,
        top20: rows.filter((r) => r.pos <= 20).length,
        avg:
          rows.length > 0
            ? (rows.reduce((a, r) => a + r.pos, 0) / rows.length).toFixed(1)
            : "—",
      }
    : demoKpi;

  const dist = isReal
    ? {
        d1: kpi.top3,
        d2: kpi.top10 - kpi.top3,
        d3: kpi.top20 - kpi.top10,
      }
    : demoDist;
  const distMax = Math.max(dist.d1, dist.d2, dist.d3, 1);

  const kpis = [
    { label: t("kpiTotal"), value: nf(kpi.total), tone: "" },
    { label: t("kpiTop3"), value: nf(kpi.top3), tone: "text-success-fg" },
    { label: t("kpiTop10"), value: nf(kpi.top10), tone: "text-primary" },
    { label: t("kpiTop20"), value: nf(kpi.top20), tone: "" },
    { label: t("kpiAvgPos"), value: String(kpi.avg), tone: "" },
  ];

  const distRows = [
    { label: "Top 1–3", value: dist.d1, color: "bg-success" },
    { label: "Top 4–10", value: dist.d2, color: "bg-primary" },
    { label: "Top 11–20", value: dist.d3, color: "bg-cyan-500" },
  ];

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

      {/* 5 KPIs */}
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col gap-1.5 rounded-xl border border-border bg-card p-4"
          >
            <span className="text-xs font-medium text-muted-foreground">
              {k.label}
            </span>
            <span
              className={`font-mono text-2xl font-bold tabular-nums tracking-tight ${k.tone}`}
            >
              {k.value}
            </span>
          </article>
        ))}
      </div>

      {/* Chart + distribution */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("chartTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <RankChart data={trend} name={t("position")} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("distTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {distRows.map((d) => (
              <div key={d.label}>
                <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">{d.label}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {nf(d.value)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${d.color}`}
                    style={{ width: `${Math.round((d.value / distMax) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Keyword table */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t("listTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {rows.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">—</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                  <tr>
                    <th className="px-6 py-2.5 font-medium">{t("colKeyword")}</th>
                    <th className="px-6 py-2.5 text-center font-medium">
                      {t("colPosition")}
                    </th>
                    <th className="px-6 py-2.5 text-right font-medium">
                      {t("colClicks")}
                    </th>
                    <th className="px-6 py-2.5 text-right font-medium">
                      {t("colImpressions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((k) => (
                    <tr key={k.term} className="transition-colors hover:bg-muted/40">
                      <td className="max-w-0 px-6 py-3">
                        <span className="block truncate font-medium">{k.term}</span>
                      </td>
                      <td className="px-6 py-3 text-center">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                            k.pos <= 3
                              ? "bg-success-bg text-success-fg"
                              : k.pos <= 10
                                ? "bg-accent text-accent-foreground"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          #{k.pos}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums">
                        {nf(k.clicks)}
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums text-muted-foreground">
                        {k.impressions === null ? "—" : nf(k.impressions)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Watchlist (under development) */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-dashed border-border bg-card p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-primary">
            <ListChecks className="size-[18px]" aria-hidden="true" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{t("watchlistTitle")}</h3>
              <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-semibold text-warning-fg">
                {t("underDev")}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {t("watchlistNote")}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-md bg-muted px-4 py-2 text-sm font-medium text-muted-foreground opacity-70"
        >
          + {t("addKeyword")}
        </button>
      </div>
    </>
  );
}
