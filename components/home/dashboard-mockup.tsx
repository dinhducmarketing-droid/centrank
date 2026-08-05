import { useTranslations } from "next-intl";
import {
  MousePointerClick,
  Users,
  DollarSign,
  Target,
  TrendingUp,
  ChevronDown,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

/** Ảnh dashboard minh họa lớn cho hero. Nhãn rõ "Demo data". */
export function DashboardMockup() {
  const t = useTranslations("Home.mock");

  const kpis = [
    { icon: MousePointerClick, label: t("clicks"), value: "12,480", delta: "+8.2%", up: true },
    { icon: Users, label: t("users"), value: "8,913", delta: "+3.1%", up: true },
    { icon: DollarSign, label: t("cost"), value: "$4,210", delta: "-1.4%", up: false },
    { icon: Target, label: t("conversions"), value: "268", delta: "+5.6%", up: true },
    { icon: TrendingUp, label: t("top10"), value: "37", delta: "+5", up: true },
  ];

  const movers = [
    { term: "seo services", pos: 3, c: "+2", up: true },
    { term: "keyword tracking", pos: 5, c: "+4", up: true },
    { term: "website design", pos: 9, c: "-1", up: false },
    { term: "content writing", pos: 11, c: "+6", up: true },
  ];

  const priorities = [t("priority1"), t("priority2"), t("priority3")];

  return (
    <div
      className="relative rounded-2xl border bg-card shadow-2xl shadow-primary/10 ring-1 ring-black/5"
      role="img"
      aria-label="Centrank dashboard preview"
    >
      {/* Demo data label */}
      <span className="absolute right-3 top-3 z-10 rounded-full border bg-background/80 px-2 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur">
        {t("demoData")}
      </span>

      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <div className="ml-3 hidden flex-1 items-center gap-2 sm:flex">
          <span className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium">
            {t("website")} <ChevronDown className="size-3 text-muted-foreground" />
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            <Calendar className="size-3" /> {t("period")}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* KPI tiles */}
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-lg border p-2.5">
              <k.icon className="size-3.5 text-muted-foreground" />
              <div className="mt-1 text-sm font-bold sm:text-base">{k.value}</div>
              <div className="truncate text-[10px] text-muted-foreground">
                {k.label}
              </div>
              <div
                className={`mt-0.5 flex items-center gap-0.5 text-[10px] font-medium ${k.up ? "text-emerald-500" : "text-red-500"}`}
              >
                {k.up ? (
                  <ArrowUpRight className="size-3" />
                ) : (
                  <ArrowDownRight className="size-3" />
                )}
                {k.delta}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          {/* Chart */}
          <div className="rounded-lg border p-3 lg:col-span-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium">{t("chartTitle")}</span>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[var(--brand-1)]" />
                  {t("organic")}
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[var(--chart-3)]" />
                  {t("paid")}
                </span>
              </div>
            </div>
            <svg viewBox="0 0 320 96" className="h-28 w-full" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="dm-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand-1)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--brand-1)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 74 L45 58 L90 63 L135 40 L180 32 L225 20 L270 26 L320 12 L320 96 L0 96 Z" fill="url(#dm-area)" />
              <path d="M0 74 L45 58 L90 63 L135 40 L180 32 L225 20 L270 26 L320 12" stroke="var(--brand-1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0 86 L45 82 L90 84 L135 76 L180 78 L225 70 L270 74 L320 66" stroke="var(--chart-3)" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
            </svg>
          </div>

          {/* Movers */}
          <div className="rounded-lg border p-3 lg:col-span-2">
            <div className="mb-2 text-xs font-medium">{t("movers")}</div>
            <div className="space-y-1.5">
              {movers.map((m) => (
                <div key={m.term} className="flex items-center justify-between text-[11px]">
                  <span className="truncate text-muted-foreground">{m.term}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="rounded bg-muted px-1 py-0.5 font-medium">#{m.pos}</span>
                    <span className={`flex w-7 items-center gap-0.5 font-medium ${m.up ? "text-emerald-500" : "text-red-500"}`}>
                      {m.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                      {m.c}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Priorities */}
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-xs font-medium">{t("priorityTitle")}</div>
            <ul className="space-y-1.5">
              {priorities.map((p) => (
                <li key={p} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-brand-gradient" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Connections */}
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-xs font-medium">{t("connections")}</div>
            <div className="space-y-1.5 text-[11px]">
              {["Search Console", "Analytics 4"].map((c) => (
                <div key={c} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{c}</span>
                  <span className="flex items-center gap-1 font-medium text-emerald-500">
                    <CheckCircle2 className="size-3" /> {t("connected")}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Google Ads</span>
                <span className="flex items-center gap-1 font-medium text-amber-500">
                  <Clock className="size-3" /> {t("comingSoon")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
