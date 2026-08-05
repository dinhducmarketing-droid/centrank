import { AppSidebar } from "@/components/app-sidebar";
import { checkIsAdmin } from "@/lib/auth/admin";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAdmin = await checkIsAdmin();

  return (
    <div className="flex flex-1">
      <AppSidebar isAdmin={isAdmin} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl p-6">{children}</div>
      </main>
    </div>
  );
}
