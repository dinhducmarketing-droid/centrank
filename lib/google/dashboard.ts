import { createClient } from "@/lib/supabase/server";
import { getCurrentOrgId } from "@/lib/db/projects";
import { decryptSecret, isEncryptionConfigured } from "@/lib/crypto";
import { getGscSummary, type GscSummary } from "@/lib/google/search-console";

/**
 * Lấy số liệu Search Console THẬT cho project đầu tiên của user.
 * Trả về null nếu: chưa cấu hình khoá mã hoá, chưa đăng nhập, chưa có project,
 * chưa kết nối GSC, hoặc gọi API lỗi → trang tự fallback về dữ liệu demo.
 */
export async function getDashboardGsc(): Promise<GscSummary | null> {
  try {
    if (!isEncryptionConfigured()) return null;
    const supabase = await createClient();
    const orgId = await getCurrentOrgId();
    if (!orgId) return null;

    const { data: project } = await supabase
      .from("projects")
      .select("id")
      .eq("org_id", orgId)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!project) return null;

    const { data: integ } = await supabase
      .from("integrations")
      .select("refresh_token_enc, meta, status")
      .eq("project_id", project.id)
      .eq("type", "gsc")
      .maybeSingle();

    const enc = (integ as { refresh_token_enc?: string } | null)
      ?.refresh_token_enc;
    const sites =
      ((integ as { meta?: { sites?: string[] } } | null)?.meta?.sites) ?? [];
    const siteUrl = sites[0];
    if (!enc || !siteUrl) return null;

    const refreshToken = decryptSecret(enc);
    return await getGscSummary(refreshToken, siteUrl);
  } catch {
    return null;
  }
}
