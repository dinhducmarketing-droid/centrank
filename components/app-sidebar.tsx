"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Globe,
  Search,
  Sparkles,
  Plug,
  LogOut,
  Shield,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { ProjectSwitcher } from "@/components/project-switcher";

type ProjectOption = { id: string; name: string; domain: string };

const nav = [
  { href: "/dashboard", key: "overview", icon: LayoutDashboard },
  { href: "/projects", key: "websites", icon: Globe },
  { href: "/rank", key: "rankings", icon: Search },
  { href: "/content", key: "aiContent", icon: Sparkles },
  { href: "/integrations", key: "connectGoogle", icon: Plug },
] as const;

export function AppSidebar({
  isAdmin = false,
  projects = [],
  activeProjectId = null,
}: {
  isAdmin?: boolean;
  projects?: ProjectOption[];
  activeProjectId?: string | null;
}) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    if (isSupabaseConfigured()) {
      await createClient().auth.signOut();
    }
    toast.success(t("signedOut"));
    router.push("/login");
  }

  return (
    <aside className="flex w-60 flex-col border-r bg-muted/30">
      <div className="flex items-center gap-2 border-b px-5 py-4 font-bold">
        <LogoMark className="size-7" />
        Centrank
      </div>
      <ProjectSwitcher projects={projects} activeId={activeProjectId} />
      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="size-4" />
              {t(item.key)}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            href="/admin"
            className={cn(
              "mt-2 flex items-center gap-3 rounded-md border border-dashed px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/admin")
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Shield className="size-4" />
            Admin
          </Link>
        )}
      </nav>
      <div className="border-t p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground"
          onClick={signOut}
        >
          <LogOut className="size-4" />
          {t("signOut")}
        </Button>
      </div>
    </aside>
  );
}
