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
    <aside className="flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5 font-bold tracking-tight">
        <LogoMark className="size-7" />
        Centrank
      </div>
      <ProjectSwitcher projects={projects} activeId={activeProjectId} />
      <nav className="flex-1 space-y-0.5 p-3">
        <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {t("sectionMenu")}
        </p>
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-150",
                active
                  ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                  : "font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              <item.icon className="size-[18px]" aria-hidden="true" />
              {t(item.key)}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            href="/admin"
            aria-current={pathname.startsWith("/admin") ? "page" : undefined}
            className={cn(
              "mt-3 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-150",
              pathname.startsWith("/admin")
                ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                : "font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
            )}
          >
            <Shield className="size-[18px]" aria-hidden="true" />
            Admin
          </Link>
        )}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-sidebar-foreground"
          onClick={signOut}
        >
          <LogOut className="size-[18px]" />
          {t("signOut")}
        </Button>
      </div>
    </aside>
  );
}
