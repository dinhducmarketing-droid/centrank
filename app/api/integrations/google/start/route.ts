import { NextResponse } from "next/server";
import { isGoogleConfigured } from "@/lib/config";
import { getAuthUrl } from "@/lib/google/oauth";
import { getOrCreateDefaultProject } from "@/lib/db/projects";
import { getActiveProjectId } from "@/lib/db/active-project";

export const runtime = "nodejs";

// GET /api/integrations/google/start
// Kết nối cho website đang xem; nếu chưa có project nào thì tạo mặc định.
// `state` mang project_id để callback biết lưu kết nối vào đâu.
export async function GET() {
  if (!isGoogleConfigured()) {
    return NextResponse.json(
      { error: "Chưa cấu hình Google OAuth" },
      { status: 400 },
    );
  }
  const pid =
    (await getActiveProjectId()) ??
    (await getOrCreateDefaultProject())?.id ??
    "demo";
  return NextResponse.redirect(getAuthUrl(pid));
}
