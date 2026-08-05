"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Globe,
  Search,
  Sparkles,
  Plug,
  LogOut,
} from "lucide-react";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/config";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/dashboard", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/projects", label: "Website", icon: Globe },
  { href: "/rank", label: "Thứ hạng từ khóa", icon: Search },
  { href: "/content", label: "Viết bài AI", icon: Sparkles },
  { href: "/integrations", label: "Kết nối Google", icon: Plug },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    if (isSupabaseConfigured()) {
      await createClient().auth.signOut();
    }
    toast.success("Đã đăng xuất");
    router.push("/login");
  }

  return (
    <aside className="flex w-60 flex-col border-r bg-muted/30">
      <div className="flex items-center gap-2 border-b px-5 py-4 font-bold">
        <LogoMark className="size-7" />
        Centrank
      </div>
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
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground"
          onClick={signOut}
        >
          <LogOut className="size-4" />
          Đăng xuất
        </Button>
      </div>
    </aside>
  );
}
