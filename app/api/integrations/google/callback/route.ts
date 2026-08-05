import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { exchangeCode } from "@/lib/google/oauth";
import { listSites } from "@/lib/google/search-console";

export const runtime = "nodejs";

// GET /api/integrations/google/callback?code=...&state=<projectId>
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const projectId = searchParams.get("state") ?? "demo";

  if (!code) {
    return NextResponse.redirect(`${config.app.url}/integrations?error=nocode`);
  }

  try {
    const tokens = await exchangeCode(code);
    const refreshToken = tokens.refresh_token;

    // TODO (khi nối DB): mã hoá refreshToken bằng TOKEN_ENCRYPTION_KEY và lưu
    // vào bảng `integrations` (project_id = projectId, type = 'gsc').
    // Ví dụ đọc thử danh sách site để xác nhận quyền:
    let siteCount = 0;
    if (refreshToken) {
      const sites = await listSites(refreshToken);
      siteCount = sites.length;
    }

    return NextResponse.redirect(
      `${config.app.url}/integrations?connected=gsc&sites=${siteCount}&project=${projectId}`,
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "exchange_failed";
    return NextResponse.redirect(
      `${config.app.url}/integrations?error=${encodeURIComponent(msg)}`,
    );
  }
}
