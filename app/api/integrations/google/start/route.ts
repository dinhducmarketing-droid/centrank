import { NextResponse } from "next/server";
import { isGoogleConfigured } from "@/lib/config";
import { getAuthUrl } from "@/lib/google/oauth";
import { getOrCreateDefaultProject } from "@/lib/db/projects";

export const runtime = "nodejs";

// GET /api/integrations/google/start
// Đảm bảo user có project, rồi đưa tới màn hình cấp quyền của Google.
// `state` mang project_id để callback biết lưu kết nối vào đâu.
export async function GET() {
  if (!isGoogleConfigured()) {
    return NextResponse.json(
      { error: "Chưa cấu hình Google OAuth" },
      { status: 400 },
    );
  }
  const project = await getOrCreateDefaultProject();
  const state = project?.id ?? "demo";
  return NextResponse.redirect(getAuthUrl(state));
}
