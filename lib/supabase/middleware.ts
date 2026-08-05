import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { config, isSupabaseConfigured } from "@/lib/config";

/**
 * Làm mới session Supabase ở mỗi request và bảo vệ các route trong app.
 * Nếu chưa cấu hình Supabase thì bỏ qua (cho phép chạy dev khi chưa có key).
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  if (!isSupabaseConfigured()) return response;

  const supabase = createServerClient(
    config.supabase.url,
    config.supabase.anonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Các route cần đăng nhập
  const protectedPrefixes = [
    "/dashboard",
    "/projects",
    "/rank",
    "/content",
    "/integrations",
  ];
  const needsAuth = protectedPrefixes.some((p) =>
    request.nextUrl.pathname.startsWith(p),
  );

  if (needsAuth && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}
