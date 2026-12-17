import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { MetricAreaChart } from "@/components/metric-area-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Users, Activity, FileText, MousePointerClick, Info } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getDashboardGa4 } from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const nf = (n: number) => n.toLocaleString("en-US");

const demoTrend = [
  { date: "17/11", sessions: 1480, users: 1160 },
  { date: "24/11", sessions: 1720, users: 1340 },
  { date: "01/12", sessions: 1960, users: 1520 },
  { date: "08/12", sessions: 2280, users: 1780 },
  { date: "16/12", sessions: 2640, users: 2010 },
];

const channels = [
  { label: "Organic Search", value: "39,773 (62%)", pct: 62, color: "bg-success" },
  { label: "Direct", value: "12,188 (19%)", pct: 19, color: "bg-primary" },
  { label: "Paid Search", value: "7,056 (11%)", pct: 11, color: "bg-cyan-500" },
  { label: "Social & Referral", value: "5,133 (8%)", pct: 8, color: "bg-warning" },
];

const demoPages = [
  { path: "/bo-ban-an-go-soi", users: 9410, sessions: 12340, eng: "68.5%", dur: "03m 18s" },
  { path: "/sofa-phong-khach-hien-dai", users: 7820, sessions: 10190, eng: "64.2%", dur: "02m 54s" },
  { path: "/tu-bep-acrylic-chong-am", users: 5190, sessions: 6840, eng: "59.1%", dur: "02m 31s" },
  { path: "/blog/kinh-nghiem-chon-noi-that", users: 4105, sessions: 4920, eng: "54.8%", dur: "02m 05s" },
];

export default async function TrafficPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const s = await getTranslations("Traffic");
  const t = await getTranslations("Dashboard");

  const ga4 = await getDashboardGa4();
  const isReal = ga4 !== null;

  const kpis = [
    {
      label: s("kpiUsers"),
      value: isReal ? nf(ga4!.users) : "48,920",
      delta: isReal ? undefined : "+14.2%",
      icon: Users,
    },
    {
      label: s("kpiSessions"),
      value: isReal ? nf(ga4!.sessions) : "64,150",
      delta: isReal ? undefined : "+11.8%",
      icon: Activity,
    },
    {
      label: s("kpiPageviews"),
      value: isReal ? "—" : "142,880",
      delta: isReal ? undefined : "+9.4%",
      icon: FileText,
    },
    {
      label: s("kpiEngagement"),
      value: isReal ? "—" : "62.4%",
      delta: isReal ? undefined : "-1.2%",
      icon: MousePointerClick,
    },
  ];

  const deltaUp = (d: string) => !d.trim().startsWith("-");
  const illus = (
    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
      {t("demoNote")}
    </span>
  );

  return (
    <>
      <PageHeader
        title={s("title")}
        description={s("subtitle")}
        action={
          isReal ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
              <span className="size-1.5 rounded-full bg-success" />
              GA4
            </span>
          ) : (
            <Link href="/integrations" className={buttonVariants({ size: "sm" })}>
              {s("connectCta")}
            </Link>
          )
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <article
            key={k.label}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {k.label}
              </span>
              {k.delta && (
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                    deltaUp(k.delta)
                      ? "bg-success-bg text-success-fg"
                      : "bg-danger-bg text-danger-fg"
                  }`}
                >
                  {k.delta}
                </span>
              )}
            </div>
            <div className="flex items-end justify-between gap-2">
              <span className="font-mono text-2xl font-bold tabular-nums tracking-tight">
                {k.value}
              </span>
              <k.icon className="size-4 text-primary" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle>{s("kpiSessions")} &amp; {s("kpiUsers")}</CardTitle>
            {illus}
          </CardHeader>
          <CardContent>
            <MetricAreaChart
              data={demoTrend}
              series={[
                { key: "sessions", name: s("kpiSessions"), color: "var(--primary)" },
                { key: "users", name: s("kpiUsers"), color: "#06b6d4" },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle>{s("channelsTitle")}</CardTitle>
            {illus}
          </CardHeader>
          <CardContent className="space-y-4">
            {channels.map((c) => (
              <div key={c.label}>
                <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">{c.label}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {c.value}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${c.color}`}
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-xs text-muted-foreground">{s("adsSoon")}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>{s("pagesTitle")}</CardTitle>
          {illus}
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-6 py-2.5 font-medium">{s("colPath")}</th>
                  <th className="px-6 py-2.5 text-right font-medium">{s("kpiUsers")}</th>
                  <th className="px-6 py-2.5 text-right font-medium">{s("kpiSessions")}</th>
                  <th className="px-6 py-2.5 text-right font-medium">{s("kpiEngagement")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {demoPages.map((p) => (
                  <tr key={p.path} className="transition-colors hover:bg-muted/40">
                    <td className="max-w-0 px-6 py-3">
                      <span className="block truncate font-mono text-xs">{p.path}</span>
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums">
                      {nf(p.users)}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums">
                      {nf(p.sessions)}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums">
                      {p.eng}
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
