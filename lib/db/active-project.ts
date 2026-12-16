import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCurrentOrgId } from "@/lib/db/projects";

export const ACTIVE_PROJECT_COOKIE = "cr_project";

/**
 * Id của website ("project") người dùng đang xem.
 * Lấy từ cookie nếu hợp lệ (thuộc org của user), ngược lại dùng project đầu tiên.
 * Trả null khi chưa đăng nhập / chưa có project nào.
 */
export async function getActiveProjectId(): Promise<string | null> {
  try {
    const supabase = await createClient();
    const orgId = await getCurrentOrgId();
    if (!orgId) return null;

    const { data } = await supabase
      .from("projects")
      .select("id")
      .eq("org_id", orgId)
      .order("created_at", { ascending: true });

    const ids = ((data ?? []) as { id: string }[]).map((p) => p.id);
    if (ids.length === 0) return null;

    const chosen = (await cookies()).get(ACTIVE_PROJECT_COOKIE)?.value;
    return chosen && ids.includes(chosen) ? chosen : ids[0];
  } catch {
    return null;
  }
}
