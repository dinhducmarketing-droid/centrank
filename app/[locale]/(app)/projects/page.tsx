import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Trash2 } from "lucide-react";
import { listProjects } from "@/lib/db/projects";
import { deleteProject } from "./actions";
import { AddProjectDialog } from "./add-project-dialog";

export const dynamic = "force-dynamic";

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
        action={<AddProjectDialog />}
      />

      {projects.length === 0 ? (
        <div className="flex h-48 items-center justify-center rounded-lg border border-dashed text-center text-sm text-muted-foreground">
          {t("subtitle")}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-base">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                    <Globe className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 truncate">{p.name}</span>
                </CardTitle>
                <div className="truncate font-mono text-xs text-muted-foreground">
                  {p.domain || "—"}
                </div>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                {p.connected ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
                    <span className="size-1.5 rounded-full bg-success" />
                    {t("connected")}
                  </span>
                ) : (
                  <Link href="/integrations">
                    <Badge variant="outline">{t("notConnected")}</Badge>
                  </Link>
                )}
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("remove")}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
