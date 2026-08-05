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
      {/* Tablist */}
      <div
        role="tablist"
        aria-label={t("title")}
        onKeyDown={onKeyDown}
        className="mx-auto flex max-w-2xl gap-1 overflow-x-auto rounded-full border bg-card p-1"
      >
        {TABS.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected
                  ? "bg-brand-gradient text-white"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <tab.icon className="size-4" />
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

      {/* Panel */}
      <div
        role="tabpanel"
        className="mx-auto mt-8 max-w-4xl rounded-2xl border bg-card p-6 sm:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-3">
          {rows.map((r) => (
            <div key={r.label}>
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span className="grid size-8 place-items-center rounded-lg bg-accent text-primary">
                  <r.icon className="size-4" />
                </span>
                {r.label}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{r.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
