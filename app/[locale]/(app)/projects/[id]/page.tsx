import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { MetricAreaChart } from "@/components/metric-area-chart";
import {
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  Plug,
} from "lucide-react";
import { listProjects } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";
import {
  getDashboardGsc,
  getDashboardGa4,
} from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const demo = {
  clicks: 48920,
  impressions: 612400,
  ctr: 7.98,
  avgPos: 6.4,
  users: 39140,
  sessions: 51820,
  top10: 64,
};
const demoDaily = [
  { date: "W1", clicks: 2100 },
  { date: "W2", clicks: 2600 },
  { date: "W3", clicks: 3050 },
  { date: "W4", clicks: 3480 },
  { date: "W5", clicks: 3920 },
  { date: "W6", clicks: 4510 },
];
const demoTrafficDaily = [
  { date: "W1", sessions: 6200 },
  { date: "W2", sessions: 6900 },
  { date: "W3", sessions: 7450 },
  { date: "W4", sessions: 8100 },
  { date: "W5", sessions: 8900 },
  { date: "W6", sessions: 9600 },
];
const demoQueries = [
  { query: "nội thất phòng khách hiện đại", clicks: 2840, position: 2.8 },
  { query: "bàn ăn gỗ sồi 6 ghế", clicks: 1910, position: 4.2 },
  { query: "sofa phòng khách nhỏ", clicks: 1420, position: 5.1 },
];

const nf = (n: number) => n.toLocaleString("en-US");
const compact = (n: number) =>
  n >= 1000
    ? new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(n)
    : String(n);

export default async function WebsiteDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("WebsiteDetail");

  const [projects, activeId] = await Promise.all([
    listProjects(),
    getActiveProjectId(),
  ]);
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const isActive = activeId === id;
  const gsc = isActive ? await getDashboardGsc() : null;
  const ga4 = isActive ? await getDashboardGa4() : null;
  const isReal = gsc !== null;

  const ctr =
    gsc && gsc.impressions > 0
      ? (gsc.clicks / gsc.impressions) * 100
      : demo.ctr;

  const kpis = [
    { label: t("kpiClicks"), value: gsc ? nf(gsc.clicks) : nf(demo.clicks) },
    {
      label: t("kpiImpressions"),
      value: gsc ? compact(gsc.impressions) : compact(demo.impressions),
    },
    {
      label: t("kpiCtr"),
      value: `${(gsc ? ctr : demo.ctr).toFixed(2)}%`,
    },
    {
      label: t("kpiAvgPos"),
      value: (gsc ? gsc.avgPosition : demo.avgPos).toFixed(1),
    },
    { label: t("kpiUsers"), value: ga4 ? nf(ga4.users) : nf(demo.users) },
    {
      label: t("kpiSessions"),
      value: ga4 ? nf(ga4.sessions) : nf(demo.sessions),
    },
    { label: t("kpiTop10"), value: gsc ? nf(gsc.top10) : nf(demo.top10) },
  ];

  const seoDaily =
    gsc && gsc.daily.length > 0
      ? gsc.daily.map((d) => ({ date: d.date, clicks: d.clicks }))
      : demoDaily;
  const queries =
    gsc && gsc.topQueries.length > 0 ? gsc.topQueries : demoQueries;

  const initial = (project.name || project.domain || "?")
    .charAt(0)
    .toUpperCase();

  const tabs = [
    { label: t("tabOverview"), href: null },
    { label: t("tabSeo"), href: "/seo" as const },
    { label: t("tabTraffic"), href: "/traffic" as const },
    { label: t("tabKeywords"), href: "/rank" as const },
    { label: t("tabConnections"), href: "/integrations" as const },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/projects" className="hover:text-foreground">
          {t("backToWebsites")}
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="font-mono text-foreground">{project.domain}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent font-heading text-lg font-bold text-primary">
            {initial}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-mono text-xl font-bold tracking-tight">
                {project.domain || project.name}
              </h1>
              <StatusChip ok={project.connected} label="GSC" t={t} />
              <StatusChip ok={project.ga4Connected} label="GA4" t={t} />
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {project.name}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isReal
              ? "bg-success-bg text-success-fg"
              : "bg-warning-bg text-warning-fg"
          }`}
        >
          {isReal ? t("realData") : t("demoData")}
        </span>
      </div>

      {/* Sub-nav tabs */}
      <nav className="mt-5 flex items-center gap-6 overflow-x-auto border-b border-border">
        {tabs.map((tab) =>
          tab.href ? (
            <Link
              key={tab.label}
              href={tab.href}
              className="whitespace-nowrap border-b-2 border-transparent pb-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {tab.label}
            </Link>
          ) : (
            <span
              key={tab.label}
              className="whitespace-nowrap border-b-2 border-primary pb-3 text-sm font-semibold text-primary"
            >
              {tab.label}
            </span>
          ),
        )}
      </nav>

      {/* Connect / switch hints */}
      {!project.connected ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card p-4">
          <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <AlertTriangle
              className="mt-0.5 size-4 shrink-0 text-warning-fg"
              aria-hidden="true"
            />
            {t("notConnected")}
          </div>
          <Link
            href="/integrations"
            className={buttonVariants({ size: "sm" }) + " gap-1.5"}
          >
            <Plug className="size-4" aria-hidden="true" />
            {t("connectCta")}
          </Link>
        </div>
      ) : (
        !isActive && (
          <p className="mt-6 rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
            {t("switchHint")}
          </p>
        )
      )}

      {/* 7 KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col gap-1 rounded-xl border border-border bg-card p-3.5"
          >
            <span className="text-xs font-medium text-muted-foreground">
              {k.label}
            </span>
            <span className="font-mono text-xl font-bold tabular-nums tracking-tight">
              {k.value}
            </span>
          </article>
        ))}
      </div>

      {/* Dual trend charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("seoTrend")}</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricAreaChart
              data={seoDaily}
              series={[
                {
                  key: "clicks",
                  name: t("kpiClicks"),
                  color: "var(--primary)",
                },
              ]}
              height={220}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t("trafficTrend")}</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricAreaChart
              data={demoTrafficDaily}
              series={[
                {
                  key: "sessions",
                  name: t("kpiSessions"),
                  color: "var(--color-cyan-500, #06b6d4)",
                },
              ]}
              height={220}
            />
          </CardContent>
        </Card>
      </div>

      {/* Top queries */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t("topQueries")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-6 py-2.5 font-medium">{t("colQuery")}</th>
                  <th className="px-6 py-2.5 text-right font-medium">
                    {t("colClicks")}
                  </th>
                  <th className="px-6 py-2.5 text-right font-medium">
                    {t("colPos")}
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
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-success-fg">
                      {q.position.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function StatusChip({
  ok,
  label,
  t,
}: {
  ok: boolean;
  label: string;
  t: (k: string) => string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
        ok ? "bg-success-bg text-success-fg" : "bg-muted text-muted-foreground"
      }`}
    >
      {ok && <CheckCircle2 className="size-3" aria-hidden="true" />}
      {label}: {ok ? t("realData") : t("notTracked")}
    </span>
  );
}
