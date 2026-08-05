import { createServiceClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/config";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Globe, Search, FileText, Users } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

async function count(svc: SupabaseClient, table: string) {
  const { count } = await svc
    .from(table)
    .select("*", { count: "exact", head: true });
  return count ?? 0;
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
    .limit(8);

  const kpis = [
    { label: "Organizations", value: orgs, icon: Building2 },
    { label: "Members", value: members, icon: Users },
    { label: "Websites", value: projects, icon: Globe },
    { label: "Keywords", value: keywords, icon: Search },
    { label: "AI articles", value: articles, icon: FileText },
  ];

  return (
    <>
      <PageHeader
        title="Admin overview"
        description="System-wide metrics across all customers."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {k.label}
              </CardTitle>
              <k.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {k.value.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent organizations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recentOrgs && recentOrgs.length > 0 ? (
            recentOrgs.map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between gap-2 border-b py-2 text-sm last:border-0"
              >
                <span className="truncate font-medium">{o.name}</span>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="uppercase">
                    {o.plan}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(o.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No organizations yet.</p>
          )}
        </CardContent>
      </Card>
    </>
  );
}
