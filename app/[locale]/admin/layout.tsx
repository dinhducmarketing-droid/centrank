import { requireAdmin } from "@/lib/auth/admin";
import { AdminSidebar } from "@/components/admin-sidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Chặn: chỉ admin mới vào được (nếu không → chuyển về /dashboard)
  await requireAdmin();

  return (
    <div className="flex flex-1">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl p-6">{children}</div>
      </main>
    </div>
  );
}
