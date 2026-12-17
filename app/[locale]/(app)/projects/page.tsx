import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, Trash2, CheckCircle2 } from "lucide-react";
import { listProjects } from "@/lib/db/projects";
import { deleteProject } from "./actions";
import { AddProjectDialog } from "./add-project-dialog";

export const dynamic = "force-dynamic";

const SITE_CAP = 100;

function StatusBadge({ ok, label }: { ok: boolean; label: string }) {
  return ok ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-xs font-semibold text-success-fg">
      <CheckCircle2 className="size-3" aria-hidden="true" />
      {label}
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      {label}
    </span>
  );
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Projects");

  const projects = await listProjects();

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-accent-foreground">
              {t("used", { n: projects.length, max: SITE_CAP })}
            </span>
            <AddProjectDialog />
          </div>
        }
      />

      {projects.length === 0 ? (
        <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border text-center text-sm text-muted-foreground">
          {t("subtitle")}
        </div>
      ) : (
        <Card className="overflow-hidden p-0">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-medium">{t("colWebsite")}</th>
                    <th className="px-6 py-3 font-medium">{t("colGsc")}</th>
                    <th className="px-6 py-3 font-medium">{t("colGa4")}</th>
                    <th className="px-6 py-3 text-right font-medium">
                      {t("colActions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {projects.map((p) => (
                    <tr key={p.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                            <Globe className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-medium">{p.name}</p>
                            <p className="truncate font-mono text-xs text-muted-foreground">
                              {p.domain || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <StatusBadge
                          ok={p.connected}
                          label={p.connected ? t("connected") : t("notConnected")}
                        />
                      </td>
                      <td className="px-6 py-3">
                        <StatusBadge
                          ok={p.ga4Connected}
                          label={p.ga4Connected ? t("connected") : t("notConnected")}
                        />
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex items-center justify-end gap-3 text-xs font-semibold">
                          <Link
                            href={`/projects/${p.id}`}
                            className="text-primary hover:underline"
                          >
                            {t("viewOverview")}
                          </Link>
                          {!p.connected && (
                            <Link
                              href="/integrations"
                              className="text-primary hover:underline"
                            >
                              {t("notConnected")}
                            </Link>
                          )}
                          <form action={deleteProject}>
                            <input type="hidden" name="id" value={p.id} />
                            <Button
                              type="submit"
                              variant="ghost"
                              size="icon-sm"
                              aria-label={t("remove")}
                              className="text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
