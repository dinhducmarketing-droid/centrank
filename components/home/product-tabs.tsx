"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Search,
  BarChart3,
  Megaphone,
  Sparkles,
  Eye,
  Lightbulb,
  MousePointerClick,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "overview", icon: LayoutDashboard, soon: false },
  { key: "seo", icon: Search, soon: false },
  { key: "analytics", icon: BarChart3, soon: false },
  { key: "ads", icon: Megaphone, soon: true },
  { key: "ai", icon: Sparkles, soon: false },
] as const;

export function ProductTabs() {
  const t = useTranslations("Home.tabs");
  const m = useTranslations("Home.mock");
  const [active, setActive] = useState(0);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % TABS.length
        : (active - 1 + TABS.length) % TABS.length;
    setActive(next);
    btnRefs.current[next]?.focus();
  }

  const cur = TABS[active].key;
  const rows = [
    { icon: Eye, label: t("see"), value: t(`${cur}See`) },
    { icon: Lightbulb, label: t("understand"), value: t(`${cur}Understand`) },
    { icon: MousePointerClick, label: t("act"), value: t(`${cur}Act`) },
  ];

  return (
    <div>
      <div className="mx-auto max-w-2xl overflow-x-auto rounded-full border bg-card p-1">
      <div
        role="tablist"
        aria-label={t("title")}
        onKeyDown={onKeyDown}
        className="flex w-max gap-1"
      >
        {TABS.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              id={`tab-${tab.key}`}
              role="tab"
              aria-selected={selected}
              aria-controls="tabpanel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected
                  ? "bg-brand-gradient text-white"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <tab.icon className="size-4" aria-hidden="true" />
              {t(tab.key)}
              {tab.soon && (
                <span className="rounded-full bg-amber-500/15 px-1.5 text-[9px] font-semibold text-amber-600 dark:text-amber-400">
                  {t("comingSoon")}
                </span>
              )}
            </button>
          );
        })}
      </div>
      </div>

      <div
        id="tabpanel"
        role="tabpanel"
        aria-labelledby={`tab-${cur}`}
        className="mx-auto mt-8 grid max-w-4xl items-center gap-8 rounded-2xl border bg-card p-6 sm:p-8 lg:grid-cols-2"
      >
        {/* Per-tab visual */}
        <div key={cur} className="animate-fade-up rounded-xl border bg-muted/30 p-4">
          <TabVisual tabKey={cur} m={m} soonLabel={t("comingSoon")} />
        </div>

        {/* See / Understand / Act */}
        <div className="space-y-5">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <r.icon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold">{r.label}</div>
                <p className="mt-1 text-sm text-muted-foreground">{r.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TabVisual({
  tabKey,
  m,
  soonLabel,
}: {
  tabKey: string;
  m: ReturnType<typeof useTranslations>;
  soonLabel: string;
}) {
  if (tabKey === "overview") {
    const tiles = [
      { label: m("clicks"), value: "12,480", up: true },
      { label: m("users"), value: "8,913", up: true },
      { label: m("cost"), value: "$4,210", up: false },
      { label: m("conversions"), value: "268", up: true },
    ];
    return (
      <div className="grid grid-cols-2 gap-2.5" aria-hidden="true">
        {tiles.map((k) => (
          <div key={k.label} className="rounded-lg border bg-card p-3">
            <div className="text-[10px] text-muted-foreground">{k.label}</div>
            <div className="text-base font-bold">{k.value}</div>
            <div className={`flex items-center gap-0.5 text-[10px] ${k.up ? "text-emerald-500" : "text-red-500"}`}>
              {k.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
              {k.up ? "+" : "−"}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tabKey === "seo") {
    const rows = [
      { t: "seo services", p: 3, up: true },
      { t: "keyword tracking", p: 5, up: true },
      { t: "website design", p: 9, up: false },
      { t: "content writing", p: 11, up: true },
    ];
    return (
      <div className="space-y-2" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.t} className="flex items-center justify-between rounded-md border bg-card px-3 py-2 text-xs">
            <span className="truncate text-muted-foreground">{r.t}</span>
            <span className="flex items-center gap-2">
              <span className="rounded bg-muted px-1 font-medium">#{r.p}</span>
              <span className={r.up ? "text-emerald-500" : "text-red-500"}>
                {r.up ? "▲" : "▼"}
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (tabKey === "analytics") {
    const bars = [
      { label: m("organic"), w: "78%" },
      { label: "Direct", w: "52%" },
      { label: "Referral", w: "34%" },
      { label: m("paid"), w: "21%" },
    ];
    return (
      <div className="space-y-3" aria-hidden="true">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
              <span>{b.label}</span>
              <span>{b.w}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-brand-gradient" style={{ width: b.w }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tabKey === "ads") {
    return (
      <div className="relative" aria-hidden="true">
        <div className="space-y-2 opacity-40">
          {["Brand — Search", "Retargeting", "Prospecting"].map((c) => (
            <div key={c} className="flex items-center justify-between rounded-md border bg-card px-3 py-2 text-xs">
              <span className="text-muted-foreground">{c}</span>
              <span className="h-2 w-14 rounded-full bg-muted" />
            </div>
          ))}
        </div>
        <span className="absolute inset-0 grid place-items-center">
          <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            {soonLabel}
          </span>
        </span>
      </div>
    );
  }

  // ai
  return (
    <div className="space-y-2 font-mono" aria-hidden="true">
      <div className="h-2.5 w-2/3 rounded bg-brand-gradient" />
      <div className="h-2 w-full rounded bg-muted" />
      <div className="h-2 w-11/12 rounded bg-muted" />
      <div className="mt-2 h-2.5 w-1/2 rounded bg-primary/40" />
      <div className="h-2 w-full rounded bg-muted" />
      <div className="h-2 w-5/6 rounded bg-muted" />
      <div className="h-2 w-3/4 rounded bg-muted" />
    </div>
  );
}
