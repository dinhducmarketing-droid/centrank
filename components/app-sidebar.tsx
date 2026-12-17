"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Globe,
  BarChart3,
  TrendingUp,
  Activity,
  Plug,
  CreditCard,
  Sparkles,
  LogOut,
  Shield,
  HelpCircle,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/config";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  { href: "/dashboard", key: "overview", icon: LayoutDashboard },
  { href: "/projects", key: "websites", icon: Globe },
  { href: "/seo", key: "seoPerf", icon: BarChart3 },
  { href: "/rank", key: "rankings", icon: TrendingUp },
  { href: "/traffic", key: "traffic", icon: Activity },
  { href: "/integrations", key: "connectGoogle", icon: Plug },
  { href: "/billing", key: "billing", icon: CreditCard },
  { href: "/content", key: "aiContent", icon: Sparkles },
] as const;

export function AppSidebar({
  isAdmin = false,
  userEmail = null,
  orgName = null,
  plan = null,
}: {
  isAdmin?: boolean;
  userEmail?: string | null;
  orgName?: string | null;
  plan?: string | null;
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

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex min-h-0 flex-col">
        {/* Brand */}
        <div className="flex h-16 items-center gap-2 px-5 font-bold tracking-tight">
          <LogoMark className="size-7" />
          Centrank
        </div>

        {/* Org context */}
        {orgName && (
          <div className="px-3">
            <div className="rounded-md border border-sidebar-border bg-card px-3 py-2">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t("org")}
              </p>
              <p className="truncate text-sm font-semibold">{orgName}</p>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t("sectionMenu")}
          </p>
          {nav.map((item) => {
            const active = isActive(item.href);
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
              aria-current={isActive("/admin") ? "page" : undefined}
              className={cn(
                "mt-3 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-150",
                isActive("/admin")
                  ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                  : "font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              <Shield className="size-[18px]" aria-hidden="true" />
              Admin
            </Link>
          )}
        </nav>
      </div>

      {/* Footer */}
      <div className="space-y-3 border-t border-sidebar-border p-3">
        <div className="flex items-center justify-between gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <Link
          href="/guide"
          className="flex items-center gap-2 rounded-md px-1.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-sidebar-foreground"
        >
          <HelpCircle className="size-4" aria-hidden="true" />
          {t("help")}
        </Link>

        {userEmail && (
          <div className="flex items-center gap-2.5 rounded-md px-1.5 pt-1">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold uppercase text-primary-foreground">
              {userEmail.charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{userEmail}</p>
              {plan && (
                <p className="truncate text-[11px] capitalize text-muted-foreground">
                  {t("planLabel")}: {plan}
                </p>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={signOut}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
        >
          <LogOut className="size-[18px]" aria-hidden="true" />
          {t("signOut")}
        </button>
      </div>
    </aside>
  );
}
