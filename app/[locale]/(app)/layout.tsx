import { AppSidebar } from "@/components/app-sidebar";
import { AppHeader } from "@/components/app-header";
import { checkIsAdmin } from "@/lib/auth/admin";
import { listProjects, getCurrentOrgId } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Lấy email người dùng + tên/gói của tổ chức cho khung app. */
async function getShellContext() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const orgId = await getCurrentOrgId();
    let orgName: string | null = null;
    let plan: string | null = null;
    if (orgId) {
      const { data } = await supabase
        .from("organizations")
        .select("name, plan")
        .eq("id", orgId)
        .maybeSingle();
      orgName = (data?.name as string | undefined) ?? null;
      plan = (data?.plan as string | undefined) ?? null;
    }
    return { userEmail: user?.email ?? null, orgName, plan };
  } catch {
    return { userEmail: null, orgName: null, plan: null };
  }
}

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAdmin, projects, activeProjectId, ctx] = await Promise.all([
    checkIsAdmin(),
    listProjects(),
    getActiveProjectId(),
    getShellContext(),
  ]);

  return (
    <div className="flex flex-1">
      <AppSidebar
        isAdmin={isAdmin}
        userEmail={ctx.userEmail}
        orgName={ctx.orgName}
        plan={ctx.plan}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          orgName={ctx.orgName}
          projects={projects}
          activeProjectId={activeProjectId}
        />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1400px] p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
