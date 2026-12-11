import { createServiceClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/config";
import { PageHeader } from "@/components/page-header";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  Globe,
  Search,
  FileText,
  Users,
  ArrowUpRight,
} from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

async function count(svc: SupabaseClient, table: string) {
  const { count } = await svc
    .from(table)
    .select("*", { count: "exact", head: true });
  return count ?? 0;
}

function planStyle(plan: string) {
  switch (plan) {
    case "pro":
      return "border-primary/30 bg-primary/10 text-primary";
    case "agency":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
}

function PlanBadge({ plan }: { plan: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        planStyle(plan),
      )}
    >
      {plan}
    </span>
  );
}

export default async function AdminOverviewPage() {
  if (!isSupabaseConfigured()) {
    return (
      <PageHeader
        title="Admin overview"
        description="Supabase is not configured."
      />
    );
  }

  const svc = createServiceClient();

  const [orgs, projects, keywords, articles, members] = await Promise.all([
    count(svc, "organizations"),
    count(svc, "projects"),
    count(svc, "keywords"),
    count(svc, "articles"),
    count(svc, "org_members"),
  ]);

  const { data: recentOrgs } = await svc
    .from("organizations")
    .select("id, name, plan, created_at")
    .order("created_at", { ascending: false })
    .limit(7);

  const { data: allPlans } = await svc.from("organizations").select("plan");
  const planCounts = { free: 0, pro: 0, agency: 0 } as Record<string, number>;
  (allPlans ?? []).forEach((r) => {
    const p = (r as { plan: string }).plan;
    if (p in planCounts) planCounts[p] += 1;
  });
  const planTotal = Math.max(1, orgs);

  const kpis = [
    {
      label: "Organizations",
      value: orgs,
      icon: Building2,
      chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    },
    {
      label: "Members",
      value: members,
      icon: Users,
      chip: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    },
    {
      label: "Websites",
      value: projects,
      icon: Globe,
      chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Keywords",
      value: keywords,
      icon: Search,
      chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      label: "AI articles",
      value: articles,
      icon: FileText,
      chip: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  const plans = [
    { key: "free", label: "Free", bar: "bg-muted-foreground/40" },
    { key: "pro", label: "Pro", bar: "bg-primary" },
    { key: "agency", label: "Agency", bar: "bg-emerald-500" },
  ];

  return (
    <>
      <PageHeader
        title="Admin overview"
        description="System-wide metrics across all customers."
      />

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="group rounded-xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {k.label}
              </span>
              <span
                className={cn(
                  "inline-flex size-9 items-center justify-center rounded-lg",
                  k.chip,
                )}
              >
                <k.icon className="size-5" />
              </span>
            </div>
            <div className="mt-3 text-3xl font-bold tracking-tight tabular-nums">
              {k.value.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Lower grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Recent organizations */}
        <div className="rounded-xl border bg-card shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-base font-semibold">Recent organizations</h2>
            <span className="text-xs text-muted-foreground">
              {orgs.toLocaleString()} total
            </span>
          </div>

          {recentOrgs && recentOrgs.length > 0 ? (
            <ul className="divide-y">
              {recentOrgs.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-muted/40"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {(o.name ?? "?").charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{o.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(o.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <PlanBadge plan={o.plan} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 px-5 py-14 text-center">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Building2 className="size-6" />
              </span>
              <p className="text-sm font-medium">No organizations yet</p>
              <p className="max-w-xs text-xs text-muted-foreground">
                Customer organizations appear here automatically as people sign
                up.
              </p>
            </div>
          )}
        </div>

        {/* Plan breakdown */}
        <div className="rounded-xl border bg-card shadow-sm">
          <div className="border-b px-5 py-4">
            <h2 className="text-base font-semibold">Plans</h2>
          </div>
          <div className="space-y-4 p-5">
            {plans.map((p) => {
              const n = planCounts[p.key] ?? 0;
              const pct = Math.round((n / planTotal) * 100);
              return (
                <div key={p.key}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium">{p.label}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {n.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn("h-full rounded-full", p.bar)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <Link
              href="/admin/organizations"
              className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Manage plans <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
