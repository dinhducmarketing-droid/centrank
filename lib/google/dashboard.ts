import { createClient } from "@/lib/supabase/server";
import { getCurrentOrgId } from "@/lib/db/projects";
import { decryptSecret, isEncryptionConfigured } from "@/lib/crypto";
import {
  getGscSummary,
  getGscRankRows,
  type GscSummary,
  type GscRankView,
} from "@/lib/google/search-console";
import { getGa4Metrics, type Ga4Metrics } from "@/lib/google/ga4";

/**
 * Ngữ cảnh gọi Search Console cho project đầu tiên của user:
 * refresh token (đã giải mã) + site URL. Trả null khi chưa đủ điều kiện.
 */
export async function getGscContext(): Promise<{
  refreshToken: string;
  siteUrl: string;
} | null> {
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
      .select("refresh_token_enc, meta")
      .eq("project_id", project.id)
      .eq("type", "gsc")
      .maybeSingle();

    const enc = (integ as { refresh_token_enc?: string } | null)
      ?.refresh_token_enc;
    const sites =
      ((integ as { meta?: { sites?: string[] } } | null)?.meta?.sites) ?? [];
    const siteUrl = sites[0];
    if (!enc || !siteUrl) return null;

    return { refreshToken: decryptSecret(enc), siteUrl };
  } catch {
    return null;
  }
}

/** Số liệu tổng hợp cho Dashboard (null → trang dùng dữ liệu demo). */
export async function getDashboardGsc(): Promise<GscSummary | null> {
  const ctx = await getGscContext();
  if (!ctx) return null;
  try {
    return await getGscSummary(ctx.refreshToken, ctx.siteUrl);
  } catch {
    return null;
  }
}

/** Bảng thứ hạng + xu hướng cho trang Rank (null → dùng dữ liệu demo). */
export async function getRankData(): Promise<GscRankView | null> {
  const ctx = await getGscContext();
  if (!ctx) return null;
  try {
    return await getGscRankRows(ctx.refreshToken, ctx.siteUrl);
  } catch {
    return null;
  }
}

/** Số liệu GA4 (users, sessions) cho Dashboard; null nếu chưa kết nối GA4. */
export async function getDashboardGa4(): Promise<Ga4Metrics | null> {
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
      .select("refresh_token_enc, meta")
      .eq("project_id", project.id)
      .eq("type", "ga4")
      .maybeSingle();

    const enc = (integ as { refresh_token_enc?: string } | null)
      ?.refresh_token_enc;
    const property = (integ as { meta?: { property?: string } } | null)?.meta
      ?.property;
    if (!enc || !property) return null;

    return await getGa4Metrics(decryptSecret(enc), property);
  } catch {
    return null;
  }
}
