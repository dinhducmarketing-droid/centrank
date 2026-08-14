import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

/**
 * Callback OAuth cho Supabase Auth (đăng nhập/đăng ký qua Google).
 * Google → Supabase → chuyển về đây kèm ?code → đổi code lấy session (đặt cookie)
 * → chuyển tới trang đích (mặc định /dashboard).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";
  const error = searchParams.get("error_description") ?? searchParams.get("error");

  if (error) {
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(error)}`,
    );
  }

  if (code) {
    const supabase = await createClient();
    try {
      const { error: exchangeError } =
        await supabase.auth.exchangeCodeForSession(code);
      if (!exchangeError) {
        return NextResponse.redirect(`${origin}${next}`);
      }
      const dbg = `RET|${exchangeError.name}|${(exchangeError as { status?: number }).status ?? ""}|${(exchangeError.stack ?? "").slice(0, 350)}`;
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent(dbg)}`,
      );
    } catch (thrown) {
      const e = thrown as Error;
      const dbg = `THROW|${e.name}|${(e.stack ?? e.message ?? "").slice(0, 400)}`;
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent(dbg)}`,
      );
    }
  }

  return NextResponse.redirect(`${origin}/login?error=missing_code`);
}
