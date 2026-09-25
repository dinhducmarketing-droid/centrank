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
                <CardTitle className="flex items-center gap-2 text-base">
                  <Globe className="size-4 text-primary" />
                  {p.name}
                </CardTitle>
                <div className="text-sm text-muted-foreground">
                  {p.domain || "—"}
                </div>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                {p.connected ? (
                  <Badge className="bg-emerald-600">{t("connected")}</Badge>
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
