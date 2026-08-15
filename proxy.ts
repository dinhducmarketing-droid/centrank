import createIntlMiddleware from "next-intl/middleware";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { config as appConfig, isSupabaseConfigured } from "@/lib/config";
import { safeFetch } from "@/lib/supabase/safe-fetch";

const intlMiddleware = createIntlMiddleware(routing);

// Các route (bỏ tiền tố ngôn ngữ) cần đăng nhập
const PROTECTED = [
  "/dashboard",
  "/projects",
  "/rank",
  "/content",
  "/integrations",
  "/admin",
];

/** Tách locale khỏi pathname: "/vi/dashboard" -> { locale:"vi", rest:"/dashboard" } */
function splitLocale(pathname: string) {
  const seg = pathname.split("/")[1];
  if ((routing.locales as readonly string[]).includes(seg)) {
    return { locale: seg, rest: pathname.slice(seg.length + 1) || "/" };
  }
  return { locale: routing.defaultLocale, rest: pathname };
}

// Next.js 16: middleware đã đổi tên thành `proxy` (runtime nodejs).
export async function proxy(request: NextRequest) {
  // 1) Định tuyến ngôn ngữ (tự nhận theo trình duyệt + tiền tố URL)
  const response = intlMiddleware(request);

  // 2) Làm mới phiên Supabase + chặn route cần đăng nhập
  if (isSupabaseConfigured()) {
    const supabase = createServerClient(
      appConfig.supabase.url,
      appConfig.supabase.anonKey,
      {
        global: { fetch: safeFetch },
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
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

    const { locale, rest } = splitLocale(request.nextUrl.pathname);
    const needsAuth = PROTECTED.some((p) => rest.startsWith(p));

    if (needsAuth && !user) {
      const url = request.nextUrl.clone();
      const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
      url.pathname = `${prefix}/login`;
      url.searchParams.set("next", rest);
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  // Áp dụng cho trang; bỏ qua /api, /auth (callback), file tĩnh
  matcher: ["/((?!api|auth|_next|_vercel|.*\\..*).*)"],
};
