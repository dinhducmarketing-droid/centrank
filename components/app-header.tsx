"use client";

import { useTranslations } from "next-intl";
import { RefreshCw } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { ProjectSwitcher } from "@/components/project-switcher";

type ProjectOption = { id: string; name: string; domain: string };

const sectionKey: Record<string, string> = {
  "/dashboard": "overview",
  "/projects": "websites",
  "/seo": "seoPerf",
  "/rank": "rankings",
  "/traffic": "traffic",
  "/integrations": "connectGoogle",
  "/billing": "billing",
  "/content": "aiContent",
};

export function AppHeader({
  orgName,
  projects = [],
  activeProjectId = null,
}: {
  orgName?: string | null;
  projects?: ProjectOption[];
  activeProjectId?: string | null;
}) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const router = useRouter();

  const key =
    Object.entries(sectionKey).find(
      ([href]) => pathname === href || pathname.startsWith(href + "/"),
    )?.[1] ?? "overview";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-5">
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2">
        {orgName && (
          <>
            <span className="truncate text-xs font-medium text-muted-foreground">
              {orgName}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
          </>
        )}
        <span className="truncate text-sm font-semibold">{t(key)}</span>
      </nav>

      <div className="flex items-center gap-2">
        <ProjectSwitcher
          projects={projects}
          activeId={activeProjectId}
          className="hidden w-52 sm:block"
        />
        <button
          type="button"
          aria-label={t("refresh")}
          onClick={() => router.refresh()}
          className="grid size-9 shrink-0 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RefreshCw className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
