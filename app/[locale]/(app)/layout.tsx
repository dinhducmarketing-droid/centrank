import { AppSidebar } from "@/components/app-sidebar";
import { checkIsAdmin } from "@/lib/auth/admin";
import { listProjects } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAdmin, projects, activeProjectId] = await Promise.all([
    checkIsAdmin(),
    listProjects(),
    getActiveProjectId(),
  ]);

  return (
    <div className="flex flex-1">
      <AppSidebar
        isAdmin={isAdmin}
        projects={projects}
        activeProjectId={activeProjectId}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl p-6">{children}</div>
      </main>
    </div>
  );
}
