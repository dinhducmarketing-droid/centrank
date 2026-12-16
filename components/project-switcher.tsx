"use client";

import { useRouter } from "@/i18n/navigation";
import { Globe, ChevronsUpDown } from "lucide-react";

type ProjectOption = { id: string; name: string; domain: string };

/**
 * Chọn website đang xem. Lưu lựa chọn vào cookie rồi refresh để
 * Dashboard/Rank/Integrations đọc lại theo project mới.
 */
export function ProjectSwitcher({
  projects,
  activeId,
}: {
  projects: ProjectOption[];
  activeId: string | null;
}) {
  const router = useRouter();
  if (projects.length === 0) return null;

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    document.cookie = `cr_project=${e.target.value}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="border-b px-3 py-3">
      <div className="relative">
        <Globe className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <ChevronsUpDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <select
          value={activeId ?? ""}
          onChange={onChange}
          aria-label="Website"
          className="h-9 w-full cursor-pointer appearance-none rounded-md border bg-background pl-8 pr-8 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
