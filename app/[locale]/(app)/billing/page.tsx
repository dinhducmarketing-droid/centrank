import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Globe, Users, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getCurrentOrgId, listProjects } from "@/lib/db/projects";

export const dynamic = "force-dynamic";

async function getBilling() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const orgId = await getCurrentOrgId();
    let orgName: string | null = null;
    let plan: string | null = null;
    let role: string | null = null;
    let members = 0;
    if (orgId) {
      const { data: org } = await supabase
        .from("organizations")
        .select("name, plan")
        .eq("id", orgId)
        .maybeSingle();
      orgName = (org?.name as string | undefined) ?? null;
      plan = (org?.plan as string | undefined) ?? null;
      const { count } = await supabase
        .from("org_members")
        .select("user_id", { count: "exact", head: true })
        .eq("org_id", orgId);
      members = count ?? 0;
      if (user) {
        const { data: me } = await supabase
          .from("org_members")
          .select("role")
          .eq("org_id", orgId)
          .eq("user_id", user.id)
          .maybeSingle();
        role = (me?.role as string | undefined) ?? null;
      }
    }
    return { email: user?.email ?? null, orgName, plan, role, members };
  } catch {
    return { email: null, orgName: null, plan: null, role: null, members: 0 };
  }
}

const SITE_CAP = 100;
const MEMBER_CAP = 15;

export default async function BillingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const b = await getTranslations("Billing");
  const t = await getTranslations("Dashboard");

  const [ctx, projects] = await Promise.all([getBilling(), listProjects()]);
  const sites = projects.length;
  const plan = ctx.plan ?? "Free";
  const members = Math.max(ctx.members, ctx.email ? 1 : 0);

  return (
    <>
      <PageHeader title={b("title")} description={b("subtitle")} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Plan + usage */}
        <Card className="lg:col-span-2">
          <CardContent className="flex flex-col gap-6 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold capitalize">
                    {b("currentPlan")}: {plan}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-semibold text-success-fg">
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    {b("active")}
                  </span>
                </div>
                {ctx.orgName && (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {ctx.orgName}
                  </p>
                )}
              </div>
              <Button variant="outline" disabled>
                {b("manageBilling")}
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Globe className="size-4 text-muted-foreground" aria-hidden="true" />
                    {t("kpiWebsites")}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {sites} / {SITE_CAP}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${Math.min((sites / SITE_CAP) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="size-4 text-muted-foreground" aria-hidden="true" />
                    {b("usageMembers")}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {members} / {MEMBER_CAP}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-cyan-500"
                    style={{ width: `${Math.min((members / MEMBER_CAP) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
              {b("planNote")}
            </p>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>{b("prefsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">{b("themeLabel")}</span>
              <ThemeToggle />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Ngôn ngữ</span>
              <LanguageSwitcher />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Members */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{b("membersTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-6 py-2.5 font-medium">{b("colEmail")}</th>
                  <th className="px-6 py-2.5 font-medium">{b("colRole")}</th>
                  <th className="px-6 py-2.5 text-right font-medium">
                    {b("colStatus")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold uppercase text-primary-foreground">
                        {ctx.email ? ctx.email.charAt(0) : "?"}
                      </span>
                      <span className="truncate font-mono text-xs">
                        {ctx.email ?? "—"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-xs font-semibold capitalize text-accent-foreground">
                      {ctx.role ?? "Owner"}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-semibold text-success-fg">
                      {b("active")}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
