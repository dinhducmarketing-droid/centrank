import { requireAdmin } from "@/lib/auth/admin";
import { AdminSidebar } from "@/components/admin-sidebar";
import { ExternalLink } from "lucide-react";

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
      <div className="flex min-w-0 flex-1 flex-col bg-muted/20">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">Admin Console</span>
            <span className="text-muted-foreground">· Centrank</span>
          </div>
          <a
            href="https://centrank.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            View site <ExternalLink className="size-3.5" />
          </a>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
