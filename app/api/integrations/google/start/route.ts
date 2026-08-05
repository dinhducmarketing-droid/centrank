import { NextResponse } from "next/server";
import { isGoogleConfigured } from "@/lib/config";
import { getAuthUrl } from "@/lib/google/oauth";

export const runtime = "nodejs";

// GET /api/integrations/google/start?project=<id>
// Đưa user tới màn hình cấp quyền của Google.
export async function GET(req: Request) {
  if (!isGoogleConfigured()) {
    return NextResponse.json(
      { error: "Chưa cấu hình Google OAuth" },
      { status: 400 },
    );
  }
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("project") ?? "demo";
  return NextResponse.redirect(getAuthUrl(projectId));
}
