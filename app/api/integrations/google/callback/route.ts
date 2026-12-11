import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { exchangeCode } from "@/lib/google/oauth";
import { listSites } from "@/lib/google/search-console";
import { createClient } from "@/lib/supabase/server";
import { encryptSecret, isEncryptionConfigured } from "@/lib/crypto";

export const runtime = "nodejs";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Lấy hostname từ 1 site của Search Console (sc-domain:... hoặc https://.../). */
function hostFromSite(site?: string): string {
  if (!site) return "";
  if (site.startsWith("sc-domain:")) return site.slice("sc-domain:".length);
  try {
    return new URL(site).host;
  } catch {
    return "";
  }
}

// GET /api/integrations/google/callback?code=...&state=<projectId>
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const projectId = searchParams.get("state") ?? "";

  if (!code) {
    return NextResponse.redirect(`${config.app.url}/integrations?error=nocode`);
  }

  try {
    const tokens = await exchangeCode(code);
    const refreshToken = tokens.refresh_token;

    // Đọc danh sách site đã xác minh (vừa để xác nhận quyền, vừa để lưu).
    let siteUrls: string[] = [];
    if (refreshToken) {
      const sites = await listSites(refreshToken);
      siteUrls = sites.map((s) => s.siteUrl ?? "").filter(Boolean);
    }
    const siteCount = siteUrls.length;

    // Lưu kết nối vào DB khi đủ điều kiện: có refresh token, project hợp lệ,
    // và đã cấu hình khoá mã hoá.
    let saved = false;
    if (refreshToken && UUID_RE.test(projectId) && isEncryptionConfigured()) {
      const supabase = await createClient();
      const { error } = await supabase.from("integrations").upsert(
        {
          project_id: projectId,
          type: "gsc",
          status: "connected",
          account_label: siteUrls[0] ?? `${siteCount} sites`,
          refresh_token_enc: encryptSecret(refreshToken),
          meta: { sites: siteUrls },
        },
        { onConflict: "project_id,type" },
      );
      saved = !error;

      // Nếu project chưa có domain, gán domain từ site đầu tiên cho gọn.
      const firstHost = hostFromSite(siteUrls[0]);
      if (saved && firstHost) {
        await supabase
          .from("projects")
          .update({ domain: firstHost })
          .eq("id", projectId)
          .eq("domain", "");
      }
    }

    const savedFlag = saved ? "" : "&saved=0";
    return NextResponse.redirect(
      `${config.app.url}/integrations?connected=gsc&sites=${siteCount}${savedFlag}`,
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "exchange_failed";
    return NextResponse.redirect(
      `${config.app.url}/integrations?error=${encodeURIComponent(msg)}`,
    );
  }
}
